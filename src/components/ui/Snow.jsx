import React, { useEffect, useRef } from 'react';

const rand = (a, b) => a + Math.random() * (b - a);

/* Tiny flakes drifting down behind the hero text. Pauses off screen and in hidden tabs. */
export function Snowfall() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext('2d');
    let w = 0;
    let h = 0;
    let flakes = [];
    let raf = 0;
    let last = 0;

    const resize = () => {
      const { clientWidth, clientHeight } = cv;
      if (clientWidth === w && clientHeight === h) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = clientWidth;
      h = clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#fff';
      flakes = Array.from({ length: Math.min(650, Math.round((w * h) / 3800)) }, () => ({
        x: rand(0, w), y: rand(0, h), r: rand(1.1, 2.7), squash: rand(0.55, 0.95),
        speed: rand(24, 58), alpha: rand(0.6, 1), phase: rand(0, 6.3), turn: rand(0, 3),
      }));
    };

    const frame = (now) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);
      flakes.forEach((f) => {
        f.y += f.speed * dt;
        f.x += (6 + Math.sin(now / 1700 + f.phase) * 9) * dt;
        f.turn += dt * 0.5;
        if (f.y > h) { f.y = -6; f.x = rand(0, w); }
        if (f.x > w + 6) f.x = -6;
        // Fade out near the bottom, where the hero melts into the page.
        ctx.globalAlpha = f.alpha * Math.max(0, Math.min(1, (h - f.y) / (h * 0.14)));
        ctx.beginPath();
        ctx.ellipse(f.x, f.y, f.r, f.r * f.squash, f.turn, 0, Math.PI * 2);
        ctx.fill();
      });
      raf = requestAnimationFrame(frame);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(cv);
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (!entry.isIntersecting) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    });
    io.observe(cv);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);

  return <canvas className="hero-snow" ref={ref} aria-hidden="true" />;
}
