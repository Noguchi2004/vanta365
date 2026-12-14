'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface HeroScene3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

interface DistortMaterialLike {
  distort: number;
  speed: number;
}

function ObsidianSculpture({ scrollProgressRef }: HeroScene3DProps) {
  const rootGroupRef = useRef<THREE.Group>(null);
  const knotMeshRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const distortMatRef = useRef<DistortMaterialLike | null>(null);
  const ringPrimaryRef = useRef<THREE.Mesh>(null);
  const ringSecondaryRef = useRef<THREE.Mesh>(null);
  const ringTelemetryRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const voltLightRef = useRef<THREE.PointLight>(null);
  const signalLightRef = useRef<THREE.PointLight>(null);

  const smoothMouse = useRef({ x: 0, y: 0 });
  const smoothScroll = useRef(0);

  const particleGeometry = useMemo(() => {
    const count = 420;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const colorWhite = new THREE.Color('#F5F5F7');
    const colorVolt = new THREE.Color('#CCFF00');
    const colorSignal = new THREE.Color('#FF3B00');

    // Deterministic spiral-shell distribution
    for (let i = 0; i < count; i++) {
      const seed1 = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
      const r1 = seed1 - Math.floor(seed1);
      const seed2 = Math.sin(i * 93.9898 + 67.345) * 24634.6345;
      const r2 = seed2 - Math.floor(seed2);
      const seed3 = Math.sin(i * 45.164 + 12.831) * 19532.3421;
      const r3 = seed3 - Math.floor(seed3);

      const radius = 2.4 + r1 * 4.8;
      const theta = r2 * Math.PI * 2;
      const phi = Math.acos(2 * r3 - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi) * 0.72;
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) - 0.6;

      const c = i % 11 === 0 ? colorVolt : i % 19 === 0 ? colorSignal : colorWhite;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geometry;
  }, []);

  useEffect(() => {
    return () => {
      particleGeometry.dispose();
    };
  }, [particleGeometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const elapsed = state.clock.getElapsedTime();

    // Smoothly interpolate pointer and scroll progress without triggering React renders
    smoothMouse.current.x = THREE.MathUtils.lerp(smoothMouse.current.x, state.pointer.x, dt * 4.5);
    smoothMouse.current.y = THREE.MathUtils.lerp(smoothMouse.current.y, state.pointer.y, dt * 4.5);
    smoothScroll.current = THREE.MathUtils.lerp(
      smoothScroll.current,
      scrollProgressRef.current,
      dt * 6
    );

    const mx = smoothMouse.current.x;
    const my = smoothMouse.current.y;
    const sp = smoothScroll.current;

    // Camera parallax tied to pointer and vertical scroll
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, mx * 0.55, dt * 3);
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      my * 0.35 - sp * 1.15,
      dt * 3
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      5.5 - sp * 1.45,
      dt * 3
    );
    state.camera.lookAt(0, -sp * 0.25, 0);

    // Master sculpture group transform
    if (rootGroupRef.current) {
      rootGroupRef.current.rotation.y = elapsed * 0.14 + mx * 0.55 + sp * Math.PI * 1.15;
      rootGroupRef.current.rotation.x = my * -0.35 + sp * 0.65;
      rootGroupRef.current.position.y = Math.sin(elapsed * 0.75) * 0.08 + sp * 0.38;
      const targetScale = 1 + sp * 0.28;
      rootGroupRef.current.scale.setScalar(targetScale);
    }

    // Center liquid-chrome TorusKnot rotation + live morph distortion
    if (knotMeshRef.current) {
      knotMeshRef.current.rotation.z = elapsed * 0.18 + sp * 1.4;
      knotMeshRef.current.rotation.x = Math.sin(elapsed * 0.35) * 0.25;
    }

    if (distortMatRef.current) {
      const mouseEnergy = Math.min(1, Math.hypot(mx, my));
      distortMatRef.current.distort = 0.24 + mouseEnergy * 0.14 + sp * 0.26;
      distortMatRef.current.speed = 1.6 + mouseEnergy * 1.2 + sp * 1.8;
    }

    // Counter-rotating inner wireframe icosahedron core
    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y = -elapsed * 0.32 - sp * 2.1;
      innerCoreRef.current.rotation.z = elapsed * 0.21;
      const coreScale = 0.68 + Math.sin(elapsed * 1.4) * 0.03 + sp * 0.18;
      innerCoreRef.current.scale.setScalar(coreScale);
    }

    // Precision orbital wireframe rings
    if (ringPrimaryRef.current) {
      ringPrimaryRef.current.rotation.z = elapsed * 0.22 + sp * 1.6;
      ringPrimaryRef.current.rotation.x = 1.18 + my * 0.2 + sp * 0.45;
      ringPrimaryRef.current.scale.setScalar(1 + sp * 0.24);
    }

    if (ringSecondaryRef.current) {
      ringSecondaryRef.current.rotation.z = -elapsed * 0.17 - sp * 1.25;
      ringSecondaryRef.current.rotation.y = 0.72 + mx * 0.32;
      ringSecondaryRef.current.scale.setScalar(1 + sp * 0.32);
    }

    if (ringTelemetryRef.current) {
      ringTelemetryRef.current.rotation.x = 0.55 + elapsed * 0.09;
      ringTelemetryRef.current.rotation.y = -elapsed * 0.15 + sp * 1.8;
      ringTelemetryRef.current.scale.setScalar(1 + sp * 0.4);
    }

    // Ambient particle field drift
    if (particlesRef.current) {
      particlesRef.current.rotation.y = elapsed * 0.028 - mx * 0.14;
      particlesRef.current.rotation.x = my * 0.08 + sp * 0.35;
    }

    // Dynamic accent rim lights
    if (voltLightRef.current) {
      voltLightRef.current.position.x = Math.cos(elapsed * 0.55) * 4.2 + mx * 1.5;
      voltLightRef.current.position.y = Math.sin(elapsed * 0.45) * 2.6 + 1.4;
    }

    if (signalLightRef.current) {
      signalLightRef.current.position.x = Math.sin(elapsed * 0.4) * -4.0 - mx * 1.2;
      signalLightRef.current.position.y = Math.cos(elapsed * 0.5) * -2.4 - 1.2;
    }
  });

  return (
    <>
      <color attach="background" args={['#050507']} />
      <fog attach="fog" args={['#050507', 6.5, 15.5]} />

      {/* 100% Procedural Studio Environment (Zero External HDR Fetches) */}
      <Environment resolution={256} frames={1}>
        {/* Razor overhead cool-white reflection bar */}
        <Lightformer
          form="rect"
          intensity={3.6}
          color="#F5F5F7"
          scale={[10, 1.4, 1]}
          position={[0, 5.5, 1.5]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        {/* Surgical Hyper Volt rim panel */}
        <Lightformer
          form="rect"
          intensity={5.8}
          color="#CCFF00"
          scale={[5.5, 1.2, 1]}
          position={[5.2, 1.8, -1.8]}
          rotation={[0, -Math.PI / 2.4, 0.25]}
        />
        {/* Secondary Signal Orange cinematic heat kicker */}
        <Lightformer
          form="rect"
          intensity={4.2}
          color="#FF3B00"
          scale={[4.8, 1.0, 1]}
          position={[-5.4, -2.0, -1.2]}
          rotation={[0, Math.PI / 2.2, -0.3]}
        />
        {/* Crisp metallic rim fill */}
        <Lightformer
          form="ring"
          intensity={1.9}
          color="#D8D8E0"
          scale={5.5}
          position={[0, -4.5, 2.5]}
          rotation={[-Math.PI / 2.3, 0, 0]}
        />
        {/* Subtle front key strip */}
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#FFFFFF"
          scale={[3, 6, 1]}
          position={[-3.5, 1.2, 4.5]}
          rotation={[0, 0.5, 0]}
        />
      </Environment>

      {/* Sculpted Rim Point Lights */}
      <ambientLight intensity={0.22} color="#D4D4DC" />
      <pointLight
        ref={voltLightRef}
        position={[3.8, 2.2, 2.4]}
        intensity={18}
        distance={14}
        decay={2}
        color="#CCFF00"
      />
      <pointLight
        ref={signalLightRef}
        position={[-3.8, -2.0, 1.8]}
        intensity={13}
        distance={13}
        decay={2}
        color="#FF3B00"
      />

      {/* Main Kinetic Sculpture */}
      <group ref={rootGroupRef}>
        {/* Dark Liquid-Chrome TorusKnot Centerpiece */}
        <mesh ref={knotMeshRef} castShadow receiveShadow>
          <torusKnotGeometry args={[1.08, 0.31, 210, 38, 2, 3]} />
          <MeshDistortMaterial
            ref={(mat) => {
              distortMatRef.current = mat as unknown as DistortMaterialLike | null;
            }}
            color="#0A0A0E"
            metalness={0.98}
            roughness={0.09}
            envMapIntensity={2.5}
            distort={0.26}
            speed={1.7}
            clearcoat={1}
            clearcoatRoughness={0.06}
          />
        </mesh>

        {/* Inner Faceted Icosahedron Wireframe Core */}
        <mesh ref={innerCoreRef}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshBasicMaterial
            color="#CCFF00"
            wireframe
            transparent
            opacity={0.22}
          />
        </mesh>

        {/* Orbital Ring 01 — Hyper Volt Hairline */}
        <mesh ref={ringPrimaryRef} rotation={[1.18, 0.24, 0]}>
          <torusGeometry args={[2.08, 0.009, 12, 160]} />
          <meshBasicMaterial color="#CCFF00" transparent opacity={0.68} />
        </mesh>

        {/* Orbital Ring 02 — Structural Dark Chrome Wireframe */}
        <mesh ref={ringSecondaryRef} rotation={[0.42, 0.72, 0.4]}>
          <torusGeometry args={[2.46, 0.012, 8, 128]} />
          <meshStandardMaterial
            color="#8A8A93"
            metalness={0.9}
            roughness={0.2}
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>

        {/* Orbital Ring 03 — Signal Orange Heat Telemetry Ring */}
        <mesh ref={ringTelemetryRef} rotation={[0.55, -0.6, 0.9]}>
          <torusGeometry args={[2.86, 0.007, 10, 140]} />
          <meshBasicMaterial color="#FF3B00" transparent opacity={0.42} />
        </mesh>
      </group>

      {/* Floating Ambient Particle Matrix */}
      <points ref={particlesRef} geometry={particleGeometry}>
        <pointsMaterial
          size={0.028}
          vertexColors
          transparent
          opacity={0.78}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  );
}

export default function HeroScene3D({ scrollProgressRef }: HeroScene3DProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.5], fov: 42, near: 0.1, far: 40 }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      className="h-full w-full"
    >
      <ObsidianSculpture scrollProgressRef={scrollProgressRef} />
    </Canvas>
  );
}
