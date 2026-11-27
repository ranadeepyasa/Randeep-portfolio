// Audio Manager with Web Audio API Analyser for real-time lip-sync and voice playback
class AudioManager {
  constructor() {
    this.audio = null;
    this.audioContext = null;
    this.analyser = null;
    this.source = null;
    this.dataArray = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.subscribers = new Set();
    this.currentTime = 0;
    this.duration = 0;
    this.audioSrc = '/intro_voice.mp3';
  }

  initAudio() {
    if (this.audio) return;

    this.audio = new Audio(this.audioSrc);
    this.audio.crossOrigin = 'anonymous';
    this.audio.preload = 'auto';

    this.audio.addEventListener('play', () => {
      this.isPlaying = true;
      this.setupWebAudio();
      this.notify();
    });

    this.audio.addEventListener('pause', () => {
      this.isPlaying = false;
      this.notify();
    });

    this.audio.addEventListener('ended', () => {
      this.isPlaying = false;
      this.currentTime = 0;
      this.notify();
    });

    this.audio.addEventListener('timeupdate', () => {
      this.currentTime = this.audio.currentTime;
      this.duration = this.audio.duration || 0;
      this.notify();
    });

    this.audio.addEventListener('loadedmetadata', () => {
      this.duration = this.audio.duration;
      this.notify();
    });
  }

  setupWebAudio() {
    if (this.audioContext) {
      if (this.audioContext.state === 'suspended') {
        this.audioContext.resume();
      }
      return;
    }

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.audioContext = new AudioCtx();
      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 256;
      this.analyser.smoothingTimeConstant = 0.75;

      this.source = this.audioContext.createMediaElementSource(this.audio);
      this.source.connect(this.analyser);
      this.analyser.connect(this.audioContext.destination);

      this.dataArray = new Uint8Array(this.analyser.frequencyBinCount);
    } catch (e) {
      console.warn("Web Audio API not supported or autoplay restricted:", e);
    }
  }

  play() {
    this.initAudio();
    if (this.audioContext && this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
    return this.audio.play().catch(err => {
      console.warn("Audio play prevented:", err);
    });
  }

  pause() {
    if (this.audio) {
      this.audio.pause();
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  replay() {
    if (this.audio) {
      this.audio.currentTime = 0;
      this.play();
    } else {
      this.play();
    }
  }

  toggleMute() {
    if (this.audio) {
      this.isMuted = !this.isMuted;
      this.audio.muted = this.isMuted;
      this.notify();
    }
  }

  seek(time) {
    if (this.audio) {
      this.audio.currentTime = time;
    }
  }

  // Returns normalized lip-sync level between 0.0 and 1.0
  getLipSyncLevel() {
    if (!this.isPlaying || !this.analyser || !this.dataArray) {
      return 0;
    }

    this.analyser.getByteFrequencyData(this.dataArray);

    // Human speech vocal tract frequencies are primarily in bins 2 to 32 (~150Hz - 2500Hz)
    let sum = 0;
    const startBin = 2;
    const endBin = Math.min(35, this.dataArray.length);
    for (let i = startBin; i < endBin; i++) {
      sum += this.dataArray[i];
    }
    const avg = sum / (endBin - startBin);

    // Normalize from [0, 255] to [0, 1] with an intuitive threshold
    const normalized = Math.max(0, (avg - 15) / 140);
    return Math.min(1, normalized);
  }

  subscribe(callback) {
    this.subscribers.add(callback);
    return () => this.subscribers.delete(callback);
  }

  notify() {
    const state = {
      isPlaying: this.isPlaying,
      isMuted: this.isMuted,
      currentTime: this.currentTime,
      duration: this.duration,
    };
    this.subscribers.forEach(cb => cb(state));
  }
}

export const audioManager = new AudioManager();
