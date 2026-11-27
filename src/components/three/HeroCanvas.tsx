"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;
  varying vec2 vUv;

  float wave(vec2 p, float t) {
    return sin(p.x * 3.2 + t * 0.7) * cos(p.y * 2.6 - t * 0.5)
         + 0.5 * sin(p.x * 6.0 - p.y * 4.5 + t * 0.9);
  }

  void main() {
    vec2 uv = vUv;
    vec2 mouse = uMouse * 0.5 + 0.5;
    float dist = distance(uv, mouse);
    float ripple = exp(-dist * 4.5) * 0.28;

    float n = wave(uv + vec2(uScroll * 0.35, -uScroll * 0.2), uTime) + ripple;
    float mask = smoothstep(-0.35, 0.95, n * 0.5 + (uv.x * 0.35 - uv.y * 0.25));

    vec3 paperWhite = vec3(0.98, 0.98, 0.985);
    vec3 iceBlue    = vec3(0.90, 0.94, 1.0);
    vec3 kleinBlue  = vec3(0.0, 0.184, 0.655);

    vec3 col = mix(paperWhite, iceBlue, smoothstep(0.0, 0.6, mask));
    col = mix(col, kleinBlue, smoothstep(0.62, 1.05, mask) * 0.34);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function LiquidBlueScene({
  scrollProgress,
}: {
  scrollProgress: React.MutableRefObject<number>;
}) {
  const { viewport } = useThree();
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const sculptureRef = useRef<THREE.Group>(null);
  const orbRef = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
    }),
    []
  );

  useFrame((state, delta) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value += delta;
      matRef.current.uniforms.uMouse.value.lerp(state.pointer, delta * 3.5);
      matRef.current.uniforms.uScroll.value = THREE.MathUtils.lerp(
        matRef.current.uniforms.uScroll.value,
        scrollProgress.current,
        delta * 4
      );
    }

    if (sculptureRef.current) {
      sculptureRef.current.rotation.y = THREE.MathUtils.lerp(
        sculptureRef.current.rotation.y,
        state.pointer.x * 0.22 + scrollProgress.current * 0.3,
        delta * 3
      );
      sculptureRef.current.rotation.x = THREE.MathUtils.lerp(
        sculptureRef.current.rotation.x,
        -state.pointer.y * 0.15,
        delta * 3
      );
    }

    if (orbRef.current) {
      orbRef.current.rotation.x += delta * 0.25;
      orbRef.current.rotation.y += delta * 0.35;
    }
  });

  return (
    <>
      <mesh position={[0, 0, -2]}>
        <planeGeometry args={[viewport.width * 2.2, viewport.height * 2.2]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          depthWrite={false}
        />
      </mesh>

      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 6, 5]} intensity={1.5} color="#ffffff" />
      <directionalLight position={[-4, -3, 3]} intensity={1.1} color="#002FA7" />

      <group ref={sculptureRef} position={[0, 0.05, 0]}>
        <Float speed={1.5} rotationIntensity={0.12} floatIntensity={0.3}>
          <Text
            fontSize={1.35}
            letterSpacing={0.08}
            anchorX="center"
            anchorY="middle"
          >
            VECTRAIT
            <meshPhysicalMaterial
              color="#002FA7"
              roughness={0.22}
              metalness={0.15}
              clearcoat={0.8}
              clearcoatRoughness={0.15}
              transparent
              opacity={0.14}
            />
          </Text>
        </Float>

        <Float speed={2.1} rotationIntensity={0.35} floatIntensity={0.5}>
          <mesh ref={orbRef} position={[2.2, 0.85, -0.4]}>
            <icosahedronGeometry args={[0.48, 1]} />
            <meshPhysicalMaterial
              color="#002FA7"
              roughness={0.15}
              metalness={0.1}
              transmission={0.35}
              thickness={0.6}
              transparent
              opacity={0.45}
            />
          </mesh>
        </Float>

        <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.4}>
          <mesh position={[-2.35, -0.6, -0.6]}>
            <torusGeometry args={[0.42, 0.14, 24, 64]} />
            <meshPhysicalMaterial
              color="#ffffff"
              roughness={0.18}
              metalness={0.08}
              clearcoat={1}
              transparent
              opacity={0.75}
            />
          </mesh>
        </Float>
      </group>
    </>
  );
}

export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useRef(0);
  const [active, setActive] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    const onScroll = () => {
      const maxScroll = Math.max(window.innerHeight, 1);
      scrollProgress.current = Math.min(window.scrollY / maxScroll, 1.5);
    };

    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0.05 }
    );

    if (containerRef.current) observer.observe(containerRef.current);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (reducedMotion) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    >
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      >
        <LiquidBluePlaneWrapper scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}

function LiquidBluePlaneWrapper({
  scrollProgress,
}: {
  scrollProgress: React.MutableRefObject<number>;
}) {
  return <LiquidBlueScene scrollProgress={scrollProgress} />;
}
