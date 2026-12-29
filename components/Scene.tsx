"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, MeshDistortMaterial } from "@react-three/drei";
import { Bloom, ChromaticAberration, EffectComposer } from "@react-three/postprocessing";
import { AnimatePresence, motion } from "motion/react";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { me } from "@/lib/data";

const lerp = THREE.MathUtils.lerp;

function Blob() {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((s, dt) => {
    const t = window.scrollY / window.innerHeight;
    const m = ref.current;
    const w = s.viewport.width, side = Math.floor(t + 0.5) % 2 ? -w * 0.28 : w * 0.28;
    m.rotation.y += dt * 0.15;
    m.position.x = lerp(m.position.x, s.pointer.x * 0.5 + side, 0.04);
    m.position.y = lerp(m.position.y, s.pointer.y * 0.35, 0.05);
    m.scale.setScalar(lerp(m.scale.x, t < 0.5 ? 0 : 0.9, 0.08)); // hidden in the hero
    m.visible = m.scale.x > 0.02;
  });
  return (
    <Float speed={1.5} floatIntensity={1.2}>
      <mesh ref={ref} scale={0} visible={false}>
        <icosahedronGeometry args={[1, 64]} />
        <MeshDistortMaterial color="#7B8CFF" distort={0.45} speed={2} roughness={0.12} metalness={0.9} />
      </mesh>
    </Float>
  );
}

function Dust() {
  const ref = useRef<THREE.Points>(null!);
  const pos = useMemo(() => Float32Array.from({ length: 1800 }, () => (Math.random() - 0.5) * 14), []);
  useFrame((_, dt) => { ref.current.rotation.y += dt * 0.02; ref.current.rotation.x = window.scrollY * 0.0004; });
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[pos, 3]} /></bufferGeometry>
      <pointsMaterial size={0.03} color="#FFB48A" sizeAttenuation transparent opacity={0.8} />
    </points>
  );
}

function Effects() {
  const off = useMemo(() => new THREE.Vector2(0.0008, 0.0008), []);
  const last = useRef(0);
  useFrame(() => {
    const v = Math.abs(window.scrollY - last.current);
    last.current = window.scrollY;
    off.x = off.y = lerp(off.x, 0.0008 + Math.min(v * 0.00006, 0.008), 0.15);
  });
  return (
    <EffectComposer multisampling={0}>
      <Bloom intensity={0.7} luminanceThreshold={0.55} mipmapBlur />
      <ChromaticAberration offset={off} radialModulation={false} modulationOffset={0} />
    </EffectComposer>
  );
}

function Loader({ ready, onDone }: { ready: boolean; onDone: () => void }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setN((v) => (v < (ready ? 100 : 90) ? v + 1 : v)), 18);
    return () => clearInterval(id);
  }, [ready]);
  useEffect(() => { if (n >= 100) { const t = setTimeout(onDone, 350); return () => clearTimeout(t); } }, [n, onDone]);
  return (
    <motion.div className="loader" exit={{ y: "-100%" }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}>
      <p>{n}</p><span>{me.name}</span>
    </motion.div>
  );
}

export default function Scene({ onReady, dim }: { onReady: () => void; dim: boolean }) {
  const [created, setCreated] = useState(false);
  const [done, setDone] = useState(false);
  return (
    <>
      <AnimatePresence>{!done && <Loader key="l" ready={created} onDone={() => { setDone(true); onReady(); }} />}</AnimatePresence>
      <div className="canvas" aria-hidden style={{ opacity: dim ? 0.3 : 1, transition: "opacity 1s" }}>
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]} eventSource={document.body} onCreated={() => setCreated(true)}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.3} />
            <Environment resolution={256}>
              <Lightformer form="rect" intensity={4} position={[0, 3, -3]} scale={[10, 2, 1]} color="#FFB48A" />
              <Lightformer form="rect" intensity={3} position={[-4, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 6, 1]} color="#7B8CFF" />
              <Lightformer form="rect" intensity={2} position={[4, -2, 2]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} color="#ffffff" />
            </Environment>
          
            <Dust />
            <Effects />
          </Suspense>
        </Canvas>
      </div>
    </>
  );
}
