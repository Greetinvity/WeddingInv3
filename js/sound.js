/* ==========================================================================
   SOUND.JS - CALM SERENE AMBIENT INSTRUMENTAL (WEB AUDIO API)
   Tanpa file MP3 eksternal. Lembut, tenang, tanpa perkusi/vokal.
   Bisa dimatikan kapan saja lewat tombol Sound On/Off.
   ========================================================================== */

class SereneIslamicAudio {
    constructor() {
        this.ctx = null;
        this.masterGain = null;
        this.isPlaying = false;
        this.timer = null;
        this.step = 0;

        // Calm warm meditative notes (gentle D minor / Hijaz-inspired soft breeze)
        this.phrases = [
            [293.66, 349.23, 440.00, 523.25], // Dm7 soft
            [261.63, 329.63, 392.00, 440.00], // C6 calm
            [220.00, 293.66, 349.23, 440.00], // Dm/A
            [233.08, 293.66, 349.23, 440.00]  // Bbmaj7 serene
        ];
    }

    init() {
        if (this.ctx) return;
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;

        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
    }

    playSoftChord() {
        if (!this.isPlaying || !this.ctx) return;
        const now = this.ctx.currentTime;
        const notes = this.phrases[this.step % this.phrases.length];
        this.step++;

        notes.forEach((freq, i) => {
            const osc = this.ctx.createOscillator();
            const filter = this.ctx.createBiquadFilter();
            const g = this.ctx.createGain();

            osc.type = i === 0 ? 'sine' : 'triangle';
            osc.frequency.setValueAtTime(freq, now + i * 0.22);

            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(720, now);

            g.gain.setValueAtTime(0.0001, now + i * 0.22);
            g.gain.linearRampToValueAtTime(i === 0 ? 0.12 : 0.06, now + i * 0.22 + 0.45);
            g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.22 + 4.8);

            osc.connect(filter);
            filter.connect(g);
            g.connect(this.masterGain);

            osc.start(now + i * 0.22);
            osc.stop(now + i * 0.22 + 5.0);
        });
    }

    start() {
        this.init();
        if (!this.ctx) return;
        if (this.ctx.state === 'suspended') this.ctx.resume();
        if (this.isPlaying) return;

        this.isPlaying = true;
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.setTargetAtTime(0.26, this.ctx.currentTime, 0.8);

        this.playSoftChord();
        this.timer = setInterval(() => this.playSoftChord(), 4600);
        this.updateUI();
    }

    stop() {
        if (!this.ctx || !this.isPlaying) return;
        this.isPlaying = false;
        clearInterval(this.timer);
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.35);
        this.updateUI();
    }

    toggle() {
        if (this.isPlaying) this.stop();
        else this.start();
    }

    updateUI() {
        const btn = document.getElementById('audio-toggle-btn');
        if (!btn) return;
        btn.classList.toggle('is-playing', this.isPlaying);
        const label = btn.querySelector('.audio-label');
        if (label) label.textContent = this.isPlaying ? 'Sound On' : 'Sound Off';
    }
}

window.islamicAudio = new SereneIslamicAudio();
