"use client";

import { Text, Float, Instance, Instances, Sparkles } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, useState, useEffect } from "react";
import * as THREE from "three";
import { useTheme } from "next-themes";
import {
  EffectComposer,
  Bloom,
  Noise,
  Glitch,
  Scanline
} from "@react-three/postprocessing";
import { GlitchMode } from "postprocessing";

// Mutable Ref for Scroll Position (No Re-renders)
function useScrollRef() {
  const scrollRef = useRef(0);
  useEffect(() => {
    const handleScroll = () => {
      if (typeof window === "undefined") return;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current = window.scrollY / total;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return scrollRef;
}

const CHARS = [
  "0",
  "1",
  "<",
  ">",
  "{",
  "}",
  "/",
  "*",
  "¦",
  "|",
  "[",
  "]",
  "∆",
  "⚡"
];

interface Prop {
  isDark: boolean;
  scrollRef: React.MutableRefObject<number>;
}

function CodeStorm({ isDark, scrollRef }: Prop) {
  const group = useRef<THREE.Group>(null);

  const textParticles = useMemo(() => {
    return Array.from({ length: 120 }).map(() => ({
      // Increased from 60
      position: [
        (Math.random() - 0.5) * 50,
        (Math.random() - 0.5) * 50,
        (Math.random() - 0.5) * 30
      ] as [number, number, number],
      char: CHARS[Math.floor(Math.random() * CHARS.length)],
      scale: Math.random() * 0.4 + 0.25,
      accent: Math.random() > 0.85
    }));
  }, []);

  useFrame((state, delta) => {
    if (!group.current) return;
    const currentScroll = scrollRef.current;
    const targetRot = currentScroll * Math.PI;
    // eslint-disable-next-line react-hooks/immutability
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      targetRot,
      delta * 2
    );
    const targetY = currentScroll * 15;
    // eslint-disable-next-line react-hooks/immutability
    group.current.position.y = THREE.MathUtils.lerp(
      group.current.position.y,
      targetY,
      delta * 2
    );
  });

  const baseColor = isDark ? "#22d3ee" : "#0284c7"; // Sharper blue for Light Mode
  const accentColor = isDark ? "#4ade80" : "#16a34a"; // Sharper green for Light Mode

  return (
    <group ref={group}>
      {textParticles.map((p, i) => (
        <Text
          key={i}
          position={p.position}
          fontSize={p.scale}
          color={p.accent ? accentColor : baseColor}
          anchorX="center"
          anchorY="middle"
        >
          {p.char}
        </Text>
      ))}
      <DataBits isDark={isDark} />
      <Sparkles
        count={300} // Increased density
        scale={40}
        size={2}
        color={accentColor}
        opacity={isDark ? 0.5 : 0.8} // Higher opacity in Light Mode
        speed={0.3}
      />
    </group>
  );
}

function DataBits({ isDark }: { isDark: boolean }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const count = 500; // Increased from 300
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    return Array.from({ length: count }).map(() => ({
      position: [
        (Math.random() - 0.5) * 50,
        (Math.random() - 0.5) * 50,
        (Math.random() - 0.5) * 30
      ] as [number, number, number],
      scale: Math.random() * 0.5 + 0.1
    }));
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.05;
  });

  useEffect(() => {
    if (!meshRef.current) return;
    particles.forEach((p, i) => {
      dummy.position.set(p.position[0], p.position[1], p.position[2]);
      dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      const s = Math.random() > 0.9 ? 1.5 : 0.4;
      dummy.scale.set(0.04, s, 0.04);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  }, [dummy, particles]);

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial
        color={isDark ? "#22d3ee" : "#0ea5e9"}
        transparent
        opacity={isDark ? 0.3 : 0.5}
      />
    </instancedMesh>
  );
}

function GridFloor({ isDark }: { isDark: boolean }) {
  return (
    <gridHelper
      args={[
        100,
        40,
        isDark ? "#064e3b" : "#cbd5e1",
        isDark ? "#022c22" : "#e2e8f0"
      ]}
      position={[0, -10, 0]}
    />
  );
}

export function CyberSpace({ isDark }: { isDark: boolean }) {
  const scrollRef = useScrollRef();

  const bg = isDark ? "#020617" : "white";
  const fogColor = isDark ? "#020617" : "white";

  return (
    <>
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[fogColor, 5, 40]} />

      <ambientLight intensity={isDark ? 0.8 : 1} />

      <CodeStorm isDark={isDark} scrollRef={scrollRef} />
      <GridFloor isDark={isDark} />

      <EffectComposer enableNormalPass={false}>
        <Bloom
          luminanceThreshold={isDark ? 0 : 0.5} // Lower threshold in Light Mode to show more glow
          mipmapBlur
          intensity={isDark ? 1.5 : 1.2}
          radius={0.4}
        />
        <Glitch
          delay={new THREE.Vector2(4, 10)} // Less frequent to save performance
          duration={new THREE.Vector2(0.1, 0.2)}
          strength={new THREE.Vector2(0.05, 0.1)}
          mode={GlitchMode.SPORADIC}
          active
        />
        <Scanline density={1.2} opacity={0.03} />
        <Noise opacity={0.03} />
      </EffectComposer>
    </>
  );
}
