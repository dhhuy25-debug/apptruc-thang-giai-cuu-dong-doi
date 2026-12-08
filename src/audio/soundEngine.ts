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

// Continuous helicopter rotor + turbine synth nodes
export type HeliAudioMode = 'fly' | 'hover';

interface HeliSynthNodes {
  noiseSource: AudioBufferSourceNode;
  lfoOsc: OscillatorNode;
  lfoDepth: GainNode;
  filter: BiquadFilterNode;
  rotorGain: GainNode;
  engineOsc: OscillatorNode;
  engineGain: GainNode;
}

let heliNodes: HeliSynthNodes | null = null;
let heliWanted = false;
let currentHeliMode: HeliAudioMode = 'fly';

function createNoiseBuffer(ctx: AudioContext): AudioBuffer {
  const length = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    // Slight brown/pink tilt for richer rotor thump
    last = (last + 0.08 * white) / 1.08;
    data[i] = last * 3.2;
  }
  return buffer;
}

function createHeliNodes(ctx: AudioContext): HeliSynthNodes {
  const noiseSource = ctx.createBufferSource();
  noiseSource.buffer = createNoiseBuffer(ctx);
  noiseSource.loop = true;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(320, ctx.currentTime);
  filter.Q.setValueAtTime(1.8, ctx.currentTime);

  const rotorGain = ctx.createGain();
  rotorGain.gain.setValueAtTime(0.055, ctx.currentTime);

  // LFO modulates rotorGain to create rhythmic blade chop ("whup-whup-whup")
  const lfoOsc = ctx.createOscillator();
  lfoOsc.type = 'sawtooth';
  lfoOsc.frequency.setValueAtTime(11.5, ctx.currentTime);

  const lfoDepth = ctx.createGain();
  lfoDepth.gain.setValueAtTime(0.042, ctx.currentTime);

  // Subtle low engine/turbine hum
  const engineOsc = ctx.createOscillator();
  engineOsc.type = 'triangle';
  engineOsc.frequency.setValueAtTime(72, ctx.currentTime);

  const engineGain = ctx.createGain();
  engineGain.gain.setValueAtTime(0.022, ctx.currentTime);

  lfoOsc.connect(lfoDepth);
  lfoDepth.connect(rotorGain.gain);

  noiseSource.connect(filter);
  filter.connect(rotorGain);
  rotorGain.connect(ctx.destination);

  engineOsc.connect(engineGain);
  engineGain.connect(ctx.destination);

  noiseSource.start();
  lfoOsc.start();
  engineOsc.start();

  return {
    noiseSource,
    lfoOsc,
    lfoDepth,
    filter,
    rotorGain,
    engineOsc,
    engineGain,
  };
}

function applyHeliModeParams(mode: HeliAudioMode): void {
  if (!heliNodes || !audioCtx) return;
  const now = audioCtx.currentTime;
  if (mode === 'fly') {
    heliNodes.lfoOsc.frequency.setTargetAtTime(12.0, now, 0.12);
    heliNodes.filter.frequency.setTargetAtTime(360, now, 0.12);
    heliNodes.rotorGain.gain.setTargetAtTime(0.068, now, 0.12);
    heliNodes.lfoDepth.gain.setTargetAtTime(0.048, now, 0.12);
    heliNodes.engineOsc.frequency.setTargetAtTime(76, now, 0.12);
    heliNodes.engineGain.gain.setTargetAtTime(0.025, now, 0.12);
  } else {
    heliNodes.lfoOsc.frequency.setTargetAtTime(8.8, now, 0.16);
    heliNodes.filter.frequency.setTargetAtTime(240, now, 0.16);
    heliNodes.rotorGain.gain.setTargetAtTime(0.036, now, 0.16);
    heliNodes.lfoDepth.gain.setTargetAtTime(0.026, now, 0.16);
    heliNodes.engineOsc.frequency.setTargetAtTime(60, now, 0.16);
    heliNodes.engineGain.gain.setTargetAtTime(0.015, now, 0.16);
  }
}

function tearDownHeliNodes(): void {
  if (!heliNodes) return;
  try {
    heliNodes.noiseSource.stop();
    heliNodes.lfoOsc.stop();
    heliNodes.engineOsc.stop();
  } catch {
    // Ignore if already stopped
  }
  heliNodes.noiseSource.disconnect();
  heliNodes.lfoOsc.disconnect();
  heliNodes.lfoDepth.disconnect();
  heliNodes.filter.disconnect();
  heliNodes.rotorGain.disconnect();
  heliNodes.engineOsc.disconnect();
  heliNodes.engineGain.disconnect();
  heliNodes = null;
}

export function startHeliAudio(mode: HeliAudioMode = 'fly'): void {
  heliWanted = true;
  currentHeliMode = mode;
  if (!soundEnabled) return;
  const ctx = ensureAudio();
  if (!ctx || ctx.state !== 'running') return;
  if (!heliNodes) {
    heliNodes = createHeliNodes(ctx);
  }
  applyHeliModeParams(mode);
}

export function setHeliAudioMode(mode: HeliAudioMode): void {
  if (currentHeliMode === mode && heliNodes) return;
  currentHeliMode = mode;
  if (!soundEnabled || !heliWanted) return;
  if (!heliNodes && audioCtx && audioCtx.state === 'running') {
    heliNodes = createHeliNodes(audioCtx);
  }
  applyHeliModeParams(mode);
}

export function stopHeliAudio(): void {
  heliWanted = false;
  tearDownHeliNodes();
}

function playBgmTick(): void {
  if (!soundEnabled || !audioCtx || audioCtx.state !== 'running') return;
  const now = audioCtx.currentTime;
  const freq = BGM_NOTES[bgmStep % BGM_NOTES.length];

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.03, now + 0.03);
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
    bGain.gain.linearRampToValueAtTime(0.018, now + 0.08);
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
        if (soundEnabled) {
          startBgm();
          if (heliWanted && !heliNodes && audioCtx) {
            heliNodes = createHeliNodes(audioCtx);
            applyHeliModeParams(currentHeliMode);
          }
        }
      })
      .catch(() => {});
  } else if (audioCtx && audioCtx.state === 'running') {
    startBgm();
    if (heliWanted && !heliNodes) {
      heliNodes = createHeliNodes(audioCtx);
      applyHeliModeParams(currentHeliMode);
    }
  }
  return audioCtx;
}

export function setSoundEnabled(enabled: boolean): void {
  soundEnabled = enabled;
  if (enabled) {
    ensureAudio();
    startBgm();
    if (heliWanted && audioCtx && audioCtx.state === 'running' && !heliNodes) {
      heliNodes = createHeliNodes(audioCtx);
      applyHeliModeParams(currentHeliMode);
    }
  } else {
    stopBgm();
    tearDownHeliNodes();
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
