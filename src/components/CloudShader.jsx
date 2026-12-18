import React, { useEffect, useRef } from 'react';

// Animated volumetric-looking clouds rendered with a single WebGL fragment shader.
// Domain-warped fractal noise gives the billowing shapes; a cheap directional
// derivative fakes sun-lit edges. No dependencies.

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2  uRes;
uniform float uTime;
uniform vec2  uMouse;
uniform vec3  uSkyTop;
uniform vec3  uSkyBottom;
uniform vec3  uCloud;
uniform vec3  uShadow;
uniform vec3  uTint1;
uniform vec3  uTint2;
uniform float uIntensity;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

const mat2 ROT = mat2(0.8, -0.6, 0.6, 0.8);

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 6; i++) {
    v += a * noise(p);
    p = ROT * p * 2.02 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

float clouds(vec2 p, float t) {
  vec2 q = vec2(fbm(p + vec2(0.0, t * 0.6)), fbm(p + vec2(5.2, 1.3) - t * 0.4));
  vec2 r = vec2(fbm(p + 2.6 * q + vec2(1.7, 9.2) + t * 0.5),
                fbm(p + 2.6 * q + vec2(8.3, 2.8) - t * 0.3));
  return fbm(p + 2.2 * r + vec2(t, 0.0));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

  // Gentle parallax toward the cursor
  p += (uMouse - 0.5) * 0.08;
  p *= 0.95;
  p.x += uTime * 0.012;

  float t = uTime * 0.035;
  float d = clouds(p, t);

  // Fake lighting: sample slightly toward the light; brighter where density falls off
  vec2 lightDir = normalize(vec2(-0.6, 0.8));
  float d2 = clouds(p + lightDir * 0.045, t);
  float lit = clamp((d - d2) * 6.0 + 0.5, 0.0, 1.0);

  float density = smoothstep(0.4, 0.95, d) * uIntensity;
  // Keep the left side (where the headline sits) calmer for legibility
  density *= mix(0.4, 1.0, smoothstep(0.05, 0.75, uv.x));

  vec3 sky = mix(uSkyBottom, uSkyTop, uv.y);
  vec3 body = mix(uShadow, uCloud, lit);
  // Colour the cloud body with the brand accents
  body = mix(body, uTint1, 0.35 * smoothstep(0.3, 0.9, uv.x + 0.2 * sin(t * 3.0)));
  body = mix(body, uTint2, 0.22 * smoothstep(0.55, 1.0, 1.0 - uv.y + 0.3 * uv.x));

  vec3 col = mix(sky, body, density);

  // Silver lining on lit edges
  col += uCloud * pow(lit, 6.0) * density * 0.25;

  // Soft glow following the cursor
  float m = 1.0 - smoothstep(0.0, 0.55, distance(uv * vec2(uRes.x / uRes.y, 1.0),
                                                   uMouse * vec2(uRes.x / uRes.y, 1.0)));
  col += uTint1 * m * m * 0.08;

  // Subtle dithering to avoid banding
  col += (hash(gl_FragCoord.xy + uTime) - 0.5) / 255.0;

  gl_FragColor = vec4(col, 1.0);
}
`;

const PALETTES = {
  dark: {
    uSkyTop: [0.035, 0.035, 0.07],
    uSkyBottom: [0.035, 0.035, 0.043],
    uCloud: [0.62, 0.62, 0.86],
    uShadow: [0.07, 0.07, 0.13],
    uTint1: [0.45, 0.45, 0.95],
    uTint2: [0.2, 0.75, 0.62],
    uIntensity: 0.75,
  },
  light: {
    uSkyTop: [0.86, 0.87, 0.99],
    uSkyBottom: [0.98, 0.98, 0.976],
    uCloud: [1.0, 1.0, 1.0],
    uShadow: [0.78, 0.79, 0.92],
    uTint1: [0.86, 0.86, 1.0],
    uTint2: [0.82, 0.95, 0.92],
    uIntensity: 0.95,
  },
};

const compile = (gl, type, src) => {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.warn(gl.getShaderInfoLog(s));
    gl.deleteShader(s);
    return null;
  }
  return s;
};

const CloudShader = ({ isDarkMode, className = '' }) => {
  const canvasRef = useRef(null);
  const paletteRef = useRef(PALETTES.dark);
  const redrawRef = useRef(null);

  useEffect(() => {
    paletteRef.current = isDarkMode ? PALETTES.dark : PALETTES.light;
    redrawRef.current?.();
  }, [isDarkMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    const fail = () => {
      canvas.style.display = 'none';
      return undefined;
    };
    if (!gl || gl.isContextLost()) return fail();

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return fail();
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return fail();
    gl.useProgram(prog);
    canvas.style.display = '';

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const loc = (n) => gl.getUniformLocation(prog, n);
    const uRes = loc('uRes');
    const uTime = loc('uTime');
    const uMouse = loc('uMouse');
    const paletteLocs = Object.keys(PALETTES.dark).reduce((acc, k) => ({ ...acc, [k]: loc(k) }), {});

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Clouds are soft, so render below native resolution and let CSS scale up.
    const scale = Math.min(window.devicePixelRatio || 1, 1.5) * 0.5;

    const mouse = [0.5, 0.6];
    const target = [0.5, 0.6];
    let raf = 0;
    let visible = true;
    const start = performance.now() - 20000; // start mid-animation so it never looks "empty"

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      canvas.width = Math.max(1, Math.round(w * scale));
      canvas.height = Math.max(1, Math.round(h * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const draw = (now) => {
      mouse[0] += (target[0] - mouse[0]) * 0.04;
      mouse[1] += (target[1] - mouse[1]) * 0.04;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.uniform2f(uMouse, mouse[0], mouse[1]);
      const pal = paletteRef.current;
      Object.entries(paletteLocs).forEach(([k, l]) => {
        const v = pal[k];
        if (Array.isArray(v)) gl.uniform3fv(l, v);
        else gl.uniform1f(l, v);
      });
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now) => {
      draw(now);
      if (visible && !reduceMotion) raf = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    };

    redrawRef.current = () => draw(performance.now());

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      target[0] = (e.clientX - r.left) / r.width;
      target[1] = 1 - (e.clientY - r.top) / r.height;
    };

    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    ro.observe(canvas);

    // Pause when scrolled out of view or the tab is hidden
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden;
      if (visible) startLoop();
    });
    io.observe(canvas);
    const onVis = () => {
      visible = !document.hidden;
      if (visible) startLoop();
    };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('pointermove', onMove, { passive: true });

    resize();
    startLoop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', onMove);
      redrawRef.current = null;
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buf);
    };
  }, []);

  return <canvas ref={canvasRef} className={`cloud-shader ${className}`} aria-hidden="true" />;
};

export default CloudShader;
