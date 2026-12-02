// Synthesised sound effects through WebAudio. No audio files, no network:
// every sound is an oscillator or a short burst of filtered noise.

export function createAudio() {
  let context = null;
  let muted = false;

  function ensureContext() {
    if (!context) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return null;
      context = new AudioContext();
    }
    if (context.state === 'suspended') context.resume();
    return context;
  }

  function tone(frequency, duration, type, volume, slideTo) {
    if (muted) return;
    const ctx = ensureContext();
    if (!ctx) return;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
    if (slideTo) oscillator.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + duration);
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start();
    oscillator.stop(ctx.currentTime + duration);
  }

  function noiseBurst(duration, volume, filterFrequency) {
    if (muted) return;
    const ctx = ensureContext();
    if (!ctx) return;
    const length = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = filterFrequency;
    const gain = ctx.createGain();
    gain.gain.value = volume;
    source.connect(filter).connect(gain).connect(ctx.destination);
    source.start();
  }

  return {
    plant() { tone(320, 0.12, 'sine', 0.15, 520); },
    water() { noiseBurst(0.35, 0.12, 1800); },
    harvest() { tone(660, 0.1, 'triangle', 0.16); setTimeout(() => tone(880, 0.14, 'triangle', 0.16), 90); },
    coin() { tone(990, 0.08, 'square', 0.06); setTimeout(() => tone(1320, 0.12, 'square', 0.06), 70); },
    buy() { tone(520, 0.1, 'triangle', 0.14, 780); },
    error() { tone(180, 0.15, 'sawtooth', 0.07, 120); },
    dayEnd() { tone(392, 0.16, 'sine', 0.14); setTimeout(() => tone(523, 0.2, 'sine', 0.14), 140); },
    toggleMute() { muted = !muted; return muted; },
    isMuted() { return muted; },
  };
}
