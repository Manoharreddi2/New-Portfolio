import React, { useRef, useMemo, useState, useCallback, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Html, useTexture } from '@react-three/drei';
import * as THREE from 'three';

// 3D Globe by Aceternity UI (ui.aceternity.com/components/3d-globe), converted
// to JSX with plain CSS. Changes from the original:
// - textures are self-hosted, with a night-lights Earth for dark mode;
// - markers show a label pill instead of an avatar image;
// - `focus`: when `active` turns true the globe spins in and stops with the
//   focus point facing the viewer, then reveals that marker's label.

const TEXTURES = {
  day: '/globe/earth-day.webp',
  night: '/globe/earth-night.webp',
  bump: '/globe/earth-bump.webp',
};

const SPIN_DURATION = 2.8; // seconds for the first spin-in; later moves reuse it
const SPIN_TURNS = 0.85; // how much of a turn the spin-in covers

function latLngToVector3(lat, lng, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

// Y rotation that brings (lat, lng) round to face the +z axis (the camera side).
function facingRotationY(lat, lng) {
  const v = latLngToVector3(lat, lng, 1);
  return Math.atan2(-v.x, v.z);
}

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

function Marker({ marker, radius, showLabel }) {
  const [isVisible, setIsVisible] = useState(true);
  const headRef = useRef(null);
  const { camera } = useThree();

  const surfacePosition = useMemo(() => latLngToVector3(marker.lat, marker.lng, radius * 1.001), [marker, radius]);
  const topPosition = useMemo(() => latLngToVector3(marker.lat, marker.lng, radius * 1.18), [marker, radius]);
  const lineHeight = topPosition.distanceTo(surfacePosition);

  const { lineCenter, lineQuaternion } = useMemo(() => {
    const center = surfacePosition.clone().lerp(topPosition, 0.5);
    const direction = topPosition.clone().sub(surfacePosition).normalize();
    const quaternion = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction);
    return { lineCenter: center, lineQuaternion: quaternion };
  }, [surfacePosition, topPosition]);

  // Hide the marker while it is on the far side of the globe.
  const worldPos = useMemo(() => new THREE.Vector3(), []);
  useFrame(() => {
    if (!headRef.current) return;
    headRef.current.getWorldPosition(worldPos);
    const facing = worldPos.normalize().dot(camera.position.clone().normalize()) > 0.1;
    if (facing !== isVisible) setIsVisible(facing);
  });

  return (
    <group visible={isVisible}>
      <mesh position={lineCenter} quaternion={lineQuaternion}>
        <cylinderGeometry args={[0.004, 0.004, lineHeight, 8]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.85} />
      </mesh>
      <mesh position={surfacePosition} quaternion={lineQuaternion}>
        <coneGeometry args={[0.018, 0.045, 8]} />
        <meshBasicMaterial color="#ef4444" />
      </mesh>
      <group ref={headRef} position={topPosition}>
        <Html center zIndexRange={[20, 0]} style={{ pointerEvents: 'none' }}>
          <div className={`globe-pin ${isVisible ? '' : 'is-hidden'} ${showLabel ? 'has-label' : ''}`}>
            <span className="globe-pin-dot" />
            <span className="globe-pin-label">{marker.label}</span>
          </div>
        </Html>
      </group>
    </group>
  );
}

function RotatingGlobe({ config, markers, focus, active, arrived, isDarkMode, onArrive }) {
  const groupRef = useRef(null);
  const [dayTexture, nightTexture, bumpTexture] = useTexture([TEXTURES.day, TEXTURES.night, TEXTURES.bump]);

  useMemo(() => {
    [dayTexture, nightTexture].forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
    });
  }, [dayTexture, nightTexture]);

  const geometry = useMemo(() => new THREE.SphereGeometry(config.radius, 64, 64), [config.radius]);

  // Tween state lives in refs so the animation never re-renders React.
  // Y rotation brings the focus longitude to the front, X tilts its latitude level.
  const tween = useRef(null);
  const focusKey = focus ? `${focus.lat},${focus.lng}` : '';

  useEffect(() => {
    if (!focus) return;
    const g = groupRef.current;
    const toY = facingRotationY(focus.lat, focus.lng);
    const toX = (focus.lat * Math.PI) / 180;
    if (!g || tween.current === null) {
      // First focus: start most of a turn away so the globe spins in.
      tween.current = { start: null, fromY: toY - SPIN_TURNS * Math.PI * 2, fromX: 0, toY, toX, done: false };
      if (g) g.rotation.set(0, tween.current.fromY, 0);
      return;
    }
    // Later focus changes: turn the short way round from where the globe is now.
    let dy = toY - g.rotation.y;
    dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    tween.current = { start: null, fromY: g.rotation.y, fromX: g.rotation.x, toY: g.rotation.y + dy, toX, done: false };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- re-run only when the point itself changes
  }, [focusKey]);

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;
    const tw = tween.current;
    if (!tw) {
      g.rotation.y += delta * config.autoRotateSpeed * 0.1;
      return;
    }
    if (tw.done || !active) return;
    if (tw.start === null) tw.start = state.clock.elapsedTime;
    const t = Math.min(1, (state.clock.elapsedTime - tw.start) / SPIN_DURATION);
    const k = easeOutCubic(t);
    g.rotation.y = tw.fromY + (tw.toY - tw.fromY) * k;
    g.rotation.x = tw.fromX + (tw.toX - tw.fromX) * k;
    if (t >= 1) {
      tw.done = true;
      onArrive?.();
    }
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          map={isDarkMode ? nightTexture : dayTexture}
          bumpMap={bumpTexture}
          bumpScale={config.bumpScale * 0.05}
          roughness={0.7}
          metalness={0}
          emissive={isDarkMode ? '#ffffff' : '#000000'}
          emissiveMap={isDarkMode ? nightTexture : null}
          emissiveIntensity={isDarkMode ? 0.9 : 0}
        />
      </mesh>
      {markers.map((marker) => (
        <Marker
          key={`${marker.lat}-${marker.lng}`}
          marker={marker}
          radius={config.radius}
          showLabel={!focus || arrived}
        />
      ))}
    </group>
  );
}

function Atmosphere({ radius, color, intensity, blur }) {
  const fresnelPower = Math.max(0.5, 5 - blur);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          atmosphereColor: { value: new THREE.Color(color) },
          intensity: { value: intensity },
          fresnelPower: { value: fresnelPower },
        },
        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vPosition;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 atmosphereColor;
          uniform float intensity;
          uniform float fresnelPower;
          varying vec3 vNormal;
          varying vec3 vPosition;
          void main() {
            float fresnel = pow(1.0 - abs(dot(vNormal, normalize(-vPosition))), fresnelPower);
            gl_FragColor = vec4(atmosphereColor, fresnel * intensity);
          }
        `,
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
      }),
    [color, intensity, fresnelPower]
  );

  return (
    <mesh scale={[1.12, 1.12, 1.12]}>
      <sphereGeometry args={[radius, 64, 32]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

function Scene({ markers, config, focus, active, arrived, isDarkMode, onArrive, isTouch }) {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(0, 0, config.radius * 3.5);
    camera.lookAt(0, 0, 0);
  }, [camera, config.radius]);

  return (
    <>
      <ambientLight intensity={isDarkMode ? 0.25 : config.ambientIntensity} />
      <directionalLight
        position={[config.radius * 5, config.radius * 2, config.radius * 5]}
        intensity={isDarkMode ? 0.5 : config.pointLightIntensity}
      />
      <directionalLight
        position={[-config.radius * 3, config.radius, -config.radius * 2]}
        intensity={config.pointLightIntensity * 0.3}
        color="#88ccff"
      />
      <RotatingGlobe
        config={config}
        markers={markers}
        focus={focus}
        active={active}
        arrived={arrived}
        isDarkMode={isDarkMode}
        onArrive={onArrive}
      />
      {config.showAtmosphere && (
        <Atmosphere
          radius={config.radius}
          color={config.atmosphereColor}
          intensity={config.atmosphereIntensity}
          blur={config.atmosphereBlur}
        />
      )}
      <OrbitControls
        makeDefault
        enablePan={false}
        enableZoom={false}
        enableRotate
        // On touch screens only allow sideways spinning, so up/down swipes
        // can still scroll the page (the canvas uses touch-action: pan-y).
        minPolarAngle={isTouch ? Math.PI / 2 : 0}
        maxPolarAngle={isTouch ? Math.PI / 2 : Math.PI}
        rotateSpeed={0.4}
        enableDamping
        dampingFactor={0.1}
      />
    </>
  );
}

const defaultConfig = {
  radius: 2,
  showAtmosphere: false,
  atmosphereColor: '#4da6ff',
  atmosphereIntensity: 0.6,
  atmosphereBlur: 2,
  bumpScale: 5,
  autoRotateSpeed: 0.3,
  ambientIntensity: 0.6,
  pointLightIntensity: 1.5,
};

export function Globe3D({ markers = [], focus, active = true, isDarkMode = false, config, className = '', onArrive }) {
  const merged = useMemo(() => ({ ...defaultConfig, ...config }), [config]);
  const [isTouch] = useState(() => window.matchMedia('(pointer: coarse)').matches);
  const [arrived, setArrived] = useState(false);
  const focusKey = focus ? `${focus.lat},${focus.lng}` : '';
  const [shownKey, setShownKey] = useState(focusKey);
  if (shownKey !== focusKey) {
    setShownKey(focusKey);
    setArrived(false);
  }
  const handleArrive = useCallback(() => {
    setArrived(true);
    onArrive?.();
  }, [onArrive]);

  return (
    <div className={`globe-3d ${className}`.trim()}>
      <Canvas
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
        camera={{ fov: 45, near: 0.1, far: 1000, position: [0, 0, merged.radius * 3.5] }}
        style={{ background: 'transparent' }}
        className={isTouch ? 'globe-touch' : undefined}
      >
        <Suspense fallback={null}>
          <Scene
            markers={markers}
            config={merged}
            focus={focus}
            active={active}
            arrived={arrived}
            isDarkMode={isDarkMode}
            onArrive={handleArrive}
            isTouch={isTouch}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default Globe3D;
