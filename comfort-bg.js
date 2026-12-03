/* ==========================================================================
   Interactive comforting background for young pupils (helpdesk & welcome)
   ========================================================================== */
(() => {
  const PALETTES = {
    Calm: {
      bubbles: ["rgba(56, 189, 248, 0.22)", "rgba(52, 211, 153, 0.2)", "rgba(251, 191, 36, 0.2)"],
      halo: "rgba(186, 230, 253, 0.34)",
      cloud: "rgba(255, 255, 255, 0.72)",
      spark: ["#38bdf8", "#34d399", "#fbbf24", "#93c5fd"],
    },
    Anxious: {
      bubbles: ["rgba(167, 139, 250, 0.2)", "rgba(96, 165, 250, 0.2)", "rgba(253, 224, 71, 0.22)"],
      halo: "rgba(221, 214, 254, 0.34)",
      cloud: "rgba(255, 255, 255, 0.74)",
      spark: ["#a78bfa", "#60a5fa", "#fcd34d", "#6ee7b7"],
    },
    Upset: {
      bubbles: ["rgba(251, 146, 60, 0.18)", "rgba(56, 189, 248, 0.2)", "rgba(250, 204, 21, 0.2)"],
      halo: "rgba(254, 215, 170, 0.32)",
      cloud: "rgba(255, 255, 255, 0.74)",
      spark: ["#fb923c", "#38bdf8", "#facc15", "#f9a8d4"],
    },
    Fearful: {
      bubbles: ["rgba(251, 191, 36, 0.22)", "rgba(244, 114, 182, 0.17)", "rgba(96, 165, 250, 0.2)"],
      halo: "rgba(254, 240, 138, 0.34)",
      cloud: "rgba(255, 255, 255, 0.76)",
      spark: ["#fbbf24", "#f472b6", "#60a5fa", "#fcd34d"],
    },
    auth: {
      bubbles: ["rgba(96, 165, 250, 0.14)", "rgba(251, 191, 36, 0.14)", "rgba(52, 211, 153, 0.12)"],
      halo: "rgba(219, 234, 254, 0.28)",
      cloud: "rgba(255, 255, 255, 0.55)",
      spark: ["#60a5fa", "#fbbf24", "#34d399", "#a78bfa"],
    },
  };

  let cv, ctx, raf = 0, w = 0, h = 0, dpr = 1;
  let floaters = [], clouds = [], ripples = [], sparks = [];
  const pointer = { x: -9999, y: -9999, active: false };
  const reducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const isEnabled = () =>
    typeof S !== "undefined" && !S.user && S.pupilBg !== false;

  const currentPalette = () => {
    if (typeof S === "undefined" || !S.pupil) return PALETTES.auth;
    return PALETTES[S.mood] || PALETTES.Calm;
  };

  function seedScene() {
    const count = Math.min(28, Math.max(14, Math.round((w * h) / 42000)));
    const kinds = ["bubble", "bubble", "star", "heart"];
    floaters = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 10 + Math.random() * 20,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.15 - Math.random() * 0.28,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.008 + Math.random() * 0.012,
      kind: kinds[i % kinds.length],
      ci: i % 3,
      glow: 0,
    }));
    clouds = Array.from({ length: 5 }, (_, i) => ({
      x: (w / 4) * i,
      y: 60 + ((i * 83) % Math.max(160, h * 0.45)),
      scale: 0.75 + (i % 3) * 0.25,
      speed: 0.12 + (i % 3) * 0.06,
      depth: 0.012 + (i % 3) * 0.007,
    }));
  }

  function resize() {
    if (!cv) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    cv.width = Math.floor(w * dpr);
    cv.height = Math.floor(h * dpr);
    cv.style.width = w + "px";
    cv.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!floaters.length) seedScene();
  }

  function drawCloud(x, y, scale, fill) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.arc(28, -8, 32, 0, Math.PI * 2);
    ctx.arc(62, -2, 24, 0, Math.PI * 2);
    ctx.arc(30, 12, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawStar(x, y, r, rot, fill, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fill;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 === 0 ? r : r * 0.48;
      const ang = (Math.PI / 5) * i - Math.PI / 2;
      if (i === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
      else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawHeart(x, y, r, fill, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(r / 16, r / 16);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(0, 5);
    ctx.bezierCurveTo(-12, -6, -18, 6, 0, 16);
    ctx.bezierCurveTo(18, 6, 12, -6, 0, 5);
    ctx.fill();
    ctx.restore();
  }

  function drawBubble(x, y, r, fill, glow) {
    ctx.save();
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = glow > 0.1 ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.55)";
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.fillStyle = "rgba(255,255,255,0.65)";
    ctx.beginPath();
    ctx.arc(x - r * 0.32, y - r * 0.32, Math.max(2, r * 0.2), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function spawnBurst(x, y) {
    if (!isEnabled() || reducedMotion()) return;
    const pal = currentPalette();
    ripples.push({ x, y, r: 8, maxR: 72, alpha: 0.45, color: pal.spark[0] });
    if (ripples.length > 14) ripples.shift();

    for (let i = 0; i < 6; i++) {
      const ang = (Math.PI * 2 * i) / 6 + Math.random() * 0.5;
      const spd = 0.7 + Math.random() * 1.1;
      sparks.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.85,
        r: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI,
        kind: i % 2 === 0 ? "star" : "bubble",
        color: pal.spark[i % pal.spark.length],
        alpha: 0.85,
      });
    }
    if (sparks.length > 60) sparks.splice(0, sparks.length - 60);
  }

  function frame(ts, staticOnly) {
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);
    if (!isEnabled()) {
      raf = 0;
      return;
    }

    const pal = currentPalette();
    const isPupil = typeof S !== "undefined" && S.pupil;
    const breath = staticOnly ? 0.5 : (Math.sin(ts * 0.00085) + 1) * 0.5;

    // Gentle breathing halo behind the helpdesk
    if (isPupil) {
      const hx = w * 0.5;
      const hy = Math.min(h * 0.34, 280);
      const hr = Math.min(w, h) * (0.28 + breath * 0.06);
      const g = ctx.createRadialGradient(hx, hy, 12, hx, hy, hr);
      g.addColorStop(0, pal.halo);
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(hx, hy, hr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Soft clouds with gentle pointer parallax
    const px = pointer.active ? (pointer.x - w / 2) : 0;
    const py = pointer.active ? (pointer.y - h / 2) : 0;
    for (const c of clouds) {
      if (!staticOnly) {
        c.x += c.speed;
        if (c.x - 110 > w) c.x = -120;
      }
      drawCloud(c.x - px * c.depth, c.y - py * c.depth, c.scale, pal.cloud);
    }

    // Floating bubbles, stars, and warm hearts
    for (const f of floaters) {
      if (!staticOnly) {
        f.wobble += f.wobbleSpeed;
        f.x += f.vx + Math.sin(f.wobble) * 0.25;
        f.y += f.vy;

        if (pointer.active) {
          const dx = f.x - pointer.x;
          const dy = f.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130 && dist > 1) {
            const push = ((130 - dist) / 130) * 1.15;
            f.x += (dx / dist) * push;
            f.y += (dy / dist) * push;
            f.glow = Math.min(1, f.glow + 0.08);
          } else {
            f.glow = Math.max(0, f.glow - 0.03);
          }
        }

        if (f.y < -f.r * 2) {
          f.y = h + f.r * 2;
          f.x = Math.random() * w;
        }
        if (f.x < -f.r * 2) f.x = w + f.r * 2;
        if (f.x > w + f.r * 2) f.x = -f.r * 2;
      }

      const color = pal.bubbles[f.ci % pal.bubbles.length];
      const scale = 1 + f.glow * 0.16;
      if (f.kind === "bubble") {
        drawBubble(f.x, f.y, f.r * scale, color, f.glow);
      } else if (f.kind === "star") {
        drawStar(f.x, f.y, f.r * 0.55 * scale, f.wobble * 0.3, pal.spark[f.ci % pal.spark.length], isPupil ? 0.34 + f.glow * 0.25 : 0.22);
      } else {
        drawHeart(f.x, f.y, f.r * 0.65 * scale, pal.spark[(f.ci + 1) % pal.spark.length], isPupil ? 0.28 + f.glow * 0.2 : 0.18);
      }
    }

    // Expanding tap ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += 1.6;
      rp.alpha *= 0.95;
      ctx.save();
      ctx.strokeStyle = rp.color;
      ctx.globalAlpha = rp.alpha;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      if (rp.alpha < 0.03 || rp.r > rp.maxR) ripples.splice(i, 1);
    }

    // Floating tap sparkles
    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vy -= 0.015;
      sp.rot += 0.03;
      sp.alpha *= 0.972;
      if (sp.kind === "star") drawStar(sp.x, sp.y, sp.r, sp.rot, sp.color, sp.alpha);
      else drawBubble(sp.x, sp.y, sp.r, sp.color + "33", 0.5);
      if (sp.alpha < 0.04) sparks.splice(i, 1);
    }

    if (!staticOnly && document.visibilityState !== "hidden") {
      raf = requestAnimationFrame((t) => frame(t, false));
    } else {
      raf = 0;
    }
  }

  function syncComfortBg() {
    if (!cv) return;
    if (!isEnabled()) {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      ctx.clearRect(0, 0, w, h);
      return;
    }
    if (reducedMotion()) {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      frame(0, true);
      return;
    }
    if (!raf && document.visibilityState !== "hidden") {
      raf = requestAnimationFrame((t) => frame(t, false));
    }
  }

  function init() {
    cv = document.getElementById("comfort-bg");
    if (!cv || !cv.getContext) return;
    ctx = cv.getContext("2d");
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener(
      "pointermove",
      (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
      },
      { passive: true },
    );
    window.addEventListener("pointerleave", () => {
      pointer.active = false;
    });
    window.addEventListener(
      "pointerdown",
      (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
        spawnBurst(e.clientX, e.clientY);
      },
      { passive: true },
    );
    document.addEventListener("visibilitychange", syncComfortBg);
    syncComfortBg();
  }

  window.syncComfortBg = syncComfortBg;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
