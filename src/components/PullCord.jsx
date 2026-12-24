import { useEffect, useRef } from 'react';

const SEGMENTS = 10;
const SEG_LEN = 7.4;
const GRAVITY = 1750;
const DAMPING = 0.985;
const SWITCH_PULL = 26;

export default function PullCord({ mode, onToggle }) {
  const layerRef = useRef(null);
  const canvasRef = useRef(null);
  const hitRef = useRef(null);
  const onToggleRef = useRef(onToggle);
  const modeRef = useRef(mode);

  useEffect(() => {
    onToggleRef.current = onToggle;
  }, [onToggle]);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hit = hitRef.current;
    const layer = layerRef.current;
    if (!canvas || !hit || !layer) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = 112;
    const H = 250;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const anchorX = 68;
    const baseAnchorY = 0;

    const points = Array.from({ length: SEGMENTS + 1 }, (_, i) => ({
      x: anchorX,
      y: baseAnchorY + i * SEG_LEN,
      px: anchorX,
      py: baseAnchorY + i * SEG_LEN
    }));

    let anchorY = baseAnchorY;
    let dragging = false;
    let armed = false;
    let toggledDuringDrag = false;
    let dragStartY = 0;
    let pointerX = anchorX;
    let pointerY = baseAnchorY + SEGMENTS * SEG_LEN;
    let rafId = 0;
    let lastTime = performance.now();
    let swayBoost = 0;

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      return {
        stroke: cs.getPropertyValue('--cord-stroke').trim() || '#B8D4F8',
        ferrule: cs.getPropertyValue('--cord-ferrule').trim() || '#60A5FA',
        knob: cs.getPropertyValue('--cord-knob').trim() || '#EDF3FF',
        knobRim: cs.getPropertyValue('--cord-knob-rim').trim() || '#38BDF8',
        shadow: parseFloat(cs.getPropertyValue('--cord-shadow')) || 0.5
      };
    };

    const stepPhysics = (dt) => {
      const clampedDt = Math.min(dt, 0.032);
      const dtSq = clampedDt * clampedDt;

      // Return anchor smoothly to top when released
      if (!dragging) {
        anchorY += (baseAnchorY - anchorY) * 0.22;
      }

      points[0].x = anchorX;
      points[0].y = anchorY;

      for (let i = 1; i <= SEGMENTS; i += 1) {
        const p = points[i];
        const vx = (p.x - p.px) * DAMPING;
        const vy = (p.y - p.py) * DAMPING;
        p.px = p.x;
        p.py = p.y;
        p.x += vx;
        p.y += vy + GRAVITY * dtSq;
      }

      if (dragging) {
        const tip = points[SEGMENTS];
        const pullRaw = Math.max(0, pointerY - (baseAnchorY + SEGMENTS * SEG_LEN));
        const pullClamped = Math.min(54, pullRaw * 0.65);
        anchorY = baseAnchorY + pullClamped * 0.62;
        tip.x = Math.max(16, Math.min(W - 16, pointerX));
        tip.y = Math.max(36, Math.min(H - 28, pointerY));

        if (!toggledDuringDrag && pullClamped >= SWITCH_PULL) {
          toggledDuringDrag = true;
          armed = true;
          onToggleRef.current?.();
        }
      }

      if (swayBoost !== 0) {
        points[SEGMENTS].x += swayBoost;
        swayBoost *= 0.85;
        if (Math.abs(swayBoost) < 0.05) swayBoost = 0;
      }

      // Distance constraints
      for (let iter = 0; iter < 6; iter += 1) {
        points[0].x = anchorX;
        points[0].y = anchorY;
        for (let i = 0; i < SEGMENTS; i += 1) {
          const a = points[i];
          const b = points[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.001;
          const diff = (dist - SEG_LEN) / dist;
          if (i === 0) {
            b.x -= dx * diff;
            b.y -= dy * diff;
          } else if (dragging && i + 1 === SEGMENTS) {
            a.x += dx * diff;
            a.y += dy * diff;
          } else {
            a.x += dx * diff * 0.5;
            a.y += dy * diff * 0.5;
            b.x -= dx * diff * 0.5;
            b.y -= dy * diff * 0.5;
          }
        }
      }
    };

    const draw = () => {
      const colors = readColors();
      ctx.clearRect(0, 0, W, H);

      // Subtle anchor ceiling cap
      ctx.fillStyle = colors.ferrule;
      ctx.beginPath();
      ctx.roundRect(anchorX - 8, 0, 16, 4.5, [0, 0, 4, 4]);
      ctx.fill();

      // Shadow rope
      ctx.save();
      ctx.translate(2.5, 3);
      ctx.strokeStyle = `rgba(0, 0, 0, ${colors.shadow * 0.45})`;
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < SEGMENTS; i += 1) {
        const xc = (points[i].x + points[i + 1].x) * 0.5;
        const yc = (points[i].y + points[i + 1].y) * 0.5;
        ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
      }
      ctx.lineTo(points[SEGMENTS].x, points[SEGMENTS].y);
      ctx.stroke();
      ctx.restore();

      // Braided cord
      ctx.strokeStyle = colors.stroke;
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < SEGMENTS; i += 1) {
        const xc = (points[i].x + points[i + 1].x) * 0.5;
        const yc = (points[i].y + points[i + 1].y) * 0.5;
        ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
      }
      ctx.lineTo(points[SEGMENTS].x, points[SEGMENTS].y);
      ctx.stroke();

      // Tip angle for ferrule & bulb knob
      const tip = points[SEGMENTS];
      const prev = points[SEGMENTS - 1];
      const angle = Math.atan2(tip.y - prev.y, tip.x - prev.x) - Math.PI / 2;

      ctx.save();
      ctx.translate(tip.x, tip.y);
      ctx.rotate(angle);

      // Metallic ferrule
      ctx.fillStyle = colors.ferrule;
      ctx.beginPath();
      ctx.roundRect(-3.6, -2, 7.2, 6, 2);
      ctx.fill();

      // Tactile pull knob
      ctx.fillStyle = colors.knob;
      ctx.strokeStyle = colors.knobRim;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, 12.5, 6.5, 9.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Tiny inner star dot inside knob
      ctx.fillStyle = colors.knobRim;
      ctx.beginPath();
      ctx.arc(0, 11.5, 1.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Sync accessible hitbox over the knob
      hit.style.left = `${tip.x}px`;
      hit.style.top = `${tip.y + 11}px`;
    };

    const loop = (now) => {
      const dt = (now - lastTime) * 0.001;
      lastTime = now;
      stepPhysics(dt);
      draw();
      rafId = window.requestAnimationFrame(loop);
    };

    const getLocal = (clientX, clientY) => {
      const rect = layer.getBoundingClientRect();
      return { x: clientX - rect.left, y: clientY - rect.top };
    };

    const onPointerDown = (e) => {
      dragging = true;
      armed = false;
      toggledDuringDrag = false;
      dragStartY = e.clientY;
      const p = getLocal(e.clientX, e.clientY);
      pointerX = p.x;
      pointerY = p.y;
      hit.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
      if (!dragging) return;
      const p = getLocal(e.clientX, e.clientY);
      pointerX = p.x;
      pointerY = p.y;
    };

    const onPointerUp = (e) => {
      if (!dragging) return;
      dragging = false;
      hit.releasePointerCapture?.(e.pointerId);
      const movedY = Math.abs(e.clientY - dragStartY);
      if (!armed && movedY < 10) {
        // Quick tap/click tug animation + toggle
        swayBoost = 2.6;
        anchorY = baseAnchorY + 18;
        points[SEGMENTS].y += 22;
        onToggleRef.current?.();
      }
    };

    const onBrush = () => {
      if (!dragging) swayBoost = (Math.random() > 0.5 ? 1 : -1) * 1.65;
    };

    const onKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        swayBoost = 2.4;
        anchorY = baseAnchorY + 16;
        onToggleRef.current?.();
      }
    };

    hit.addEventListener('pointerdown', onPointerDown);
    hit.addEventListener('pointermove', onPointerMove);
    hit.addEventListener('pointerup', onPointerUp);
    hit.addEventListener('pointercancel', onPointerUp);
    hit.addEventListener('pointerenter', onBrush);
    hit.addEventListener('keydown', onKeyDown);

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      hit.removeEventListener('pointerdown', onPointerDown);
      hit.removeEventListener('pointermove', onPointerMove);
      hit.removeEventListener('pointerup', onPointerUp);
      hit.removeEventListener('pointercancel', onPointerUp);
      hit.removeEventListener('pointerenter', onBrush);
      hit.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const label = mode === 'dark' ? 'Pull cord to switch to light mode' : 'Pull cord to switch to dark mode';

  return (
    <div ref={layerRef} className="pull-cord-layer" aria-label="Theme switch pull cord">
      <canvas ref={canvasRef} className="pull-cord-canvas" aria-hidden="true" />
      <button
        ref={hitRef}
        type="button"
        className="pull-cord-hit"
        aria-label={label}
        aria-pressed={mode === 'light'}
      />
      <span className="pull-cord-tooltip" aria-hidden="true">
        {mode === 'dark' ? 'Pull for light' : 'Pull for galaxy'}
      </span>
    </div>
  );
}

