import { useEffect } from 'react';
import { reducedMotion } from './motion';

// Layers marked data-depth shift with the mouse, or with phone tilt, for a sense of depth.
export function useHeroParallax(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion()) return undefined;

    const layers = [...root.querySelectorAll('[data-depth]')];
    let frame = 0;
    let target = { x: 0, y: 0 };

    const apply = () => {
      frame = 0;
      layers.forEach((el) => {
        const d = Number(el.dataset.depth);
        el.style.transform = `translate3d(${(-target.x * 40 * d).toFixed(1)}px, ${(-target.y * 24 * d).toFixed(1)}px, 0)`;
      });
    };
    const queue = (x, y) => {
      target = { x, y };
      if (!frame) frame = requestAnimationFrame(apply);
    };

    const onMove = (e) => queue(e.clientX / window.innerWidth - 0.5, e.clientY / window.innerHeight - 0.5);
    const onLeave = () => queue(0, 0);
    // Phones: tilt left/right and forward/back, clamped to a gentle range.
    const onTilt = (e) => {
      if (e.gamma == null || e.beta == null) return;
      const x = Math.max(-1, Math.min(1, e.gamma / 25)) / 2;
      const y = Math.max(-1, Math.min(1, (e.beta - 45) / 25)) / 2;
      queue(x, y);
    };

    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (coarse) window.addEventListener('deviceorientation', onTilt);
    else {
      root.addEventListener('mousemove', onMove);
      root.addEventListener('mouseleave', onLeave);
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('deviceorientation', onTilt);
      root.removeEventListener('mousemove', onMove);
      root.removeEventListener('mouseleave', onLeave);
    };
  }, [rootRef]);
}

