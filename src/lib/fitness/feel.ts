let ctx: AudioContext | null = null;
let crunch: AudioBuffer | null = null;

function context(): AudioContext | null {
  const AudioCtx = window.AudioContext;
  if (!AudioCtx) return null;
  if (!ctx) ctx = new AudioCtx();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function noise(audio: AudioContext): AudioBuffer {
  if (crunch && crunch.sampleRate === audio.sampleRate) return crunch;
  const length = Math.floor(audio.sampleRate * 0.05);
  const buffer = audio.createBuffer(1, length, audio.sampleRate);
  const data = buffer.getChannelData(0);
  let seed = 1;
  for (let i = 0; i < length; i++) {
    seed = (seed * 16807) % 2147483647;
    data[i] = seed / 2147483647 * 2 - 1;
  }
  crunch = buffer;
  return buffer;
}

function tone(audio: AudioContext, when: number, frequency: number, duration: number, peak: number) {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(frequency, when);
  osc.frequency.exponentialRampToValueAtTime(Math.max(40, frequency * 0.45), when + duration);
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(peak, when + 0.003);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start(when);
  osc.stop(when + duration + 0.02);
}

/** Quiet dull mechanical click plus a short vibration, when the device allows it. */
export function tap() {
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    navigator.vibrate(22);
  }
  const audio = context();
  if (!audio) return;
  const when = audio.currentTime;
  const source = audio.createBufferSource();
  source.buffer = noise(audio);
  const filter = audio.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(980, when);
  filter.Q.setValueAtTime(0.6, when);
  const gain = audio.createGain();
  gain.gain.setValueAtTime(0.16, when);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.038);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(audio.destination);
  source.start(when);
  source.stop(when + 0.05);
  tone(audio, when, 168, 0.055, 0.07);
}
