import { useEffect, useRef } from 'react';

export default function StarfieldCanvas({ mode }) {
  const canvasRef = useRef(null);
  const modeRef = useRef(mode);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars = [];
    let shooting = null;
    let nextShootAt = performance.now() + 5500;
    let paused = false;

    const createStars = () => {
      const count = Math.min(180, Math.max(75, Math.floor((width * height) / 9800)));
      stars = Array.from({ length: count }, () => {
        const depth = Math.random();
        const hueRoll = Math.random();
        const color =
          hueRoll > 0.72
            ? [125, 211, 252]
            : hueRoll > 0.44
              ? [165, 180, 252]
              : [237, 243, 255];
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.55 + depth * 1.45,
          baseAlpha: 0.2 + depth * 0.65,
          phase: Math.random() * Math.PI * 2,
          speed: 0.6 + Math.random() * 1.7,
          driftX: (Math.random() - 0.5) * (0.04 + depth * 0.08),
          driftY: -(0.02 + depth * 0.06),
          color
        };
      });
    };

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createStars();
    };

    const drawStatic = () => {
      const isDark = modeRef.current === 'dark';
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        const alpha = isDark ? s.baseAlpha * 0.75 : s.baseAlpha * 0.2;
        ctx.fillStyle = isDark
          ? `rgba(${s.color[0]}, ${s.color[1]}, ${s.color[2]}, ${alpha.toFixed(3)})`
          : `rgba(29, 78, 216, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now) => {
      if (paused) return;
      const isDark = modeRef.current === 'dark';
      const t = now * 0.001;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        s.x += s.driftX;
        s.y += s.driftY;
        if (s.x < -2) s.x = width + 2;
        if (s.x > width + 2) s.x = -2;
        if (s.y < -2) s.y = height + 2;

        const twinkle = 0.62 + 0.38 * Math.sin(t * s.speed + s.phase);
        const alpha = isDark ? s.baseAlpha * twinkle : s.baseAlpha * twinkle * 0.22;

        ctx.fillStyle = isDark
          ? `rgba(${s.color[0]}, ${s.color[1]}, ${s.color[2]}, ${alpha.toFixed(3)})`
          : `rgba(29, 78, 216, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (isDark && s.r > 1.65 && twinkle > 0.9) {
          ctx.fillStyle = `rgba(186, 230, 253, ${(alpha * 0.26).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 2.7, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (isDark && !shooting && now >= nextShootAt) {
        shooting = {
          x: Math.random() * width * 0.72,
          y: Math.random() * height * 0.35,
          vx: 8.5 + Math.random() * 4.5,
          vy: 3.4 + Math.random() * 2.2,
          life: 0,
          maxLife: 48
        };
        nextShootAt = now + 7200 + Math.random() * 7500;
      }

      if (shooting && isDark) {
        shooting.x += shooting.vx;
        shooting.y += shooting.vy;
        shooting.life += 1;
        const p = shooting.life / shooting.maxLife;
        const fade = Math.sin(p * Math.PI);
        const tailX = shooting.x - shooting.vx * 11;
        const tailY = shooting.y - shooting.vy * 11;

        const grad = ctx.createLinearGradient(shooting.x, shooting.y, tailX, tailY);
        grad.addColorStop(0, `rgba(224, 242, 254, ${(fade * 0.85).toFixed(3)})`);
        grad.addColorStop(0.35, `rgba(56, 189, 248, ${(fade * 0.45).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(56, 189, 248, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(shooting.x, shooting.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        if (shooting.life >= shooting.maxLife) {
          shooting = null;
        }
      } else if (!isDark) {
        shooting = null;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (document.hidden) {
        paused = true;
        window.cancelAnimationFrame(rafId);
      } else {
        paused = false;
        if (reduced) {
          drawStatic();
        } else {
          rafId = window.requestAnimationFrame(tick);
        }
      }
    };

    resize();
    if (reduced) {
      drawStatic();
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="starfield-canvas" aria-hidden="true" />;
}

