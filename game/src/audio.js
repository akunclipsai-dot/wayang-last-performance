// Sound: tiny WebAudio notes, made only after a player gesture, and never
// required. The gamelan speaks in a pentatonic scale; the gong is one low,
// long note. Mute with M.
const PENTATONIC = [261.6, 293.7, 329.6, 392.0, 440.0, 523.3];

export function createAudio() {
  let context = null;
  let muted = false;
  let noteIndex = 0;

  function ensure() {
    if (context === null) {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return null;
        context = new AudioContext();
      } catch {
        return null;
      }
    }
    if (context.state === 'suspended') context.resume().catch(() => {});
    return context;
  }

  function tone(frequency, duration, gainValue, type = 'triangle') {
    if (muted) return;
    const ctx = ensure();
    if (ctx === null) return;
    try {
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      oscillator.type = type;
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(gainValue, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      oscillator.connect(gain);
      gain.connect(ctx.destination);
      oscillator.start();
      oscillator.stop(ctx.currentTime + duration);
    } catch {
      // Sound is garnish: a failure here never stops the game.
    }
  }

  return {
    select() {
      tone(660, 0.08, 0.04, 'sine');
    },
    use() {
      // One gamelan note, walking up the scale so repeated clicks sing.
      tone(PENTATONIC[noteIndex % PENTATONIC.length], 0.5, 0.06);
      noteIndex += 1;
    },
    combine() {
      tone(392.0, 0.3, 0.06);
      window.setTimeout(() => tone(523.3, 0.4, 0.06), 120);
    },
    gong() {
      tone(98, 2.2, 0.09, 'sine');
      tone(196, 1.2, 0.04, 'sine');
    },
    light() {
      tone(523.3, 0.3, 0.07);
      window.setTimeout(() => tone(659.3, 0.4, 0.07), 120);
      window.setTimeout(() => tone(784, 0.5, 0.07), 240);
    },
    toggleMute() {
      muted = !muted;
    },
  };
}
