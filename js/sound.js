/* ==========================================================================
   BinfoLingo — Sound Engine (Web Audio API, zero external audio assets)
   ========================================================================== */
(function () {
  let ctx = null;

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function isMuted() {
    return window.BinfoStorage ? !window.BinfoStorage.getState().sound : false;
  }

  function tone(freq, startOffset, duration, type = "sine", volume = 0.14, endFreq = null) {
    if (isMuted()) return;
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + startOffset;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  window.BinfoSound = {
    click() {
      tone(520, 0, 0.055, "triangle", 0.06, 420);
    },
    correct() {
      // Warm cheerful rising fifth (Duo-style chime)
      tone(587.33, 0, 0.14, "sine", 0.14);      // D5
      tone(880.0, 0.09, 0.28, "sine", 0.16);    // A5
    },
    wrong() {
      // Soft downward double boop
      tone(280, 0, 0.14, "sawtooth", 0.06, 220);
      tone(210, 0.11, 0.22, "sawtooth", 0.06, 165);
    },
    match() {
      tone(659.25, 0, 0.12, "triangle", 0.11);
      tone(783.99, 0.06, 0.15, "triangle", 0.11);
    },
    complete() {
      // Joyful celebration fanfare
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        tone(n, i * 0.095, i === notes.length - 1 ? 0.45 : 0.18, "triangle", 0.14);
      });
    },
    badge() {
      tone(783.99, 0, 0.12, "sine", 0.12);
      tone(1046.5, 0.08, 0.15, "sine", 0.12);
      tone(1318.5, 0.16, 0.3, "sine", 0.13);
    }
  };
})();
