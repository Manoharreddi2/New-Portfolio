import React, { useEffect, useRef } from 'react';

const TEXT = '.hero-intro, .hero-name, .hero-script, .hero-sub';
const BUTTONS = '.hero-cta .btn';
const GROW_SECONDS = 10;
const WIPE_RADIUS = 30;

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

/* The element's text grouped into visual lines, with each character's x position. */
function textLines(el) {
  const lines = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const cs = getComputedStyle(node.parentElement);
    for (let i = 0; i < node.length; i += 1) {
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      const box = range.getClientRects()[0];
      if (box && box.width) {
        let line = lines[lines.length - 1];
        if (!line || line.font !== cs.font || Math.abs(line.top - box.top) > box.height * 0.4) {
          line = { chars: [], top: box.top, height: box.height, font: cs.font, spacing: cs.letterSpacing, size: parseFloat(cs.fontSize) };
          lines.push(line);
        }
        line.chars.push({ char: node.data[i], x: box.left });
      }
    }
  }
  return lines;
}

/* Turn the top edge of one line of letters into ledges that snow can sit on. */
function ledgesFor(top, size, dpr) {
  const ledges = [];
  const jump = Math.max(1.6, size * 0.05);
  const depth = clamp(size * (size < 26 ? 0.06 : 0.08), 1.1, 8);
  let start = -1;
  for (let x = 0; x <= top.length; x += 1) {
    const solid = x < top.length && top[x] >= 0;
    if (start >= 0 && (!solid || Math.abs(top[x] - top[x - 1]) > jump)) {
      const n = x - start;
      if (n > 3) {
        const edge = top.slice(start, x);
        const cap = new Float32Array(n);
        for (let i = 0; i < n; i += 1) {
          const a = Math.max(0, i - 3);
          const b = Math.min(n - 1, i + 3);
          const slope = (edge[b] - edge[a]) / ((b - a) / dpr);
          const fromEnd = Math.min(i, n - 1 - i) / dpr;
          const dome = Math.sqrt(Math.min(1, (fromEnd + 0.4) / (depth * 1.1)));
          const px = (start + i) / dpr;
          const bumps = 0.8 + 0.17 * Math.sin(px / 7 + start) + 0.12 * Math.sin(px / 3.1);
          cap[i] = (depth * dome * bumps) / (1 + slope * slope * 0.55);
        }
        for (let pass = 0; pass < 3; pass += 1) {
          for (let i = 1; i < n - 1; i += 1) cap[i] = (cap[i - 1] + cap[i] * 2 + cap[i + 1]) / 4;
        }
        ledges.push({ start, n, edge, cap, amount: new Float32Array(n), rate: 0.8 + Math.random() * 0.45 });
      }
      start = -1;
    }
    if (solid && start < 0) start = x;
  }
  return ledges;
}

/* Snow that settles on the hero lettering and buttons. Slide the cursor or a finger over it to brush it off. */
export function TextSnow() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    const photo = cv.parentElement;
    const ctx = cv.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let w = 0;
    let h = 0;
    let lines = [];
    let bits = [];
    let raf = 0;
    let last = 0;
    let visible = false;
    let pointer = null;
    let disposed = false;

    const measure = () => {
      const origin = photo.getBoundingClientRect();
      w = photo.clientWidth;
      h = photo.clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      lines = [];
      bits = [];
      const mask = document.createElement('canvas');
      mask.width = cv.width;
      mask.height = cv.height;
      const g = mask.getContext('2d', { willReadFrequently: true });

      // Read back whatever shape was just drawn between these heights and add its ledges.
      const addShape = (from, height, size) => {
        const y0 = Math.max(0, Math.floor(from * dpr));
        const rows = Math.min(mask.height - y0, Math.ceil(height * dpr));
        if (rows <= 0) return;
        const { data } = g.getImageData(0, y0, mask.width, rows);
        const top = new Float32Array(mask.width).fill(-1);
        for (let x = 0; x < mask.width; x += 1) {
          for (let y = 0; y < rows; y += 1) {
            const alpha = data[(y * mask.width + x) * 4 + 3];
            if (alpha > 100) { top[x] = (y0 + y + 1 - alpha / 255) / dpr; break; }
          }
        }
        lines.push({ top: y0 / dpr, bottom: (y0 + rows) / dpr, ledges: ledgesFor(top, size, dpr) });
      };
      photo.querySelectorAll(TEXT).forEach((el) => {
        // Measure unrotated, then draw with the element's own transform (the tagline is tilted).
        const cs = getComputedStyle(el);
        const tilt = new DOMMatrix(cs.transform === 'none' ? '' : cs.transform);
        const [ox, oy] = cs.transformOrigin.split(' ').map(parseFloat);
        el.style.transform = 'none';
        const box = el.getBoundingClientRect();
        const found = textLines(el);
        el.style.transform = '';
        const cx = box.left - origin.left + ox;
        const cy = box.top - origin.top + oy;

        found.forEach((line) => {
          g.setTransform(1, 0, 0, 1, 0, 0);
          g.clearRect(0, 0, mask.width, mask.height);
          g.setTransform(new DOMMatrix().scale(dpr).translate(cx, cy).multiply(tilt).translate(-cx, -cy));
          g.font = line.font;
          const text = line.chars.map((c) => c.char).join('');
          const m = g.measureText(text);
          const baseline = line.top - origin.top + (line.height + m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2;
          if ('letterSpacing' in g) {
            g.letterSpacing = line.spacing === 'normal' ? '0px' : line.spacing;
            g.fillText(text, line.chars[0].x - origin.left, baseline);
          } else {
            line.chars.forEach((c) => g.fillText(c.char, c.x - origin.left, baseline));
          }

          addShape(line.top - origin.top - line.height * 0.4, line.height * 1.8, line.size);
        });
      });

      photo.querySelectorAll(BUTTONS).forEach((el) => {
        const box = el.getBoundingClientRect();
        const x = box.left - origin.left;
        const y = box.top - origin.top;
        const r = box.height / 2;
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.clearRect(0, 0, mask.width, mask.height);
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        g.beginPath();
        g.arc(x + r, y + r, r, Math.PI / 2, Math.PI * 1.5);
        g.arc(x + box.width - r, y + r, r, -Math.PI / 2, Math.PI / 2);
        g.fill();
        addShape(y, box.height, box.height * 0.9);
      });
    };

    const drawLedge = ({ start, n, edge, cap, amount }) => {
      const snow = cap.map((c, i) => c * amount[i]);
      for (let pass = 0; pass < 2; pass += 1) {
        for (let i = 1; i < n - 1; i += 1) snow[i] = (snow[i - 1] + 2 * snow[i] + snow[i + 1]) / 4;
      }
      const layer = (color, up, down) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        for (let i = 0; i < n; i += 1) ctx.lineTo((start + i + 0.5) / dpr, edge[i] - snow[i] * up);
        for (let i = n - 1; i >= 0; i -= 1) ctx.lineTo((start + i + 0.5) / dpr, edge[i] + snow[i] * down);
        ctx.fill();
      };
      layer('rgba(120, 146, 190, 0.75)', 0.2, 0.5); // cool shadow, so white shows on cream letters
      layer('#dfe9fb', 1, 0.24);
      layer('#fff', 1, -0.22);
    };

    const frame = (now) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      let busy = bits.length > 0;
      lines.forEach(({ ledges }) => ledges.forEach(({ n, amount, rate }) => {
        for (let i = 0; i < n; i += 1) {
          if (amount[i] < 1) { amount[i] = Math.min(1, amount[i] + (dt / GROW_SECONDS) * rate); busy = true; }
        }
      }));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      lines.forEach(({ ledges }) => ledges.forEach(drawLedge));
      ctx.fillStyle = '#fff';
      bits = bits.filter((b) => { b.life -= dt * 0.75; return b.life > 0; });
      bits.forEach((b) => {
        b.vy += 230 * dt;
        b.vx *= 1 - 1.4 * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        ctx.globalAlpha = Math.min(1, b.life * 2);
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      // Once everything has settled there is nothing to redraw until the next wipe.
      raf = busy && visible ? requestAnimationFrame(frame) : 0;
    };

    const wake = () => {
      if (raf || !visible || disposed) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const wipe = (clientX, clientY) => {
      if (!visible) return;
      const origin = photo.getBoundingClientRect();
      const x = clientX - origin.left;
      const y = clientY - origin.top;
      const from = pointer || { x, y };
      pointer = { x, y };
      const dx = x - from.x;
      const dy = y - from.y;
      const len2 = dx * dx + dy * dy || 1;
      let wiped = false;
      lines.forEach(({ top, bottom, ledges }) => {
        if (Math.max(y, from.y) < top - WIPE_RADIUS || Math.min(y, from.y) > bottom + WIPE_RADIUS) return;
        ledges.forEach(({ start, n, edge, cap, amount }) => {
          const x0 = start / dpr;
          if (x0 > Math.max(x, from.x) + WIPE_RADIUS || x0 + n / dpr < Math.min(x, from.x) - WIPE_RADIUS) return;
          for (let i = 0; i < n; i += 1) {
            const px = x0 + i / dpr;
            const t = clamp(((px - from.x) * dx + (edge[i] - from.y) * dy) / len2, 0, 1);
            const dist = Math.hypot(from.x + t * dx - px, (from.y + t * dy - edge[i]) * 0.62);
            if (dist < WIPE_RADIUS && amount[i] > 0.02) {
              const left = amount[i] * Math.max(0, (dist - WIPE_RADIUS * 0.8) / (WIPE_RADIUS * 0.2));
              const gone = (amount[i] - left) * cap[i];
              amount[i] = left;
              wiped = true;
              if (bits.length < 400 && Math.random() < (gone * 0.075) / dpr) {
                bits.push({
                  x: px,
                  y: edge[i] - Math.random() * cap[i],
                  vx: clamp(dx * 7, -170, 170) + (Math.random() - 0.5) * 80,
                  vy: -25 - Math.random() * 75,
                  r: 0.8 + Math.random() * Math.min(2.6, cap[i] * 0.3),
                  life: 1,
                });
              }
            }
          }
        });
      });
      if (wiped) wake();
    };

    const onPointer = (e) => { if (e.pointerType !== 'touch') wipe(e.clientX, e.clientY); };
    // Passive touch events keep arriving while the page scrolls, and never block it.
    const onTouchStart = () => { pointer = null; };
    const onTouch = (e) => wipe(e.touches[0].clientX, e.touches[0].clientY);
    const onLeave = () => { pointer = null; };

    let size = '';
    const ro = new ResizeObserver(() => {
      const copy = photo.querySelector('.hero-copy');
      const next = `${photo.clientWidth}x${photo.clientHeight}/${copy.offsetHeight}`;
      if (!size || next === size) return;
      size = next;
      measure();
      wake();
    });
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });

    document.fonts.ready.then(() => {
      if (disposed) return;
      size = `${photo.clientWidth}x${photo.clientHeight}/${photo.querySelector('.hero-copy').offsetHeight}`;
      measure();
      ro.observe(photo);
      ro.observe(photo.querySelector('.hero-copy'));
      io.observe(cv);
    });
    window.addEventListener('pointermove', onPointer, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    photo.addEventListener('touchstart', onTouchStart, { passive: true });
    photo.addEventListener('touchmove', onTouch, { passive: true });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointer);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      photo.removeEventListener('touchstart', onTouchStart);
      photo.removeEventListener('touchmove', onTouch);
    };
  }, []);

  return <canvas className="hero-snow hero-text-snow" ref={ref} aria-hidden="true" />;
}
