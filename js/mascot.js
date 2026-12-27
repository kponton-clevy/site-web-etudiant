/* ==========================================================================
   BinfoLingo — Mascot SVG (Binfo Owl) & Lightweight Confetti Celebration
   ========================================================================== */
(function () {
  function owlSvg(mood = "idle", size = 96) {
    // moods: idle | happy | sad | think
    const capTilt = mood === "happy" ? "rotate(-6 50 18)" : mood === "sad" ? "rotate(6 50 18)" : "";
    const leftEye =
      mood === "happy"
        ? `<path d="M29 47 Q36 39 43 47" fill="none" stroke="#3C3C3C" stroke-width="4" stroke-linecap="round"/>`
        : mood === "sad"
        ? `<path d="M30 43 L42 48" stroke="#3C3C3C" stroke-width="3.5" stroke-linecap="round"/><circle cx="36" cy="50" r="4.5" fill="#3C3C3C"/>`
        : `<circle cx="36" cy="46" r="5.5" fill="#3C3C3C"/><circle cx="38" cy="44" r="2" fill="#FFF"/>`;

    const rightEye =
      mood === "happy"
        ? `<path d="M57 47 Q64 39 71 47" fill="none" stroke="#3C3C3C" stroke-width="4" stroke-linecap="round"/>`
        : mood === "sad"
        ? `<path d="M70 43 L58 48" stroke="#3C3C3C" stroke-width="3.5" stroke-linecap="round"/><circle cx="64" cy="50" r="4.5" fill="#3C3C3C"/>`
        : mood === "think"
        ? `<circle cx="64" cy="44" r="5.5" fill="#3C3C3C"/><circle cx="66" cy="42" r="2" fill="#FFF"/>`
        : `<circle cx="64" cy="46" r="5.5" fill="#3C3C3C"/><circle cx="66" cy="44" r="2" fill="#FFF"/>`;

    const wings =
      mood === "happy"
        ? `<ellipse cx="14" cy="54" rx="10" ry="18" transform="rotate(-35 14 54)" fill="#46A302"/>
           <ellipse cx="86" cy="54" rx="10" ry="18" transform="rotate(35 86 54)" fill="#46A302"/>`
        : `<ellipse cx="16" cy="64" rx="9" ry="17" transform="rotate(14 16 64)" fill="#46A302"/>
           <ellipse cx="84" cy="64" rx="9" ry="17" transform="rotate(-14 84 64)" fill="#46A302"/>`;

    return `
      <svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">
        ${wings}
        <!-- Body -->
        <ellipse cx="50" cy="58" rx="34" ry="36" fill="#58CC02"/>
        <!-- Belly -->
        <ellipse cx="50" cy="70" rx="21" ry="19" fill="#89E219"/>
        <!-- Belly feathers -->
        <path d="M40 69 Q45 73 50 69 Q55 73 60 69" fill="none" stroke="#58CC02" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>
        <!-- Eye whites -->
        <circle cx="36" cy="46" r="13.5" fill="#FFFFFF"/>
        <circle cx="64" cy="46" r="13.5" fill="#FFFFFF"/>
        ${leftEye}
        ${rightEye}
        <!-- Glasses rim (student owl!) -->
        <circle cx="36" cy="46" r="14" fill="none" stroke="#1899D6" stroke-width="2.6"/>
        <circle cx="64" cy="46" r="14" fill="none" stroke="#1899D6" stroke-width="2.6"/>
        <path d="M50 46 L50 46" stroke="#1899D6" stroke-width="3"/>
        <!-- Beak -->
        <path d="M43 56 Q50 53 57 56 L50 66 Z" fill="#FFC800"/>
        <path d="M46 57 L50 62 L54 57" fill="#E5A800" opacity="0.5"/>
        <!-- Graduation cap -->
        <g transform="${capTilt}">
          <polygon points="50,6 82,19 50,30 18,19" fill="#2B3A42"/>
          <polygon points="50,9 76,19 50,27 24,19" fill="#37464F"/>
          <rect x="36" y="23" width="28" height="7" rx="3" fill="#2B3A42"/>
          <line x1="74" y1="20" x2="78" y2="33" stroke="#FFC800" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="78" cy="34" r="3" fill="#FFC800"/>
        </g>
        <!-- Feet -->
        <ellipse cx="40" cy="93" rx="8" ry="4.5" fill="#FFC800"/>
        <ellipse cx="60" cy="93" rx="8" ry="4.5" fill="#FFC800"/>
      </svg>`;
  }

  function brandMarkSvg() {
    return `
      <svg viewBox="0 0 64 64" class="brand-mark" aria-hidden="true">
        <rect width="64" height="64" rx="18" fill="#58CC02"/>
        <rect y="54" width="64" height="10" rx="5" fill="#46A302" opacity="0.45"/>
        <circle cx="22" cy="30" r="10.5" fill="#FFFFFF"/>
        <circle cx="42" cy="30" r="10.5" fill="#FFFFFF"/>
        <circle cx="23" cy="30" r="5" fill="#3C3C3C"/>
        <circle cx="43" cy="30" r="5" fill="#3C3C3C"/>
        <circle cx="24.5" cy="28" r="1.8" fill="#FFFFFF"/>
        <circle cx="44.5" cy="28" r="1.8" fill="#FFFFFF"/>
        <polygon points="32,8 50,15 32,21 14,15" fill="#2B3A42"/>
        <path d="M26 40 Q32 38 38 40 L32 49 Z" fill="#FFC800"/>
      </svg>`;
  }

  function fireConfetti() {
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#58CC02", "#1CB0F6", "#FFC800", "#FF9600", "#CE82FF", "#FF4B4B"];
    const pieces = Array.from({ length: 95 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.4,
      w: 7 + Math.random() * 7,
      h: 5 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: -3 + Math.random() * 6,
      vy: 3 + Math.random() * 5,
      rot: Math.random() * 360,
      vrot: -8 + Math.random() * 16,
      opacity: 1
    }));

    let frame = 0;
    function tick() {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = 0;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08;
        p.rot += p.vrot;
        if (frame > 95) p.opacity = Math.max(0, p.opacity - 0.025);
        if (p.opacity > 0 && p.y < canvas.height + 30) {
          alive++;
          ctx.save();
          ctx.globalAlpha = p.opacity;
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      }
      if (alive > 0 && frame < 190) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  window.BinfoMascot = { owlSvg, brandMarkSvg, fireConfetti };
})();
