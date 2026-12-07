const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const context = { globalThis: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../src/video-preloader.js'), 'utf8'), context);
const { SilentVideoPreloader, videoBufferAhead } = context.globalThis;

// Only the browser media/network boundary is simulated; the preloader is real.
class Media extends EventTarget {
  constructor() { super(); this.hidden = false; this.paused = true; this.seeking = false; this.readyState = 4; this.currentTime = 0; this.duration = 60; this.src = ''; this.loads = 0; this.bufferEnd = 20; }
  get buffered() { return { length: this.bufferEnd ? 1 : 0, start: () => 0, end: () => this.bufferEnd }; }
  load() { this.loads++; }
  pause() { this.paused = true; }
  removeAttribute(name) { if (name === 'src') this.src = ''; }
}
function setup() { const nodes = []; const preload = new SilentVideoPreloader(() => { const video = new Media(); nodes.push(video); return video; }); return { preload, nodes }; }
function playing(end=20) { const video = new Media(); video.paused = false; video.bufferEnd = end; return video; }

test('prepares only one next video and hands the buffered node over without reloading', () => {
  const { preload, nodes } = setup();
  preload.update('next.mp4', playing());
  preload.update('next.mp4', playing());
  assert.equal(nodes.length, 1);
  assert.equal(nodes[0].hidden, true);
  assert.equal(nodes[0].preload, 'auto');
  assert.equal(preload.take('next.mp4'), nodes[0]);
  assert.equal(nodes[0].src, 'next.mp4');
  assert.equal(nodes[0].loads, 1);
  assert.equal(preload.take('next.mp4'), null);
});

test('insufficient current buffer defers loading and starvation cancels background traffic', () => {
  const { preload, nodes } = setup();
  preload.update('next.mp4', playing(5));
  assert.equal(nodes.length, 0);
  preload.update('next.mp4', playing());
  preload.update('next.mp4', playing(2));
  assert.equal(nodes[0].src, '');
  assert.equal(preload.take('next.mp4'), null);
});

test('seeking cancels speculation and an unexpected destination disposes it', () => {
  const { preload, nodes } = setup();
  preload.update('next.mp4', playing());
  const current = playing(); current.seeking = true;
  preload.update('next.mp4', current);
  assert.equal(nodes[0].src, '');
  preload.update('next.mp4', playing());
  assert.equal(preload.take('other.mp4'), null);
  assert.equal(nodes[1].src, '');
});

test('short fully buffered clips can warm the next clip; a terminal clip clears it', () => {
  const { preload, nodes } = setup();
  const current = playing(5); current.duration = 5;
  preload.update('next.mp4', current);
  assert.equal(nodes.length, 1);
  preload.update(null, current);
  assert.equal(nodes[0].src, '');
});

test('preload errors are contained and stale errors cannot cancel a newer preload', () => {
  const { preload, nodes } = setup();
  preload.update('first.mp4', playing());
  preload.update('second.mp4', playing());
  nodes[0].dispatchEvent(new Event('error'));
  assert.equal(preload.take('second.mp4'), nodes[1]);
  preload.update('third.mp4', playing());
  nodes[2].dispatchEvent(new Event('error'));
  assert.equal(preload.take('third.mp4'), null);
});

test('buffer ahead uses the range containing the playhead rather than future seek ranges', () => {
  assert.equal(videoBufferAhead({ currentTime: 8, buffered: { length: 2, start: i => [0, 30][i], end: i => [10, 50][i] } }), 2);
  assert.equal(videoBufferAhead({ currentTime: 15, buffered: { length: 1, start: () => 30, end: () => 50 } }), 0);
});

test('a failed speculative URL is not retried on every playback update', () => {
  const { preload, nodes } = setup();
  preload.update('missing.mp4', playing());
  nodes[0].dispatchEvent(new Event('error'));
  for (let i = 0; i < 5; i++) preload.update('missing.mp4', playing());
  assert.equal(nodes.length, 1);
  preload.update('next.mp4', playing());
  assert.equal(preload.take('next.mp4'), nodes[1]);
});
