"use client";
/**
 * Cinematic WebGL hero.
 *
 * Model: "Car Concept" by Eric Chadwick / Darmstadt Graphics Group, CC BY 4.0,
 * from the Khronos glTF Sample Assets (based on a CC0 model by Unity Fan).
 * Optimised for the web (meshopt geometry, WebP textures, logos removed).
 *
 * The studio lighting reproduces the hexagonal LED ceiling of the Station One
 * Autos workshop as reflections in the paintwork.
 */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, useGLTF } from "@react-three/drei";
import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";

export type Finish = "obsidian" | "silver" | "champagne";

const FINISHES: Record<Finish, { color: string; metalness: number; roughness: number }> = {
  obsidian: { color: "#1c2027", metalness: 0.8, roughness: 0.26 },
  silver: { color: "#a7adb5", metalness: 0.95, roughness: 0.28 },
  champagne: { color: "#8c7350", metalness: 0.9, roughness: 0.3 },
};

const MODEL = "/models/car-concept.glb";

type Props = {
  progress: MutableRefObject<number>; // 0..1 scroll progress through the hero
  pointer: MutableRefObject<{ x: number; y: number }>;
  finish: Finish;
  lite: boolean;
  onReady?: () => void;
  active: boolean;
};

function Car({ finish, onReady, progress }: { finish: Finish; onReady?: () => void; progress: MutableRefObject<number> }) {
  const { scene } = useGLTF(MODEL, false, true);
  const group = useRef<THREE.Group>(null);
  const wheels = useRef<THREE.Object3D[]>([]);

  const paint = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: FINISHES.obsidian.color,
        metalness: FINISHES.obsidian.metalness,
        roughness: FINISHES.obsidian.roughness,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
        envMapIntensity: 1.25,
      }),
    [],
  );

  useLayoutEffect(() => {
    // Normalise: centre the car, put the tyres on the floor, scale to ~4.6m long.
    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    const long = Math.max(size.x, size.z);
    const s = 4.6 / long;
    scene.scale.setScalar(s);
    if (size.x > size.z) scene.rotation.y = Math.PI / 2;
    const box2 = new THREE.Box3().setFromObject(scene);
    const c = box2.getCenter(new THREE.Vector3());
    scene.position.x -= c.x;
    scene.position.z -= c.z;
    scene.position.y -= box2.min.y;

    wheels.current = [];
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (/^Wheel(Front|Rear)(L|R)$/.test(o.name)) wheels.current.push(o);
      if (m.isMesh) {
        m.castShadow = false;
        m.receiveShadow = false;
        const mats = Array.isArray(m.material) ? m.material : [m.material];
        mats.forEach((mat, i) => {
          const name = (mat as THREE.Material).name || "";
          if (/^Paint/.test(name)) {
            if (Array.isArray(m.material)) (m.material as THREE.Material[])[i] = paint;
            else m.material = paint;
          } else if ((mat as THREE.MeshStandardMaterial).isMeshStandardMaterial) {
            (mat as THREE.MeshStandardMaterial).envMapIntensity = 1.1;
          }
          if (/Headlight|Signallight/.test(name)) {
            const sm = mat as THREE.MeshStandardMaterial;
            sm.emissive = new THREE.Color("#f6efe2");
            sm.emissiveIntensity = 2.2;
          }
          if (/Brakelight/.test(name)) {
            const sm = mat as THREE.MeshStandardMaterial;
            sm.emissive = new THREE.Color("#ff2a1a");
            sm.emissiveIntensity = 1.6;
          }
        });
      }
    });
    onReady?.();
  }, [scene, paint, onReady]);

  // Smoothly blend paint when the finish changes.
  const target = useMemo(() => new THREE.Color(), []);
  useFrame((_, dt) => {
    const f = FINISHES[finish];
    target.set(f.color);
    paint.color.lerp(target, Math.min(1, dt * 3));
    paint.metalness += (f.metalness - paint.metalness) * Math.min(1, dt * 3);
    paint.roughness += (f.roughness - paint.roughness) * Math.min(1, dt * 3);
    // wheels creep forward slightly as the visitor scrolls
    const p = progress.current;
    wheels.current.forEach((w) => (w.rotation.x = -p * Math.PI * 1.2));
    if (group.current) group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, -0.35 + p * 0.9, Math.min(1, dt * 2.5));
  });

  return (
    <group ref={group}>
      <primitive object={scene} />
    </group>
  );
}

/** Camera path keyed to scroll progress, with gentle mouse parallax. */
const KEYS: { pos: [number, number, number]; look: [number, number, number]; fov: number }[] = [
  { pos: [6.2, 1.35, 5.6], look: [0, 0.55, 0], fov: 30 },
  { pos: [0.4, 0.75, 8.2], look: [0, 0.6, 0], fov: 26 },
  { pos: [-5.2, 2.7, -5.4], look: [0, 0.4, 0], fov: 32 },
];

function Rig({ progress, pointer }: Pick<Props, "progress" | "pointer">) {
  const { camera, size } = useThree();
  const look = useMemo(() => new THREE.Vector3(), []);
  const tmpA = useMemo(() => new THREE.Vector3(), []);
  const tmpB = useMemo(() => new THREE.Vector3(), []);
  const smoothed = useRef(0);
  useFrame((_, dt) => {
    smoothed.current += (progress.current - smoothed.current) * Math.min(1, dt * 4);
    const p = smoothed.current * (KEYS.length - 1);
    const i = Math.min(KEYS.length - 2, Math.floor(p));
    const t = THREE.MathUtils.smootherstep(p - i, 0, 1);
    const a = KEYS[i], b = KEYS[i + 1];
    tmpA.fromArray(a.pos).lerp(tmpB.fromArray(b.pos), t);
    // portrait screens need more distance to keep the car in frame
    const aspect = size.width / size.height;
    const pull = aspect < 1 ? 1.55 : aspect < 1.3 ? 1.2 : 1;
    tmpA.multiplyScalar(pull);
    tmpA.x += pointer.current.x * 0.45;
    tmpA.y += pointer.current.y * 0.22;
    camera.position.lerp(tmpA, Math.min(1, dt * 3.2));
    look.fromArray(a.look).lerp(tmpB.fromArray(b.look), t);
    camera.lookAt(look);
    const cam = camera as THREE.PerspectiveCamera;
    cam.fov = THREE.MathUtils.lerp(a.fov, b.fov, t);
    cam.updateProjectionMatrix();
  });
  return null;
}

/** Hexagonal LED ceiling, as in the Station One Autos workshop, used purely as reflections. */
function HexCeiling({ lite }: { lite: boolean }) {
  const cells = useMemo(() => {
    const out: { x: number; z: number }[] = [];
    const R = 1.05;
    const n = lite ? 2 : 3;
    for (let q = -n; q <= n; q++)
      for (let r = -n; r <= n; r++) {
        const x = R * 1.5 * q;
        const z = R * Math.sqrt(3) * (r + q / 2);
        if (Math.hypot(x, z) < R * (n + 0.6) * 1.6) out.push({ x, z });
      }
    return out;
  }, [lite]);
  return (
    <group position={[0, 5.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
      {cells.map((c, i) => (
        <group key={i} position={[c.x, c.z, 0]}>
          {Array.from({ length: 6 }).map((_, k) => {
            const a = (k / 6) * Math.PI * 2;
            return (
              <Lightformer
                key={k}
                form="rect"
                intensity={2.2}
                color="#fff6ea"
                scale={[1.02, 0.05, 1]}
                position={[Math.cos(a + Math.PI / 6) * 0.9, Math.sin(a + Math.PI / 6) * 0.9, 0]}
                rotation={[0, 0, a + Math.PI / 6 + Math.PI / 2]}
              />
            );
          })}
        </group>
      ))}
    </group>
  );
}

function Studio({ lite }: { lite: boolean }) {
  return (
    <Environment resolution={lite ? 128 : 256} frames={1} background={false}>
      <color attach="background" args={["#050506"]} />
      <HexCeiling lite={lite} />
      {/* long side strip lights */}
      <Lightformer form="rect" intensity={5} color="#ffffff" position={[-6, 1.6, 0]} rotation={[0, Math.PI / 2, 0]} scale={[14, 0.8, 1]} />
      <Lightformer form="rect" intensity={2.4} color="#ffffff" position={[0, 6, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[6, 10, 1]} />
      <Lightformer form="rect" intensity={2.5} color="#ffffff" position={[0, 1.5, 9]} scale={[14, 2, 1]} />
      <Lightformer form="rect" intensity={3.5} color="#f0d9b5" position={[6, 1.2, 0]} rotation={[0, -Math.PI / 2, 0]} scale={[14, 0.6, 1]} />
      <Lightformer form="rect" intensity={1.2} color="#ffffff" position={[0, 2, -8]} scale={[10, 3, 1]} />
      <Lightformer form="ring" intensity={1.5} color="#c9a46a" position={[4, 3, 6]} scale={2.5} />
    </Environment>
  );
}

function Floor() {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d")!;
    const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    grd.addColorStop(0, "rgba(40,42,48,1)");
    grd.addColorStop(0.55, "rgba(14,15,18,1)");
    grd.addColorStop(1, "rgba(7,8,10,1)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.002, 0]}>
      <circleGeometry args={[22, 64]} />
      <meshStandardMaterial map={tex} roughness={0.55} metalness={0.2} envMapIntensity={0.35} />
    </mesh>
  );
}

function Pauser({ active }: { active: boolean }) {
  const { setFrameloop } = useThree();
  useEffect(() => setFrameloop(active ? "always" : "never"), [active, setFrameloop]);
  return null;
}

export default function HeroScene({ progress, pointer, finish, lite, onReady, active }: Props) {
  return (
    <Canvas
      dpr={lite ? [1, 1.25] : [1, 1.75]}
      gl={{ antialias: !lite, powerPreference: "high-performance", alpha: false }}
      camera={{ position: KEYS[0].pos, fov: KEYS[0].fov, near: 0.1, far: 80 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.2;
        gl.setClearColor("#07080a");
      }}
      aria-hidden
    >
      <Pauser active={active} />
      <fog attach="fog" args={["#07080a", 9, 26]} />
      <Suspense fallback={null}>
        <Studio lite={lite} />
        <Car finish={finish} onReady={onReady} progress={progress} />
        <ContactShadows position={[0, 0.001, 0]} opacity={0.85} scale={12} blur={2.6} far={3} resolution={lite ? 256 : 512} frames={1} color="#000000" />
        <Floor />
      </Suspense>
      <Rig progress={progress} pointer={pointer} />
    </Canvas>
  );
}
