// Animated ambient sky background controller for Hasan SR (Portofolio2).
// Dark mode: deep galaxy black/navy with twinkling stars, crescent ringed planet,
// subtle hover constellations, and click meteor streaks.
// Light mode: crisp daylight white with a draggable luminous sun, altitude-responsive
// golden warmth, directional cloud lighting, subtle lens-flare bokeh, floating sun-motes,
// soaring distant birds, and click golden ripples + sparks.

(() => {
  if (typeof window === 'undefined' || document.querySelector('canvas.sky-bg')) return;

  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse = matchMedia('(hover: none), (pointer: coarse)').matches;

  const cv = document.createElement('canvas');
  cv.className = 'sky-bg';
  cv.setAttribute('aria-hidden', 'true');
  Object.assign(cv.style, {
    position: 'fixed',
    inset: '0',
    width: '100%',
    height: '100%',
    zIndex: '0',
    pointerEvents: 'none',
    display: 'block',
  });
  document.body.prepend(cv);

  const ctx = cv.getContext('2d', { alpha: true });
  if (!ctx) return;

  let W = 1, H = 1, dpr = 1, raf = 0, lastT = 0, elapsed = 0;
  let isDark = root.dataset.mode === 'dark';
  let darkBlend = isDark ? 1 : 0; // smooth crossfade between light (0) and dark (1)

  const ptr = { x: -9999, y: -9999, tx: 0.5, ty: 0.5, sx: 0.5, sy: 0.5, active: false };

  const sunState = {
    custom: false,
    nx: 0.56,
    ny: 0.20,
    x: 0,
    y: 0,
    dragging: false,
    pointerId: -1,
    offX: 0,
    offY: 0,
    hover: false,
    pulse: 0,
    lastSparkX: 0,
    lastSparkY: 0,
  };

  let stars = [];
  let clouds = [];
  let motes = [];
  let birds = [];
  let meteors = [];
  let ripples = [];
  let sparks = [];
  let solarSparks = [];
  let nextAutoMeteor = 7.5;
  let nextBirdFlock = 4.2;

  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  const sunRadius = () => (W < 768 ? 22 : 30);
  const defaultSunNorm = () => {
    const isHome = !!document.getElementById('fig');
    return {
      nx: W < 768 ? 0.80 : (isHome ? 0.56 : 0.82),
      ny: W < 768 ? 0.16 : 0.20,
    };
  };

  const UI_BLOCK = 'button, a, input, textarea, select, label, .cal, .hcard, .doorway, .cord__hit, .modal__panel, .navm, .holo, .rn__in, .hdr__in, .backd, .fig__card';

  function buildScene() {
    const mobile = W < 768;
    const starCount = mobile ? 48 : 96;
    stars = Array.from({ length: starCount }, (_, i) => {
      const layer = i % 3;
      return {
        x: Math.random(),
        y: Math.random(),
        r: layer === 2 ? rand(1.15, 1.85) : layer === 1 ? rand(0.75, 1.25) : rand(0.45, 0.85),
        baseA: layer === 2 ? rand(0.65, 0.98) : layer === 1 ? rand(0.42, 0.78) : rand(0.22, 0.52),
        phase: rand(0, Math.PI * 2),
        speed: rand(0.55, 1.65),
        layer,
        tint: i % 9 === 0 ? '186,230,253' : i % 13 === 0 ? '254,243,199' : '237,242,250',
        glint: i < (mobile ? 3 : 7),
      };
    });

    const cloudDefs = mobile
      ? [
          { x: 0.14, y: 0.16, scale: 0.85, speed: 5.5, alpha: 0.72, drift: 0 },
          { x: 0.72, y: 0.28, scale: 0.95, speed: 4.0, alpha: 0.62, drift: 1.4 },
          { x: 0.36, y: 0.56, scale: 0.78, speed: 3.4, alpha: 0.48, drift: 2.8 },
        ]
      : [
          { x: 0.12, y: 0.16, scale: 1.15, speed: 7.2, alpha: 0.78, drift: 0 },
          { x: 0.56, y: 0.12, scale: 0.92, speed: 5.4, alpha: 0.68, drift: 1.2 },
          { x: 0.82, y: 0.31, scale: 1.28, speed: 4.2, alpha: 0.65, drift: 2.5 },
          { x: 0.26, y: 0.46, scale: 1.02, speed: 5.0, alpha: 0.50, drift: 3.8 },
          { x: 0.74, y: 0.64, scale: 1.10, speed: 3.8, alpha: 0.42, drift: 5.1 },
        ];
    clouds = cloudDefs.map((c) => ({
      x: c.x * W,
      y: c.y * H,
      baseY: c.y,
      scale: c.scale,
      speed: c.speed,
      alpha: c.alpha,
      drift: c.drift,
      vx: 0,
      vy: 0,
      lobes: [
        { ox: -54, oy: 8, rx: 46, ry: 22 },
        { ox: -18, oy: -10, rx: 52, ry: 30 },
        { ox: 26, oy: -4, rx: 48, ry: 27 },
        { ox: 64, oy: 10, rx: 42, ry: 20 },
        { ox: 4, oy: 12, rx: 76, ry: 22 },
      ],
    }));

    const moteCount = mobile ? 10 : 18;
    motes = Array.from({ length: moteCount }, (_, i) => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: rand(1.0, 2.3),
      alpha: rand(0.16, 0.38),
      vx: rand(-5, 9),
      vy: rand(-10, -3.5),
      phase: rand(0, Math.PI * 2),
      warm: i % 3 !== 0,
    }));

    if (!sunState.custom) {
      const def = defaultSunNorm();
      sunState.nx = def.nx;
      sunState.ny = def.ny;
    }
    sunState.x = sunState.nx * W;
    sunState.y = sunState.ny * H;
  }

  function resize() {
    W = Math.max(1, window.innerWidth);
    H = Math.max(1, window.innerHeight);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    buildScene();
    if (reduced) draw(0);
  }

  function spawnMeteor(x, y, fromClick = false) {
    const angle = fromClick ? rand(0.42, 0.78) : rand(0.48, 0.68);
    const speed = fromClick ? rand(520, 740) : rand(420, 620);
    meteors.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      len: fromClick ? rand(85, 130) : rand(70, 110),
      life: 0,
      maxLife: fromClick ? rand(0.65, 0.92) : rand(0.75, 1.1),
      w: fromClick ? 1.9 : 1.4,
    });
    if (fromClick) {
      for (let i = 0; i < 6; i++) {
        const a = rand(0, Math.PI * 2);
        const s = rand(28, 95);
        sparks.push({
          x,
          y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s,
          r: rand(1.1, 2.2),
          life: 0,
          maxLife: rand(0.48, 0.85),
        });
      }
    }
  }

  function spawnBirdPair(originX, originY, fromClick = false) {
    if (birds.length > 7) return;
    const goRight = fromClick ? Math.random() > 0.35 : Math.random() > 0.4;
    const count = fromClick ? 2 : (Math.random() > 0.55 ? 3 : 2);
    const baseSpeed = rand(38, 62) * (goRight ? 1 : -1);
    const startX = fromClick ? originX : (goRight ? -30 : W + 30);
    const startY = fromClick ? originY : rand(H * 0.12, H * 0.42);
    for (let i = 0; i < count; i++) {
      birds.push({
        x: startX + i * rand(12, 22) * (goRight ? -1 : 1),
        y: startY + i * rand(-10, 12),
        vx: baseSpeed + rand(-8, 8),
        vy: fromClick ? rand(-16, -4) : rand(-4, 4),
        span: rand(6.2, 8.8),
        phase: rand(0, Math.PI * 2),
        flapSpeed: rand(6.4, 8.4),
        life: 0,
        maxLife: fromClick ? rand(3.6, 5.2) : rand(14, 24),
        fromClick,
      });
    }
  }

  function spawnSolarSparks(x, y, count = 4, upward = false) {
    for (let i = 0; i < count; i++) {
      const a = upward ? rand(-Math.PI * 0.85, -Math.PI * 0.15) : rand(0, Math.PI * 2);
      const s = upward ? rand(26, 72) : rand(14, 52);
      solarSparks.push({
        x,
        y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        r: rand(1.2, 2.5),
        life: 0,
        maxLife: rand(0.55, 0.98),
      });
    }
  }

  function spawnRipple(x, y, withDaylightAccent = false) {
    ripples.push({ x, y, life: 0, maxLife: 1.05 });
    for (const c of clouds) {
      const dx = c.x - x;
      const dy = c.y - y;
      const dist = Math.hypot(dx, dy);
      if (dist < 320 && dist > 1) {
        const push = (1 - dist / 320) * 38;
        c.vx += (dx / dist) * push;
        c.vy += (dy / dist) * (push * 0.35);
      }
    }
    if (withDaylightAccent) {
      spawnSolarSparks(x, y, 5, true);
      spawnBirdPair(x, y, true);
    }
  }

  function drawDarkSky(t, weight) {
    if (weight <= 0.005) return;
    ctx.save();
    ctx.globalAlpha = weight;

    const base = ctx.createLinearGradient(0, 0, 0, H);
    base.addColorStop(0, '#050812');
    base.addColorStop(0.48, '#080E1E');
    base.addColorStop(1, '#050914');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, W, H);

    const px = (ptr.sx - 0.5) * 36;
    const py = (ptr.sy - 0.5) * 24;

    const n1 = ctx.createRadialGradient(
      W * 0.22 - px * 0.7, H * 0.26 - py * 0.7, 0,
      W * 0.22 - px * 0.7, H * 0.26 - py * 0.7, Math.max(W, H) * 0.46
    );
    n1.addColorStop(0, 'rgba(30, 64, 175, 0.14)');
    n1.addColorStop(0.5, 'rgba(23, 37, 84, 0.08)');
    n1.addColorStop(1, 'rgba(5, 8, 18, 0)');
    ctx.fillStyle = n1;
    ctx.fillRect(0, 0, W, H);

    const n2 = ctx.createRadialGradient(
      W * 0.74 + px * 0.6, H * 0.22 + py * 0.5, 0,
      W * 0.74 + px * 0.6, H * 0.22 + py * 0.5, Math.max(W, H) * 0.38
    );
    n2.addColorStop(0, 'rgba(14, 165, 233, 0.09)');
    n2.addColorStop(0.52, 'rgba(30, 58, 138, 0.05)');
    n2.addColorStop(1, 'rgba(5, 8, 18, 0)');
    ctx.fillStyle = n2;
    ctx.fillRect(0, 0, W, H);

    const isHome = !!document.getElementById('fig');
    const plX = W * (W < 768 ? 0.80 : (isHome ? 0.56 : 0.82)) - px * 0.45;
    const plY = H * (W < 768 ? 0.16 : 0.21) - py * 0.35 + Math.sin(t * 0.28) * 3;
    const plR = W < 768 ? 20 : 30;
    const plTilt = -0.34;
    const ptrDistToPlanet = Math.hypot(ptr.x - plX, ptr.y - plY);
    const planetGlow = ptr.active ? clamp(1 - ptrDistToPlanet / 240, 0, 1) : 0;

    const atmo = ctx.createRadialGradient(plX, plY, plR * 0.75, plX, plY, plR * 2.8);
    atmo.addColorStop(0, `rgba(96, 165, 250, ${0.14 + planetGlow * 0.14})`);
    atmo.addColorStop(0.55, `rgba(30, 64, 175, ${0.06 + planetGlow * 0.06})`);
    atmo.addColorStop(1, 'rgba(5, 8, 18, 0)');
    ctx.fillStyle = atmo;
    ctx.beginPath();
    ctx.arc(plX, plY, plR * 2.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(plX, plY);
    ctx.rotate(plTilt);
    ctx.strokeStyle = `rgba(147, 197, 253, ${0.18 + planetGlow * 0.2})`;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.ellipse(0, 0, plR * 2.05, plR * 0.46, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    const bodyG = ctx.createRadialGradient(
      plX - plR * 0.45, plY - plR * 0.42, plR * 0.08,
      plX, plY, plR * 1.1
    );
    bodyG.addColorStop(0, '#3B82F6');
    bodyG.addColorStop(0.32, '#1E3A8A');
    bodyG.addColorStop(0.68, '#0B132B');
    bodyG.addColorStop(1, '#040710');
    ctx.fillStyle = bodyG;
    ctx.beginPath();
    ctx.arc(plX, plY, plR, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.arc(plX, plY, plR, 0, Math.PI * 2);
    ctx.clip();
    const rim = ctx.createRadialGradient(
      plX - plR * 0.65, plY - plR * 0.52, plR * 0.1,
      plX - plR * 0.3, plY - plR * 0.25, plR * 1.08
    );
    rim.addColorStop(0, `rgba(186, 230, 253, ${0.42 + planetGlow * 0.2})`);
    rim.addColorStop(0.42, 'rgba(56, 189, 248, 0.12)');
    rim.addColorStop(1, 'rgba(4, 7, 16, 0)');
    ctx.fillStyle = rim;
    ctx.fillRect(plX - plR, plY - plR, plR * 2, plR * 2);
    ctx.restore();

    ctx.save();
    ctx.translate(plX, plY);
    ctx.rotate(plTilt);
    ctx.strokeStyle = `rgba(191, 219, 254, ${0.28 + planetGlow * 0.24})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(0, 0, plR * 2.05, plR * 0.46, 0, 0, Math.PI);
    ctx.stroke();

    const glintA = 0.72 + (ptr.sx - 0.5) * 0.6 + Math.sin(t * 0.5) * 0.14;
    const gx = Math.cos(glintA) * plR * 2.05;
    const gy = Math.sin(glintA) * plR * 0.46;
    ctx.fillStyle = `rgba(224, 242, 254, ${0.55 + planetGlow * 0.35})`;
    ctx.beginPath();
    ctx.arc(gx, gy, 1.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const nearStars = [];
    for (const s of stars) {
      const par = s.layer === 2 ? 22 : s.layer === 1 ? 12 : 5;
      const sx = ((s.x * W - (ptr.sx - 0.5) * par) % W + W) % W;
      const sy = ((s.y * H - (ptr.sy - 0.5) * par) % H + H) % H;
      const tw = 0.62 + 0.38 * Math.sin(t * s.speed + s.phase);
      const dPtr = ptr.active ? Math.hypot(sx - ptr.x, sy - ptr.y) : 9999;
      const boost = dPtr < 135 ? (1 - dPtr / 135) : 0;
      const a = Math.min(1, s.baseA * tw + boost * 0.55);

      if (boost > 0.08 && nearStars.length < 5) {
        nearStars.push({ x: sx, y: sy, boost });
      }

      ctx.fillStyle = `rgba(${s.tint}, ${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, s.r + boost * 0.85, 0, Math.PI * 2);
      ctx.fill();

      if (s.glint && a > 0.38) {
        const gLen = s.r * (4.0 + boost * 2.5) * tw;
        ctx.strokeStyle = `rgba(${s.tint}, ${(a * 0.38).toFixed(3)})`;
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(sx - gLen, sy);
        ctx.lineTo(sx + gLen, sy);
        ctx.moveTo(sx, sy - gLen);
        ctx.lineTo(sx, sy + gLen);
        ctx.stroke();
      }
    }

    if (nearStars.length >= 2) {
      ctx.lineWidth = 0.75;
      for (let i = 0; i < nearStars.length; i++) {
        const ns = nearStars[i];
        ctx.strokeStyle = `rgba(125, 211, 252, ${(ns.boost * 0.16).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(ptr.x, ptr.y);
        ctx.lineTo(ns.x, ns.y);
        ctx.stroke();
        if (i + 1 < nearStars.length) {
          ctx.strokeStyle = `rgba(147, 197, 253, ${(Math.min(ns.boost, nearStars[i + 1].boost) * 0.14).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(ns.x, ns.y);
          ctx.lineTo(nearStars[i + 1].x, nearStars[i + 1].y);
          ctx.stroke();
        }
      }
    }

    for (const m of meteors) {
      const p = m.life / m.maxLife;
      const alpha = p < 0.2 ? p / 0.2 : Math.max(0, 1 - (p - 0.2) / 0.8);
      const speed = Math.hypot(m.vx, m.vy) || 1;
      const tx = m.x - (m.vx / speed) * m.len;
      const ty = m.y - (m.vy / speed) * m.len;
      const grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
      grad.addColorStop(0, `rgba(224, 242, 254, ${(alpha * 0.92).toFixed(3)})`);
      grad.addColorStop(0.35, `rgba(125, 211, 252, ${(alpha * 0.42).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = m.w;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();
    }

    for (const sp of sparks) {
      const alpha = Math.max(0, 1 - sp.life / sp.maxLife);
      ctx.fillStyle = `rgba(186, 230, 253, ${(alpha * 0.8).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r * alpha, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawLightSky(t, weight) {
    if (weight <= 0.005) return;
    ctx.save();
    ctx.globalAlpha = weight;

    const px = (ptr.sx - 0.5) * 28;
    const py = (ptr.sy - 0.5) * 18;

    const sunX = sunState.x;
    const sunY = sunState.y;
    const sunR = sunRadius() * (1 + sunState.pulse * 0.12 + (sunState.dragging ? 0.06 : 0));
    const warmth = clamp((sunY / Math.max(1, H) - 0.22) / 0.55, 0, 1);

    // Crisp airy daylight sky that subtly warms toward golden-hour as sun is dragged lower
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, `rgb(${Math.round(lerp(243, 252, warmth))}, ${Math.round(lerp(248, 244, warmth))}, ${Math.round(lerp(254, 235, warmth))})`);
    sky.addColorStop(0.48, `rgb(${Math.round(lerp(249, 255, warmth))}, ${Math.round(lerp(251, 248, warmth))}, ${Math.round(lerp(255, 241, warmth))})`);
    sky.addColorStop(1, `rgb(${Math.round(lerp(242, 253, warmth))}, ${Math.round(lerp(246, 239, warmth))}, ${Math.round(lerp(252, 226, warmth))})`);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Subtle soft atmospheric wash tracking gently away from sun
    const wash = ctx.createRadialGradient(
      sunX, sunY, 0,
      sunX, sunY, Math.max(W, H) * 0.58
    );
    wash.addColorStop(0, `rgba(${Math.round(lerp(254, 253, warmth))}, ${Math.round(lerp(243, 210, warmth))}, ${Math.round(lerp(199, 150, warmth))}, ${(0.18 + warmth * 0.16).toFixed(3)})`);
    wash.addColorStop(0.45, `rgba(${Math.round(lerp(186, 254, warmth))}, ${Math.round(lerp(230, 215, warmth))}, ${Math.round(lerp(253, 170, warmth))}, ${(0.18 + warmth * 0.06).toFixed(3)})`);
    wash.addColorStop(1, 'rgba(249, 251, 255, 0)');
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, W, H);

    // Subtle optical lens-flare bokeh discs pivoting opposite the sun through viewport center
    const axisX = W * 0.5 - sunX;
    const axisY = H * 0.5 - sunY;
    const flares = [
      { k: 0.45, r: 16, col: '254,240,180', a: 0.07 },
      { k: 0.92, r: 26, col: '186,230,253', a: 0.055 },
      { k: 1.38, r: 11, col: '253,186,116', a: 0.048 + warmth * 0.03 },
    ];
    for (const fl of flares) {
      const fx = W * 0.5 + axisX * fl.k * 0.72;
      const fy = H * 0.5 + axisY * fl.k * 0.72;
      const fg = ctx.createRadialGradient(fx, fy, 0, fx, fy, fl.r);
      fg.addColorStop(0, `rgba(${fl.col}, ${fl.a.toFixed(3)})`);
      fg.addColorStop(0.65, `rgba(${fl.col}, ${(fl.a * 0.45).toFixed(3)})`);
      fg.addColorStop(1, `rgba(${fl.col}, 0)`);
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(fx, fy, fl.r, 0, Math.PI * 2);
      ctx.fill();
    }

    const dSun = ptr.active ? Math.hypot(ptr.x - sunX, ptr.y - sunY) : 9999;
    const sunBoost = sunState.dragging ? 1 : clamp(1 - dSun / 260, 0, 1);

    // Layered warm corona glow
    const coronaR = sunR * (5.2 + sunBoost * 1.5);
    const corona = ctx.createRadialGradient(sunX, sunY, sunR * 0.35, sunX, sunY, coronaR);
    corona.addColorStop(0, `rgba(${Math.round(lerp(254, 253, warmth))}, ${Math.round(lerp(243, 214, warmth))}, ${Math.round(lerp(199, 138, warmth))}, ${(0.58 + sunBoost * 0.24).toFixed(3)})`);
    corona.addColorStop(0.28, `rgba(${Math.round(lerp(253, 251, warmth))}, ${Math.round(lerp(230, 168, warmth))}, ${Math.round(lerp(138, 96, warmth))}, ${(0.22 + sunBoost * 0.14).toFixed(3)})`);
    corona.addColorStop(0.62, `rgba(${Math.round(lerp(186, 254, warmth))}, ${Math.round(lerp(230, 215, warmth))}, ${Math.round(lerp(253, 170, warmth))}, 0.13)`);
    corona.addColorStop(1, 'rgba(249, 251, 255, 0)');
    ctx.fillStyle = corona;
    ctx.beginPath();
    ctx.arc(sunX, sunY, coronaR, 0, Math.PI * 2);
    ctx.fill();

    // Gossamer slowly rotating sun rays
    ctx.save();
    ctx.translate(sunX, sunY);
    ctx.rotate(t * (sunState.dragging ? 0.16 : 0.045));
    const rayCount = 8;
    for (let i = 0; i < rayCount; i++) {
      ctx.rotate((Math.PI * 2) / rayCount);
      const rg = ctx.createLinearGradient(0, 0, 0, -sunR * 4.3);
      rg.addColorStop(0, `rgba(${Math.round(lerp(251, 249, warmth))}, ${Math.round(lerp(191, 135, warmth))}, ${Math.round(lerp(36, 48, warmth))}, ${(0.085 + sunBoost * 0.075).toFixed(3)})`);
      rg.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.moveTo(-sunR * 0.22, -sunR * 0.9);
      ctx.lineTo(sunR * 0.22, -sunR * 0.9);
      ctx.lineTo(sunR * 0.65, -sunR * 4.3);
      ctx.lineTo(-sunR * 0.65, -sunR * 4.3);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Crisp warm ivory-gold sun disc (warms amber when dragged low)
    const disc = ctx.createRadialGradient(sunX - sunR * 0.25, sunY - sunR * 0.25, 2, sunX, sunY, sunR);
    disc.addColorStop(0, '#FFFDF5');
    disc.addColorStop(0.55, `rgb(${Math.round(lerp(254, 254, warmth))}, ${Math.round(lerp(240, 215, warmth))}, ${Math.round(lerp(184, 130, warmth))})`);
    disc.addColorStop(1, `rgb(${Math.round(lerp(252, 249, warmth))}, ${Math.round(lerp(211, 152, warmth))}, ${Math.round(lerp(77, 68, warmth))})`);
    ctx.fillStyle = disc;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    ctx.fill();

    // Subtle glowing ring cue when hovering or dragging the sun
    if (sunState.hover || sunState.dragging) {
      ctx.strokeStyle = `rgba(245, 158, 11, ${(sunState.dragging ? 0.34 : 0.22).toFixed(3)})`;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunR + 6 + Math.sin(t * 4) * 1.4, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Wispy multi-lobe atmospheric clouds with dynamic directional lighting from the sun!
    for (const c of clouds) {
      const cx = c.x - px * (0.35 + c.scale * 0.2);
      const cy = c.y - py * 0.18 + Math.sin(t * 0.22 + c.drift) * 4;
      const sc = c.scale;

      const sdx = sunX - cx;
      const sdy = sunY - cy;
      const sLen = Math.hypot(sdx, sdy) || 1;
      const lx = sdx / sLen;
      const ly = sdy / sLen;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(sc, sc);

      // Cool sky shadow offset away from the sun
      for (const l of c.lobes) {
        const ug = ctx.createRadialGradient(
          l.ox - lx * 5, l.oy - ly * 5 + 3, 4,
          l.ox - lx * 5, l.oy - ly * 5 + 3, l.rx * 1.15
        );
        ug.addColorStop(0, `rgba(${Math.round(lerp(148, 186, warmth))}, ${Math.round(lerp(179, 174, warmth))}, ${Math.round(lerp(214, 178, warmth))}, ${(0.15 * c.alpha).toFixed(3)})`);
        ug.addColorStop(1, 'rgba(148, 179, 214, 0)');
        ctx.fillStyle = ug;
        ctx.beginPath();
        ctx.ellipse(l.ox - lx * 3, l.oy - ly * 3 + 3, l.rx * 1.15, l.ry * 1.05, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Soft sunlit puff highlight offset toward the sun
      for (const l of c.lobes) {
        const cg = ctx.createRadialGradient(
          l.ox + lx * 6, l.oy + ly * 5, 4,
          l.ox, l.oy, l.rx * 1.08
        );
        cg.addColorStop(0, `rgba(255, ${Math.round(lerp(255, 250, warmth))}, ${Math.round(lerp(255, 238, warmth))}, ${(0.92 * c.alpha).toFixed(3)})`);
        cg.addColorStop(0.62, `rgba(244, 248, 255, ${(0.56 * c.alpha).toFixed(3)})`);
        cg.addColorStop(1, 'rgba(244, 248, 255, 0)');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.ellipse(l.ox, l.oy, l.rx * 1.08, l.ry * 1.02, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    // Floating golden sun-motes (gentle ambient bokeh drifting in the daylight breeze)
    for (const m of motes) {
      const mx = m.x - px * 0.2;
      const my = m.y - py * 0.14;
      const tw = 0.65 + 0.35 * Math.sin(t * 1.3 + m.phase);
      const a = m.alpha * tw;
      ctx.fillStyle = m.warm
        ? `rgba(245, ${Math.round(lerp(195, 162, warmth))}, ${Math.round(lerp(90, 72, warmth))}, ${a.toFixed(3)})`
        : `rgba(148, 197, 253, ${(a * 0.9).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(mx, my, m.r * (0.85 + tw * 0.25), 0, Math.PI * 2);
      ctx.fill();
    }

    // Graceful distant soaring sky birds (minimalist V silhouettes)
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const b of birds) {
      const p = b.life / b.maxLife;
      const fadeIn = Math.min(1, p / 0.12);
      const fadeOut = Math.min(1, (1 - p) / 0.22);
      const alpha = Math.max(0, Math.min(fadeIn, fadeOut) * (b.fromClick ? 0.38 : 0.32));
      if (alpha <= 0.01) continue;
      const wing = Math.sin(t * b.flapSpeed + b.phase) * (b.span * 0.42);
      const dir = b.vx >= 0 ? 1 : -1;
      ctx.strokeStyle = `rgba(51, 85, 130, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(b.x - b.span * dir, b.y + wing);
      ctx.quadraticCurveTo(b.x - b.span * 0.4 * dir, b.y - b.span * 0.28 + wing * 0.35, b.x, b.y);
      ctx.quadraticCurveTo(b.x + b.span * 0.4 * dir, b.y - b.span * 0.28 + wing * 0.35, b.x + b.span * dir, b.y + wing);
      ctx.stroke();
    }

    // Golden sparks trail (from dragging sun or clicking sky)
    for (const sp of solarSparks) {
      const alpha = Math.max(0, 1 - sp.life / sp.maxLife);
      ctx.fillStyle = `rgba(245, ${Math.round(lerp(189, 140, warmth))}, 58, ${(alpha * 0.78).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r * alpha, 0, Math.PI * 2);
      ctx.fill();
    }

    // Golden sun-ripple shimmer on click
    for (const r of ripples) {
      const p = r.life / r.maxLife;
      const ease = 1 - Math.pow(1 - p, 3);
      const rad = 10 + ease * 115;
      const alpha = (1 - p) * 0.42;
      ctx.strokeStyle = `rgba(245, ${Math.round(lerp(189, 146, warmth))}, 66, ${alpha.toFixed(3)})`;
      ctx.lineWidth = Math.max(0.6, 2.2 * (1 - p));
      ctx.beginPath();
      ctx.arc(r.x, r.y, rad, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(125, 180, 232, ${(alpha * 0.65).toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(r.x, r.y, rad * 0.64, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }

  function update(dt) {
    elapsed += dt;
    const targetDark = isDark ? 1 : 0;
    darkBlend += (targetDark - darkBlend) * Math.min(1, dt * 6);

    ptr.sx += (ptr.tx - ptr.sx) * Math.min(1, dt * 4.5);
    ptr.sy += (ptr.ty - ptr.sy) * Math.min(1, dt * 4.5);

    // Smooth sun position update (tracks drag directly, returns gently to home pocket on double-click)
    const def = defaultSunNorm();
    const px = (ptr.sx - 0.5) * 28;
    const py = (ptr.sy - 0.5) * 18;
    const targetSunX = (sunState.custom ? sunState.nx : def.nx) * W - (sunState.dragging ? 0 : px * 0.35);
    const targetSunY = (sunState.custom ? sunState.ny : def.ny) * H - (sunState.dragging ? 0 : py * 0.25);
    const follow = sunState.dragging ? 0.38 : 0.14;
    sunState.x += (targetSunX - sunState.x) * Math.min(1, follow * (dt * 60));
    sunState.y += (targetSunY - sunState.y) * Math.min(1, follow * (dt * 60));
    sunState.pulse *= Math.pow(0.03, dt);

    // Drift clouds and damp click/drag breeze impulses
    for (const c of clouds) {
      c.x += (c.speed + c.vx) * dt;
      c.y += c.vy * dt;
      c.vx *= Math.pow(0.22, dt);
      c.vy *= Math.pow(0.22, dt);
      const targetY = c.baseY * H;
      c.y += (targetY - c.y) * Math.min(1, dt * 1.4);
      const pad = 160 * c.scale;
      if (c.x - pad > W) c.x = -pad;
      if (c.x + pad < 0) c.x = W + pad;
    }

    // Drift floating golden sun-motes gently upward and nudge softly from cursor
    for (const m of motes) {
      m.x += (m.vx + Math.sin(elapsed * 0.6 + m.phase) * 4) * dt;
      m.y += m.vy * dt;
      if (!isDark && ptr.active) {
        const dx = m.x - ptr.x;
        const dy = m.y - ptr.y;
        const d = Math.hypot(dx, dy);
        if (d < 95 && d > 1) {
          const f = (1 - d / 95) * 28 * dt;
          m.x += (dx / d) * f;
          m.y += (dy / d) * f;
        }
      }
      if (m.y < -12) {
        m.y = H + 12;
        m.x = Math.random() * W;
      }
      if (m.x < -12) m.x = W + 12;
      if (m.x > W + 12) m.x = -12;
    }

    // Periodic ambient shooting star (dark mode) & distant soaring birds (light mode)
    if (!reduced) {
      if (isDark) {
        nextAutoMeteor -= dt;
        if (nextAutoMeteor <= 0) {
          nextAutoMeteor = rand(9, 15);
          spawnMeteor(rand(W * 0.12, W * 0.72), rand(H * 0.04, H * 0.3), false);
        }
      } else {
        nextBirdFlock -= dt;
        if (nextBirdFlock <= 0) {
          nextBirdFlock = rand(8.5, 13.5);
          spawnBirdPair(0, 0, false);
        }
      }
    }

    for (let i = birds.length - 1; i >= 0; i--) {
      const b = birds[i];
      b.x += b.vx * dt;
      b.y += (b.vy + Math.sin(elapsed * 1.4 + b.phase) * 5) * dt;
      b.life += dt;
      if (b.life >= b.maxLife || b.x < -80 || b.x > W + 80 || b.y < -60) birds.splice(i, 1);
    }

    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      m.life += dt;
      if (m.life >= m.maxLife) meteors.splice(i, 1);
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vx *= Math.pow(0.3, dt);
      sp.vy *= Math.pow(0.3, dt);
      sp.life += dt;
      if (sp.life >= sp.maxLife) sparks.splice(i, 1);
    }

    for (let i = solarSparks.length - 1; i >= 0; i--) {
      const sp = solarSparks[i];
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vx *= Math.pow(0.35, dt);
      sp.vy *= Math.pow(0.35, dt);
      sp.life += dt;
      if (sp.life >= sp.maxLife) solarSparks.splice(i, 1);
    }

    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      r.life += dt;
      if (r.life >= r.maxLife) ripples.splice(i, 1);
    }
  }

  function draw(t) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    drawLightSky(t, 1 - darkBlend);
    drawDarkSky(t, darkBlend);
  }

  function loop(now) {
    raf = 0;
    if (document.hidden) return;
    const dt = lastT ? Math.min(0.05, (now - lastT) / 1000) : 0.016;
    lastT = now;
    update(dt);
    draw(elapsed);
    raf = requestAnimationFrame(loop);
  }

  function start() {
    if (reduced) {
      darkBlend = isDark ? 1 : 0;
      draw(0);
      return;
    }
    if (!raf && !document.hidden) {
      lastT = 0;
      raf = requestAnimationFrame(loop);
    }
  }

  const isOverUI = (target) => !!(target && target.closest && target.closest(UI_BLOCK));

  function endSunDrag() {
    if (!sunState.dragging) return;
    sunState.dragging = false;
    sunState.pointerId = -1;
    root.style.cursor = '';
    root.style.userSelect = '';
    sunState.pulse = 1;
    spawnRipple(sunState.x, sunState.y, false);
    spawnSolarSparks(sunState.x, sunState.y, 5, false);
  }

  // Capture-phase pointerdown so dragging the sun works cleanly even if dragged over empty canvas areas near the portrait
  addEventListener(
    'pointerdown',
    (e) => {
      if (reduced || isOverUI(e.target)) return;

      if (!isDark) {
        const dSun = Math.hypot(e.clientX - sunState.x, e.clientY - sunState.y);
        if (dSun <= sunRadius() * 1.95) {
          e.preventDefault();
          e.stopPropagation();
          sunState.dragging = true;
          sunState.custom = true;
          sunState.pointerId = e.pointerId;
          sunState.offX = e.clientX - sunState.x;
          sunState.offY = e.clientY - sunState.y;
          sunState.lastSparkX = e.clientX;
          sunState.lastSparkY = e.clientY;
          root.style.cursor = 'grabbing';
          root.style.userSelect = 'none';
          return;
        }
        spawnRipple(e.clientX, e.clientY, true);
      } else {
        spawnMeteor(e.clientX, e.clientY, true);
      }
    },
    { capture: true, passive: false }
  );

  addEventListener(
    'pointermove',
    (e) => {
      ptr.x = e.clientX;
      ptr.y = e.clientY;
      ptr.tx = clamp(e.clientX / Math.max(1, W), 0, 1);
      ptr.ty = clamp(e.clientY / Math.max(1, H), 0, 1);
      ptr.active = true;

      if (sunState.dragging && e.pointerId === sunState.pointerId) {
        sunState.nx = clamp((e.clientX - sunState.offX) / Math.max(1, W), 0.04, 0.96);
        sunState.ny = clamp((e.clientY - sunState.offY) / Math.max(1, H), 0.06, 0.88);
        const sdx = e.clientX - sunState.lastSparkX;
        const sdy = e.clientY - sunState.lastSparkY;
        if (Math.hypot(sdx, sdy) > 10) {
          spawnSolarSparks(sunState.x, sunState.y, 2, false);
          sunState.lastSparkX = e.clientX;
          sunState.lastSparkY = e.clientY;
        }
        for (const c of clouds) {
          const dx = c.x - sunState.x;
          const dy = c.y - sunState.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 220 && dist > 1) {
            const push = (1 - dist / 220) * 18;
            c.vx += (dx / dist) * push;
            c.vy += (dy / dist) * (push * 0.25);
          }
        }
        return;
      }

      if (!coarse && !isDark && !reduced) {
        const near = !isOverUI(e.target) && Math.hypot(e.clientX - sunState.x, e.clientY - sunState.y) <= sunRadius() * 1.85;
        if (near !== sunState.hover) {
          sunState.hover = near;
          document.body.style.cursor = near ? 'grab' : '';
        }
      } else if (sunState.hover) {
        sunState.hover = false;
        document.body.style.cursor = '';
      }
    },
    { passive: true }
  );

  addEventListener('pointerup', endSunDrag, { passive: true });
  addEventListener('pointercancel', endSunDrag, { passive: true });

  addEventListener('dblclick', (e) => {
    if (reduced || isDark || isOverUI(e.target)) return;
    if (Math.hypot(e.clientX - sunState.x, e.clientY - sunState.y) <= sunRadius() * 2.1) {
      sunState.custom = false;
      sunState.pulse = 1;
      spawnRipple(sunState.x, sunState.y, false);
    }
  });

  document.addEventListener('pointerleave', () => {
    ptr.active = false;
    ptr.tx = 0.5;
    ptr.ty = 0.5;
    if (sunState.hover) {
      sunState.hover = false;
      document.body.style.cursor = '';
    }
  });

  new MutationObserver(() => {
    isDark = root.dataset.mode === 'dark';
    if (isDark) {
      endSunDrag();
      sunState.hover = false;
      document.body.style.cursor = '';
    }
    if (reduced) {
      darkBlend = isDark ? 1 : 0;
      draw(0);
    }
  }).observe(root, { attributes: true, attributeFilter: ['data-mode'] });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    } else if (!document.hidden) {
      start();
    }
  });

  addEventListener('resize', resize, { passive: true });
  resize();
  start();
})();
