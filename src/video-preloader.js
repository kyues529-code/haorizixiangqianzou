/* Keep one future story video offscreen and give current playback priority. */
(() => {
  function videoBufferAhead(video) {
    for (let index = 0; index < video.buffered.length; index++) {
      if (video.buffered.start(index) <= video.currentTime && video.buffered.end(index) >= video.currentTime) {
        return video.buffered.end(index) - video.currentTime;
      }
    }
    return 0;
  }

  class SilentVideoPreloader {
    constructor(createVideo) {
      this.createVideo = createVideo;
      this.pending = null;
      this.failedSources = new Set();
    }

    update(source, current) {
      if (!source || current.seeking || current.readyState < 3 || videoBufferAhead(current) < 3 && current.duration - current.currentTime > 3) {
        this.cancel();
        return;
      }
      if (current.paused || !Number.isFinite(current.duration)) return;
      if (this.failedSources.has(source)) return;
      const required = Math.min(12, current.duration - current.currentTime);
      if (videoBufferAhead(current) + 0.1 < required) return;
      if (this.pending?.source === source) return;
      this.cancel();
      const video = this.createVideo();
      const pending = { source, video };
      this.pending = pending;
      video.hidden = true;
      video.preload = 'auto';
      video.addEventListener('error', () => {
        if (this.pending === pending) {
          this.failedSources.add(source);
          this.cancel();
        }
      }, { once: true });
      video.src = source;
      video.load();
    }

    take(source) {
      if (this.pending?.source === source) {
        const video = this.pending.video;
        this.pending = null;
        return video;
      }
      this.cancel();
      return null;
    }

    cancel() {
      if (!this.pending) return;
      const { video } = this.pending;
      this.pending = null;
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
  }

  globalThis.SilentVideoPreloader = SilentVideoPreloader;
  globalThis.videoBufferAhead = videoBufferAhead;
})();
