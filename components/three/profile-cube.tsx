import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { prefersMotion } from "@/lib/motion";

const SIZE = 0.3;
const GAP = 0.035;
const STEP = SIZE + GAP;
const QUARTER = Math.PI / 2;
const TURN_SECONDS = 0.55;
const PAUSE_SECONDS = 0.18;
const AXES = ["x", "y", "z"] as const;
type Axis = (typeof AXES)[number];

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const snap = (v: number, unit: number) => Math.round(v / unit) * unit;

type Turn = { axis: Axis; layer: number; dir: 1 | -1; t: number; members: THREE.Object3D[] };

function ShufflingCube({ animate }: { animate: boolean }) {
  const spin = useRef<THREE.Group>(null);
  const cluster = useRef<THREE.Group>(null);
  const pivot = useMemo(() => new THREE.Group(), []);
  const cubelets = useRef<THREE.Object3D[]>([]);
  const turn = useRef<Turn | null>(null);
  const pause = useRef(0.6);
  const lastTurn = useRef<{ axis: Axis; layer: number } | null>(null);

  const drag = useRef({ active: false, px: 0, py: 0 });
  const offset = useRef({ x: 0, y: 0 });
  const offsetSmooth = useRef({ x: 0, y: 0 });

  const positions = useMemo(() => {
    const out: [number, number, number][] = [];
    for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) out.push([x * STEP, y * STEP, z * STEP]);
    return out;
  }, []);

  useEffect(() => {
    const group = cluster.current;
    if (!group) return;
    group.add(pivot);
    return () => {
      [...pivot.children].forEach((c) => group.attach(c));
      group.remove(pivot);
    };
  }, [pivot]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!drag.current.active) return;
      offset.current.y += (e.clientX - drag.current.px) * 0.01;
      offset.current.x += (e.clientY - drag.current.py) * 0.01;
      drag.current.px = e.clientX;
      drag.current.py = e.clientY;
    };
    const end = () => {
      drag.current.active = false;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
    };
  }, []);

  const startTurn = () => {
    const group = cluster.current;
    if (!group) return;
    let axis: Axis;
    let layer: number;
    do {
      axis = AXES[Math.floor(Math.random() * 3)];
      layer = Math.floor(Math.random() * 3) - 1;
    } while (lastTurn.current && lastTurn.current.axis === axis && lastTurn.current.layer === layer);
    lastTurn.current = { axis, layer };

    pivot.rotation.set(0, 0, 0);
    pivot.updateMatrixWorld();
    const members = cubelets.current.filter((c) => Math.round(c.position[axis] / STEP) === layer);
    members.forEach((c) => pivot.attach(c));
    turn.current = { axis, layer, dir: Math.random() < 0.5 ? 1 : -1, t: 0, members };
  };

  const finishTurn = (current: Turn) => {
    const group = cluster.current;
    if (!group) return;
    pivot.rotation[current.axis] = current.dir * QUARTER;
    pivot.updateMatrixWorld();
    current.members.forEach((c) => {
      group.attach(c);
      c.position.set(snap(c.position.x, STEP), snap(c.position.y, STEP), snap(c.position.z, STEP));
      c.rotation.set(snap(c.rotation.x, QUARTER), snap(c.rotation.y, QUARTER), snap(c.rotation.z, QUARTER));
    });
    pivot.rotation.set(0, 0, 0);
    turn.current = null;
  };

  useFrame((state, delta) => {
    const dt = Math.min(delta, 1 / 30);
    const s = spin.current;
    if (s) {
      const k = 1 - Math.pow(0.002, dt);
      offsetSmooth.current.x += (offset.current.x - offsetSmooth.current.x) * k;
      offsetSmooth.current.y += (offset.current.y - offsetSmooth.current.y) * k;
      const time = animate ? state.clock.elapsedTime : 0;
      s.rotation.x = 0.45 + Math.sin(time * 0.35) * 0.35 + offsetSmooth.current.x;
      s.rotation.y = -0.6 + time * 0.32 + offsetSmooth.current.y;
      s.rotation.z = Math.sin(time * 0.22) * 0.12;
    }

    if (!animate) return;
    const current = turn.current;
    if (!current) {
      pause.current -= dt;
      if (pause.current <= 0) startTurn();
      return;
    }
    current.t = Math.min(1, current.t + dt / TURN_SECONDS);
    pivot.rotation[current.axis] = current.dir * QUARTER * easeInOutCubic(current.t);
    if (current.t >= 1) {
      finishTurn(current);
      pause.current = PAUSE_SECONDS + Math.random() * 0.25;
    }
  });

  return (
    <group
      ref={spin}
      onPointerDown={(e) => {
        e.stopPropagation();
        drag.current = { active: true, px: e.clientX, py: e.clientY };
      }}
    >
      <group ref={cluster}>
        {positions.map((pos, i) => (
          <RoundedBox
            key={i}
            ref={(el: THREE.Mesh | null) => {
              if (el) cubelets.current[i] = el;
            }}
            args={[SIZE, SIZE, SIZE]}
            radius={0.045}
            smoothness={3}
            position={pos}
          >
            <meshPhysicalMaterial
              color="#38383d"
              metalness={0.6}
              roughness={0.22}
              clearcoat={1}
              clearcoatRoughness={0.08}
              envMapIntensity={1.75}
            />
          </RoundedBox>
        ))}
      </group>
    </group>
  );
}

export default function ProfileCube({ className }: { className?: string }) {
  const [animate, setAnimate] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setAnimate(prefersMotion());
    setMounted(true);
  }, []);

  if (!mounted) return <div className={className} aria-hidden="true" />;

  return (
    <div className={className} role="img" aria-label="Interactive 3D cube, drag to rotate" data-cursor="hover">
      <Canvas className="!h-full !w-full touch-none" camera={{ position: [0, 0, 2.9], fov: 40 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[4, 5, 6]} intensity={1.2} />
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={3} position={[0, 4, 2]} scale={[6, 1.2, 1]} rotation-x={Math.PI / 2} />
          <Lightformer form="rect" intensity={2} position={[-4, 1, 2]} scale={[1, 4, 1]} rotation-y={Math.PI / 2} />
          <Lightformer form="rect" intensity={1.2} position={[4, -1, 3]} scale={[1.5, 3, 1]} rotation-y={-Math.PI / 2} />
          <Lightformer form="ring" intensity={1.5} position={[0, 0, 5]} scale={2} />
        </Environment>
        <ShufflingCube animate={animate} />
      </Canvas>
    </div>
  );
}
