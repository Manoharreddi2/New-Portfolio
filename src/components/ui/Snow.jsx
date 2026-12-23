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
      flakes = Array.from({ length: Math.min(260, Math.round((w * h) / 9500)) }, () => ({
        x: rand(0, w), y: rand(0, h), r: rand(1.1, 2.3), squash: rand(0.55, 0.95),
        speed: rand(20, 46), alpha: rand(0.6, 1), phase: rand(0, 6.3), turn: rand(0, 3),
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

const GROW_MS = 11000;

/* Snow that slowly settles along the rounded top edge of its (positioned) parent. */
export function SnowCap({ depth = 5, seed = 0 }) {
  const ref = useRef(null);

  useEffect(() => {
    const path = ref.current;
    const el = path.ownerSVGElement.parentElement;
    const start = performance.now();

    const draw = () => {
      const grown = Math.min(1, (performance.now() - start) / GROW_MS);
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const r = Math.min(h / 2, parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0);
      const inset = r * 0.3;
      const steps = Math.max(24, Math.round(w / 8));
      const top = [];
      const bottom = [];
      for (let i = 0; i <= steps; i += 1) {
        const x = inset + ((w - 2 * inset) * i) / steps;
        const corner = Math.max(0, r - x, x - (w - r));
        const edge = r - Math.sqrt(Math.max(0, r * r - corner * corner));
        const fromEnd = Math.min(x - inset, w - inset - x);
        const taper = r ? Math.sin((Math.min(1, fromEnd / (r * 1.1)) * Math.PI) / 2) : 1;
        const bumps = 0.78 + 0.16 * Math.sin(x / 23 + seed) + 0.1 * Math.sin(x / 9 + seed * 2);
        top.push(`${x.toFixed(1)} ${(edge - depth * grown * bumps * taper).toFixed(2)}`);
        bottom.unshift(`${x.toFixed(1)} ${(edge + 1.6 * grown * taper).toFixed(2)}`);
      }
      path.setAttribute('d', `M${top.join('L')}L${bottom.join('L')}Z`);
      return grown === 1;
    };

    draw();
    const id = setInterval(() => { if (draw()) clearInterval(id); }, 120);
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    return () => { clearInterval(id); ro.disconnect(); };
  }, [depth, seed]);

  return <svg className="snow-cap" aria-hidden="true"><path ref={ref} /></svg>;
}
