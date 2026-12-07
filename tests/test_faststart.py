import importlib.util
import struct
import unittest
from pathlib import Path

spec = importlib.util.spec_from_file_location('faststart', Path(__file__).parents[1] / 'scripts/faststart.py')
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)

def atom(tag, payload):
    return struct.pack('>I4s', len(payload) + 8, tag) + payload

def fixture(wide=False):
    ftyp = atom(b'ftyp', b'isom\x00\x00\x02\x00isom')
    media = atom(b'mdat', b'original video and audio bytes')
    offset = len(ftyp) + 8
    table = atom(b'co64' if wide else b'stco', b'\0' * 4 + struct.pack('>I', 1) + struct.pack('>Q' if wide else '>I', offset))
    moov = table
    for tag in (b'stbl', b'minf', b'mdia', b'trak', b'moov'):
        moov = atom(tag, moov)
    return ftyp, media, moov, offset

class FaststartTests(unittest.TestCase):
    def test_index_moves_before_media_without_changing_media_or_size(self):
        for wide in (False, True):
            ftyp, media, moov, offset = fixture(wide)
            old = ftyp + media + moov
            new = module.faststart_bytes(old)
            self.assertEqual(len(new), len(old))
            self.assertEqual(new[len(ftyp)+4:len(ftyp)+8], b'moov')
            self.assertEqual(new[-len(media):], media)
            pos = new.index(b'co64' if wide else b'stco') + 12
            self.assertEqual(struct.unpack_from('>Q' if wide else '>I', new, pos)[0], offset + len(moov))
            self.assertEqual(new[offset + len(moov):], old[offset:-len(moov)])
            self.assertEqual(module.faststart_bytes(new), new)

    def test_truncated_file_is_rejected(self):
        with self.assertRaises(ValueError):
            module.faststart_bytes(struct.pack('>I4s', 100, b'moov') + b'bad')

    def test_already_front_loaded_file_is_unchanged(self):
        ftyp, media, moov, _ = fixture()
        original = ftyp + moov + media
        self.assertEqual(module.faststart_bytes(original), original)

if __name__ == '__main__':
    unittest.main()
