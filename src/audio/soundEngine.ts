interface AudioWindow extends Window {
  webkitAudioContext?: typeof AudioContext;
}

const BGM_NOTES = [
  523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 523.25,
  587.33, 659.25, 783.99, 587.33, 659.25, 523.25, 440.0, 523.25,
];

const BGM_BASS = [261.63, 261.63, 220.0, 220.0, 174.61, 174.61, 196.0, 196.0];

let audioCtx: AudioContext | null = null;
let soundEnabled = true;
let bgmTimer: number | null = null;
let bgmStep = 0;

function playBgmTick(): void {
  if (!soundEnabled || !audioCtx || audioCtx.state !== 'running') return;
  const now = audioCtx.currentTime;
  const freq = BGM_NOTES[bgmStep % BGM_NOTES.length];

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.035, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.45);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.48);

  if (bgmStep % 2 === 0) {
    const bFreq = BGM_BASS[Math.floor(bgmStep / 2) % BGM_BASS.length];
    const bOsc = audioCtx.createOscillator();
    const bGain = audioCtx.createGain();
    bOsc.type = 'triangle';
    bOsc.frequency.setValueAtTime(bFreq, now);
    bGain.gain.setValueAtTime(0.001, now);
    bGain.gain.linearRampToValueAtTime(0.022, now + 0.08);
    bGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.85);
    bOsc.connect(bGain);
    bGain.connect(audioCtx.destination);
    bOsc.start(now);
    bOsc.stop(now + 0.9);
  }

  bgmStep++;
}

export function startBgm(): void {
  if (!soundEnabled || bgmTimer !== null) return;
  bgmTimer = window.setInterval(playBgmTick, 460);
}

export function stopBgm(): void {
  if (bgmTimer !== null) {
    window.clearInterval(bgmTimer);
    bgmTimer = null;
  }
}

export function ensureAudio(): AudioContext | null {
  if (!soundEnabled) return null;
  if (!audioCtx) {
    const AC = window.AudioContext || (window as AudioWindow).webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx
      .resume()
      .then(() => {
        if (soundEnabled) startBgm();
      })
      .catch(() => {});
  } else if (audioCtx && audioCtx.state === 'running') {
    startBgm();
  }
  return audioCtx;
}

export function setSoundEnabled(enabled: boolean): void {
  soundEnabled = enabled;
  if (enabled) {
    ensureAudio();
    startBgm();
  } else {
    stopBgm();
    if (audioCtx && audioCtx.state === 'running') {
      audioCtx.suspend().catch(() => {});
    }
  }
}

export function getSoundEnabled(): boolean {
  return soundEnabled;
}

function playTone(
  freq: number,
  dur: number,
  type: OscillatorType = 'sine',
  vol = 0.12,
  delay = 0,
): void {
  const ctx = ensureAudio();
  if (!ctx || ctx.state !== 'running') return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(vol, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + dur + 0.02);
}

export function sfxTick(): void {
  playTone(680, 0.04, 'triangle', 0.07);
}

export function sfxSelect(): void {
  playTone(523.25, 0.09, 'square', 0.09, 0);
  playTone(783.99, 0.16, 'square', 0.1, 0.08);
}

export function sfxWin(): void {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
    playTone(f, 0.18, 'triangle', 0.14, i * 0.09);
  });
}

export function sfxSnapFail(): void {
  playTone(220, 0.12, 'sawtooth', 0.12, 0);
  playTone(155, 0.28, 'sawtooth', 0.11, 0.12);
}

export function sfxRotorPulse(): void {
  playTone(72, 0.06, 'triangle', 0.025);
}
