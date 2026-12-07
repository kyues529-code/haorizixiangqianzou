#!/usr/bin/env python3
"""Move a normal MP4's index forward without re-encoding media."""
import argparse
import hashlib
import json
import struct
from pathlib import Path

CONTAINERS = {b'moov', b'trak', b'mdia', b'minf', b'stbl'}

def boxes(data, start=0, end=None):
    end = len(data) if end is None else end
    position = start
    while position < end:
        if position + 8 > end:
            raise ValueError('Truncated MP4 box header')
        size, tag = struct.unpack_from('>I4s', data, position)
        header = 8
        if size == 1:
            if position + 16 > end:
                raise ValueError('Truncated extended MP4 box header')
            size = struct.unpack_from('>Q', data, position + 8)[0]
            header = 16
        elif size == 0:
            size = end - position
        if size < header or position + size > end:
            raise ValueError('Invalid MP4 box size')
        yield tag, position, size, header
        position += size

def faststart_bytes(data):
    top = list(boxes(data))
    indexes = [box for box in top if box[0] == b'moov']
    media = [box for box in top if box[0] == b'mdat']
    if len(indexes) != 1 or not media:
        raise ValueError('Expected one moov and at least one mdat')
    _, old_position, size, header = indexes[0]
    insertion = media[0][1]
    if old_position < insertion:
        return data
    if any(tag in {b'moof', b'sidx', b'mfra'} for tag, *_ in top):
        raise ValueError('Fragmented or indexed MP4 must be remuxed by a dedicated tool')
    index = bytearray(data[old_position:old_position + size])
    offsets = []

    def patch(start, end):
        for tag, position, length, box_header in boxes(index, start, end):
            body = position + box_header
            if tag in CONTAINERS:
                patch(body, position + length)
            elif tag in {b'stco', b'co64'}:
                if body + 8 > position + length:
                    raise ValueError('Truncated chunk-offset table')
                count = struct.unpack_from('>I', index, body + 4)[0]
                width, fmt = (8, '>Q') if tag == b'co64' else (4, '>I')
                if body + 8 + count * width != position + length:
                    raise ValueError('Invalid chunk-offset table size')
                for entry in range(count):
                    address = body + 8 + entry * width
                    old = struct.unpack_from(fmt, index, address)[0]
                    if not any(pos + h <= old < pos + n for _, pos, n, h in media):
                        raise ValueError('Chunk points outside local media data')
                    new = old + size if insertion <= old < old_position else old
                    if width == 4 and new > 0xffffffff:
                        raise ValueError('Offset needs a 64-bit table; refusing an unsafe rewrite')
                    struct.pack_into(fmt, index, address, new)
                    offsets.append((old, new))
    patch(header, len(index))
    if not offsets:
        raise ValueError('No supported media chunk-offset tables')
    output = data[:insertion] + bytes(index) + data[insertion:old_position] + data[old_position + size:]
    if len(output) != len(data):
        raise ValueError('Container length changed')
    before = [data[p:p+n] for tag, p, n, _ in top if tag == b'mdat']
    after = [output[p:p+n] for tag, p, n, _ in boxes(output) if tag == b'mdat']
    def same_chunk(old, new):
        media_end = next(pos + length for _, pos, length, h in media if pos + h <= old < pos + length)
        amount = min(32, media_end - old)
        return data[old:old+amount] == output[new:new+amount]
    if before != after or any(not same_chunk(old, new) for old, new in offsets):
        raise ValueError('Media payload or chunk mapping changed')
    return output

def sha(data):
    return hashlib.sha256(data).hexdigest()

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('root', type=Path)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    report = []
    for path in sorted(args.root.rglob('*.mp4')):
        data = path.read_bytes()
        output = faststart_bytes(data)
        changed = output != data
        if args.check:
            if changed:
                raise ValueError(str(path) + ' still has a tail index')
            continue
        if changed:
            temporary = path.with_suffix('.mp4.tmp')
            temporary.write_bytes(output)
            temporary.replace(path)
        report.append({
            'path': path.relative_to(args.root).as_posix(),
            'index_moved': changed,
            'bytes': len(output),
            'original_sha256': sha(data),
            'sha256': sha(output),
            'media_sha256': [sha(data[p+h:p+n]) for tag, p, n, h in boxes(data) if tag == b'mdat'],
            'media_bytes_unchanged': True,
        })
    if args.check:
        print('PASS: all MP4 indexes precede media data')
        return
    manifest_path = args.root / 'docs/asset-manifest.json'
    if manifest_path.exists():
        manifest = json.loads(manifest_path.read_text())
        by_path = {entry['path']: entry for entry in report}
        for item in manifest:
            result = by_path.get(item['path'])
            if result and item['sha256'] != result['sha256']:
                item.setdefault('source_sha256', item['sha256'])
                item['sha256'] = result['sha256']
                item['container_index'] = 'front'
        manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n')
    (args.root / 'docs/video-container-report.json').write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
    print('PASS:', sum(item['index_moved'] for item in report), 'indexes moved;', len(report), 'files checked; media bytes unchanged')

if __name__ == '__main__':
    main()
