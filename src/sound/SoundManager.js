class SoundManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.enabled = true;
  }

  ensureContext() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.08;
    this.masterGain.connect(this.ctx.destination);
  }

  play(name) {
    if (!this.enabled) return;
    this.ensureContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const specs = {
      jump: { freq: [600, 900], dur: 0.08 },
      shoot: { freq: [1200, 800], dur: 0.06 },
      defeat: { freq: [500, 300], dur: 0.1 },
      power: { freq: [700, 900, 1100], dur: 0.06 },
      win: { freq: [660, 880, 990, 1320], dur: 0.08 },
      fail: { freq: [200, 140], dur: 0.12 },
      steal: { freq: [900, 700], dur: 0.06 }
    };

    const spec = specs[name];
    if (!spec) return;

    const seq = Array.isArray(spec.freq) ? spec.freq : [spec.freq];
    let t = now;
    for (let i = 0; i < seq.length; i++) {
      const f = seq[i];
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = 'square';
      o.frequency.value = f;
      g.gain.value = 0.001;
      g.gain.setValueAtTime(0.001, t);
      g.gain.exponentialRampToValueAtTime(0.5, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, t + spec.dur);
      o.connect(g).connect(this.masterGain);
      o.start(t);
      o.stop(t + spec.dur + 0.01);
      t += spec.dur * 0.9;
    }
  }
}

(function(){
  window.snd = new SoundManager();
})();