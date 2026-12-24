import { useEffect, useRef, useState } from 'react';
import { FiLayers } from 'react-icons/fi';

const PORTRAIT_SRC = '/assets/hero-portrait.png';

export default function PortraitReveal({ onOpenCard }) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const [colorLocked, setColorLocked] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    setIsTouch(coarse);
    if (coarse) return undefined;

    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return undefined;

    const ctx = canvas.getContext('2d');
    const maskCanvas = document.createElement('canvas');
    const maskCtx = maskCanvas.getContext('2d');
    if (!ctx || !maskCtx) return undefined;

    const img = new Image();
    img.src = PORTRAIT_SRC;

    let W = 0;
    let H = 0;
    let dpr = 1;
    let rafId = 0;
    let active = false;
    let pointerX = 0;
    let pointerY = 0;
    const trail = [];

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = Math.max(1, Math.round(rect.width));
      H = Math.max(1, Math.round(rect.height));
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      maskCanvas.width = W * dpr;
      maskCanvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawContainImage = (targetCtx) => {
      if (!img.complete || img.naturalWidth === 0) return;
      const ir = img.naturalWidth / img.naturalHeight;
      const cr = W / H;
      let dw = W;
      let dh = H;
      let dx = 0;
      let dy = 0;
      if (ir > cr) {
        dw = W;
        dh = W / ir;
        dx = 0;
        dy = H - dh;
      } else {
        dh = H;
        dw = H * ir;
        dx = (W - dw) * 0.5;
        dy = 0;
      }
      targetCtx.drawImage(img, dx, dy, dw, dh);
    };

    const render = () => {
      ctx.clearRect(0, 0, W, H);
      maskCtx.clearRect(0, 0, W, H);

      if (active) {
        trail.push({ x: pointerX, y: pointerY, r: 94, life: 1 });
        if (trail.length > 26) trail.shift();
      }

      for (let i = trail.length - 1; i >= 0; i -= 1) {
        const blob = trail[i];
        blob.life -= active ? 0.042 : 0.055;
        blob.r *= 0.992;
        if (blob.life <= 0) trail.splice(i, 1);
      }

      if (trail.length === 0) {
        rafId = 0;
        return;
      }

      maskCtx.save();
      for (let i = 0; i < trail.length; i += 1) {
        const b = trail[i];
        const radius = b.r * (0.45 + b.life * 0.55);
        const grad = maskCtx.createRadialGradient(b.x, b.y, radius * 0.18, b.x, b.y, radius);
        grad.addColorStop(0, `rgba(255,255,255,${Math.min(1, b.life * 1.4).toFixed(3)})`);
        grad.addColorStop(0.65, `rgba(255,255,255,${(b.life * 0.72).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        maskCtx.fillStyle = grad;
        maskCtx.beginPath();
        maskCtx.arc(b.x, b.y, radius, 0, Math.PI * 2);
        maskCtx.fill();
      }
      maskCtx.restore();

      ctx.save();
      ctx.drawImage(maskCanvas, 0, 0, W, H);
      ctx.globalCompositeOperation = 'source-in';
      drawContainImage(ctx);
      ctx.restore();

      rafId = window.requestAnimationFrame(render);
    };

    const kick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const onEnter = (e) => {
      const rect = stage.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
      active = true;
      kick();
    };

    const onMove = (e) => {
      const rect = stage.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
      active = true;
      kick();
    };

    const onLeave = () => {
      active = false;
      kick();
    };

    resize();
    window.addEventListener('resize', resize);
    stage.addEventListener('pointerenter', onEnter);
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerleave', onLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      stage.removeEventListener('pointerenter', onEnter);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const handleTap = () => {
    if (isTouch) {
      setColorLocked((prev) => !prev);
    }
  };

  return (
    <div className="hero__portrait-col">
      <button
        type="button"
        className="ability-badge"
        onClick={onOpenCard}
        aria-label="Open Hasan SR 3D ability card"
      >
        <span className="ability-badge__chip" aria-hidden="true">
          <FiLayers size={14} />
        </span>
        <span>
          My ability card
          <span className="ability-badge__sub">Tilt &amp; flip 3D</span>
        </span>
      </button>

      <div
        ref={stageRef}
        className={`portrait-stage${colorLocked ? ' is-color-locked' : ''}`}
        onClick={handleTap}
        role={isTouch ? 'button' : undefined}
        tabIndex={isTouch ? 0 : undefined}
        onKeyDown={isTouch ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleTap(); } } : undefined}
        aria-label={isTouch ? 'Tap portrait to toggle color' : 'Portrait of Hasan Shofiyyur Rahman — hover to reveal color'}
      >
        <div className="portrait-stage__glow" aria-hidden="true" />
        <img
          src={PORTRAIT_SRC}
          alt="Hasan Shofiyyur Rahman"
          className="portrait-stage__img"
          decoding="async"
          fetchPriority="high"
        />
        <canvas ref={canvasRef} className="portrait-stage__canvas" aria-hidden="true" />
        <span className="portrait-hint" aria-hidden="true">
          {isTouch ? (colorLocked ? 'Tap for B&W' : 'Tap for color') : 'Hover for color'}
        </span>
      </div>
    </div>
  );
}

