/**
 * BLUEPRINT AUDIT — Offline Web Audio API foley synthesizer (zero external assets).
 */

export function createDraftingAudio() {
  let ctx = null;
  let muted = false;

  function ensureContext() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return null;
      ctx = new AudioCtor();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type = 'triangle', gainPeak = 0.08, slideTo = null) {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo !== null) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    setMuted(next) {
      muted = Boolean(next);
    },
    isMuted() {
      return muted;
    },
    playStampHit() {
      playTone(523.25, 0.11, 'triangle', 0.09, 659.25);
      setTimeout(() => playTone(783.99, 0.14, 'sine', 0.07), 65);
    },
    playMissStrike() {
      playTone(190, 0.18, 'sawtooth', 0.06, 130);
    },
    playLayerPeel() {
      playTone(340, 0.09, 'sine', 0.06, 480);
    },
    playHintSweep() {
      playTone(640, 0.16, 'sine', 0.06, 880);
    },
    playAuditComplete() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        setTimeout(() => playTone(n, 0.22, 'triangle', 0.08), idx * 75);
      });
    },
  };
}
