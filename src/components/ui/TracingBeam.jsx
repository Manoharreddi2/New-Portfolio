import React, { useEffect, useRef, useState } from 'react';
// eslint-disable-next-line no-unused-vars -- used as <motion.div>/<motion.path>
import { motion, useTransform, useScroll, useSpring, useMotionValueEvent } from 'motion/react';

// Tracing Beam by Aceternity UI (ui.aceternity.com/components/tracing-beam),
// converted to JSX with plain CSS classes. The beam re-measures when the
// content resizes, and the start dot reacts to scroll.

export const TracingBeam = ({ children, className = '' }) => {
  const ref = useRef(null);
  const contentRef = useRef(null);
  const [svgHeight, setSvgHeight] = useState(0);
  const [started, setStarted] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => setStarted(v > 0));

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return undefined;
    const measure = () => setSvgHeight(el.offsetHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const y1 = useSpring(useTransform(scrollYProgress, [0, 0.8], [50, svgHeight]), {
    stiffness: 500,
    damping: 90,
  });
  const y2 = useSpring(useTransform(scrollYProgress, [0, 1], [50, svgHeight - 200]), {
    stiffness: 500,
    damping: 90,
  });

  const d = `M 1 0V -36 l 18 24 V ${svgHeight * 0.8} l -18 24V ${svgHeight}`;

  return (
    <motion.div ref={ref} className={`tracing-beam ${className}`.trim()}>
      <div className="tracing-beam-track" aria-hidden="true">
        <motion.div
          className="tracing-beam-dot"
          transition={{ duration: 0.2, delay: 0.5 }}
          animate={{ boxShadow: started ? 'none' : 'rgba(0, 0, 0, 0.24) 0px 3px 8px' }}
        >
          <motion.div
            className="tracing-beam-dot-core"
            transition={{ duration: 0.2, delay: 0.5 }}
            animate={{
              backgroundColor: started ? '#ffffff' : '#10b981',
              borderColor: started ? '#ffffff' : '#059669',
            }}
          />
        </motion.div>
        <svg viewBox={`0 0 20 ${svgHeight}`} width="20" height={svgHeight} className="tracing-beam-svg">
          <path d={d} fill="none" stroke="#9091A0" strokeOpacity="0.16" />
          <path d={d} fill="none" stroke="url(#tracing-beam-gradient)" strokeWidth="1.25" className="tracing-beam-glow" />
          <defs>
            <motion.linearGradient
              id="tracing-beam-gradient"
              gradientUnits="userSpaceOnUse"
              x1="0"
              x2="0"
              y1={y1}
              y2={y2}
            >
              <stop stopColor="#18CCFC" stopOpacity="0" />
              <stop stopColor="#18CCFC" />
              <stop offset="0.325" stopColor="#6344F5" />
              <stop offset="1" stopColor="#AE48FF" stopOpacity="0" />
            </motion.linearGradient>
          </defs>
        </svg>
      </div>
      <div ref={contentRef}>{children}</div>
    </motion.div>
  );
};

export default TracingBeam;
