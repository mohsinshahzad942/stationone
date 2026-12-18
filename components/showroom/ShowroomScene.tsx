"use client";
/** Drag-to-spin 3D car with service hotspots. Reuses the hero's model, studio and floor. */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Html, OrbitControls } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, type ComponentRef } from "react";
import * as THREE from "three";
import { Car, Floor, Pauser, Studio, type Finish } from "../hero/HeroScene";
import { zones, type Zone } from "./zones";

type OrbitControlsImpl = ComponentRef<typeof OrbitControls>;

type Props = {
  /** Touch devices: no drag-rotate, so the page still scrolls over the canvas. */
  touch: boolean;
  lite: boolean;
  active: boolean;
  selected: string | null;
  onSelect: (id: string) => void;
  onReady: () => void;
  finish: Finish;
};

function Hotspot({ zone, selected, onSelect }: { zone: Zone; selected: boolean; onSelect: (id: string) => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const pos = useMemo(() => new THREE.Vector3(...zone.pos), [zone]);
  const normal = useMemo(() => new THREE.Vector3(...zone.normal).normalize(), [zone]);
  const dir = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera }) => {
    // Fade out hotspots on the far side of the car.
    const facing = dir.copy(camera.position).sub(pos).normalize().dot(normal);
    const el = ref.current;
    if (!el) return;
    const visible = facing > -0.05;
    el.style.opacity = visible ? String(Math.min(1, 0.35 + facing)) : "0";
    el.style.pointerEvents = visible ? "auto" : "none";
    el.tabIndex = -1; // the list beside the canvas is the keyboard route
  });
  return (
    <Html position={zone.pos} center zIndexRange={[20, 0]}>
      <button
        ref={ref}
        type="button"
        onClick={() => onSelect(zone.id)}
        aria-hidden
        className={`group relative grid h-9 w-9 place-items-center rounded-full border transition-[opacity,transform] duration-300 ${
          selected ? "scale-110 border-champagne bg-champagne text-ink" : "border-bone/60 bg-ink/50 text-bone backdrop-blur hover:border-champagne"
        }`}
      >
        <span aria-hidden className={`absolute inset-0 rounded-full border border-champagne/70 ${selected ? "" : "animate-ping"}`} />
        <span className="text-lg leading-none">+</span>
        <span className="pointer-events-none absolute left-11 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-ink/80 px-3 py-1 text-[0.7rem] uppercase tracking-[0.18em] text-bone opacity-0 transition-opacity group-hover:opacity-100">
          {zone.label}
        </span>
      </button>
    </Html>
  );
}

/** Flies the camera to the selected zone; free orbit otherwise. */
function Director({ selected, controls }: { selected: string | null; controls: React.RefObject<OrbitControlsImpl | null> }) {
  const { camera, size } = useThree();
  const goal = useRef<THREE.Vector3 | null>(null);
  useEffect(() => {
    const z = zones.find((x) => x.id === selected);
    if (!z) return;
    const pull = size.width / size.height < 1 ? 1.45 : 1;
    goal.current = new THREE.Vector3(...z.view).multiplyScalar(pull);
  }, [selected, size]);
  useFrame((_, dt) => {
    if (!goal.current) return;
    camera.position.lerp(goal.current, Math.min(1, dt * 2.6));
    controls.current?.update();
    if (camera.position.distanceTo(goal.current) < 0.05) goal.current = null;
  });
  return null;
}

/** OrbitControls blocks page scrolling on touch screens; give vertical panning back to the page. */
function TouchScroll({ touch }: { touch: boolean }) {
  const { gl } = useThree();
  useEffect(() => {
    if (touch) gl.domElement.style.touchAction = "pan-y";
  });
  return null;
}

export default function ShowroomScene({ touch, lite, active, selected, onSelect, onReady, finish }: Props) {
  const still = useRef(0.39); // keeps the car straight: the hero's scroll spin is off here anyway
  const controls = useRef<OrbitControlsImpl | null>(null);
  return (
    <Canvas
      dpr={lite ? [1, 1.5] : [1, 2]}
      gl={{ antialias: !lite, powerPreference: "high-performance", alpha: false }}
      camera={{ position: [6.4, 2.2, 5.2], fov: 30, near: 0.1, far: 80 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.2;
        gl.setClearColor("#04060a");
      }}
    >
      <Pauser active={active} />
      <fog attach="fog" args={["#04060a", 10, 28]} />
      <Suspense fallback={null}>
        <Studio lite={lite} />
        <Car finish={finish} onReady={onReady} progress={still} clone spin={false} />
        <ContactShadows position={[0, 0.001, 0]} opacity={0.85} scale={12} blur={2.6} far={3} resolution={lite ? 256 : 512} frames={1} color="#000000" />
        <Floor />
        {zones.map((z) => (
          <Hotspot key={z.id} zone={z} selected={selected === z.id} onSelect={onSelect} />
        ))}
      </Suspense>
      <OrbitControls
        ref={controls}
        makeDefault
        enableRotate={!touch}
        target={[0, 0.55, 0]}
        enablePan={false}
        enableZoom={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.6}
        minPolarAngle={Math.PI * 0.18}
        maxPolarAngle={Math.PI * 0.49}
        autoRotate={!selected}
        autoRotateSpeed={0.55}
      />
      <Director selected={selected} controls={controls} />
      <TouchScroll touch={touch} />
    </Canvas>
  );
}
