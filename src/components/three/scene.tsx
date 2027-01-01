"use client";
"use no memo"; // The frame loop changes its own buffers, so the React compiler must skip it.

// One 3D scene for the whole page. The same cubes rearrange as you scroll:
// live surface -> helix -> city -> globe -> "SR".
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Color,
  Fog,
  Object3D,
  Plane,
  Raycaster,
  Vector2,
  Vector3,
  type InstancedMesh,
} from "three";
import { pointer, ripples, sceneColor, scrollSpeed, stage } from "@/lib/scene-store";

type SceneProps = { small: boolean; still: boolean };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
const rand = (i: number) => {
  const s = Math.sin(i * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

// Reads the letters from a small hidden canvas and returns one point per pixel.
function letterPoints(text: string) {
  const out: [number, number][] = [];
  const c = document.createElement("canvas");
  c.width = 46;
  c.height = 26;
  const g = c.getContext("2d", { willReadFrequently: true });
  if (!g) return [[0, 0]] as [number, number][];
  g.font = "900 28px Arial, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, 23, 14);
  const { data } = g.getImageData(0, 0, c.width, c.height);
  for (let y = 0; y < c.height; y += 1)
    for (let x = 0; x < c.width; x += 1)
      if (data[(y * c.width + x) * 4 + 3] > 120) out.push([x - 23, 13 - y]);
  return out;
}

function Cubes({ small, still }: SceneProps) {
  const mesh = useRef<InstancedMesh>(null);
  const { camera, scene, size } = useThree();
  const cols = small ? 30 : 54;
  const rows = small ? 22 : 26;
  const count = cols * rows;

  const tools = useMemo(
    () => ({
      o: new Object3D(),
      c: new Color(),
      low: new Color("#4f74ff"),
      high: new Color("#ffffff"),
      hot: new Color("#ff5a36"),
      dim: new Color("#2b45c4"),
      ray: new Raycaster(),
      plane: new Plane(new Vector3(0, 1, 0), 2.4),
      hit: new Vector3(99, 0, 99),
      ndc: new Vector2(),
      a: new Float32Array(6),
      b: new Float32Array(6),
    }),
    [],
  );
  const letters = useMemo(() => letterPoints("SR"), []);
  const wide = size.width > 900;
  // On wide screens the shapes sit in the right third, clear of the text.
  const side = wide ? Math.min(6.4, (size.width / size.height) * 3.9) : 0;

  useLayoutEffect(() => {
    scene.fog = new Fog(sceneColor.get(), 13, 27);
  }, [scene]);

  // Writes x, y, z, width, height, depth for cube i in a given shape.
  const shape = (n: number, i: number, t: number, out: Float32Array) => {
    const c = i % cols;
    const r = Math.floor(i / cols);
    const r1 = rand(i + 1);
    if (n === 0) {
      const x = (c - cols / 2) * 0.62;
      const z = (r - rows * 0.6) * 0.62;
      let h =
        0.75 +
        Math.sin(x * 0.5 + t * 0.9) * 0.34 +
        Math.cos(z * 0.62 - t * 0.7) * 0.3 +
        Math.sin((x + z) * 1.1 + t * 1.6) * 0.12;
      h *= 1 + Math.min(Math.abs(scrollSpeed.get()) * 0.02, 0.9);
      const d = Math.hypot(x - tools.hit.x, z - tools.hit.z);
      h += 1.5 * Math.exp(-d * d * 0.35);
      for (const p of ripples) {
        if (p.t === null) continue;
        const age = t - p.t;
        if (age < 0 || age > 4) continue;
        const q = Math.hypot(x - p.x, z - p.z) - age * 5;
        h += 2.3 * Math.exp(-q * q * 1.3) * (1 - age / 4);
      }
      h = Math.max(h, 0.12);
      out.set([x, (small ? -5 : -3.9) + h / 2, z, 0.48, h, 0.48]);
    } else if (n === 1) {
      const k = i / count;
      const a = k * Math.PI * 9 + t * 0.25 + (i % 2) * Math.PI;
      const rad = 3.1 + r1 * 0.5;
      out.set([side + Math.cos(a) * rad, (k - 0.5) * 15, Math.sin(a) * rad - 3, 0.22, 0.22, 0.22]);
    } else if (n === 2) {
      const road = c % 5 === 4 || r % 5 === 4;
      const tall = 0.5 + rand(Math.floor(c / 5) * 17 + Math.floor(r / 5) * 31) * 2.6;
      const h = road ? 0.05 : tall * (0.55 + r1 * 0.6);
      out.set([(c - cols / 2) * 0.62, -4.2 + h / 2, (r - rows * 0.7) * 0.62, 0.54, h, 0.54]);
    } else if (n === 3) {
      const y = 1 - (2 * (i + 0.5)) / count;
      const q = Math.sqrt(1 - y * y);
      const a = i * 2.39996 + t * 0.18;
      const rad = (wide ? 3 : 2.6) + Math.sin(t * 1.4 + i * 0.05) * 0.06;
      const s = 0.14 + r1 * 0.14;
      out.set([side + Math.cos(a) * q * rad, y * rad, Math.sin(a) * q * rad - 1, s, s, s]);
    } else {
      const p = letters[i % letters.length];
      const layer = Math.floor(i / letters.length);
      const s = 0.085;
      const z = Math.sin(t * 1.2 + p[0] * 0.25) * 0.5;
      const on = layer < 2 ? s * 0.9 : 0.0001;
      out.set([side * 0.8 + p[0] * s, p[1] * s + (wide ? 2.5 : 2.1), z - layer * s, on, on, on]);
    }
  };

  useFrame((state) => {
    const m = mesh.current;
    if (!m) return;
    const t = still ? 2 : state.clock.elapsedTime;
    const { o, c, low, high, hot, dim, a, b } = tools;

    // Pointer position on the surface, and clicks turned into ripples.
    tools.ndc.set(pointer.x, pointer.y);
    tools.ray.setFromCamera(tools.ndc, camera);
    const hit = pointer.active && !still && tools.ray.ray.intersectPlane(tools.plane, o.position);
    if (hit) tools.hit.lerp(o.position, 0.12);
    for (const p of ripples) {
      if (p.t !== null) continue;
      p.t = t;
      p.x = p.aim && hit ? o.position.x : (Math.random() - 0.5) * 8;
      p.z = p.aim && hit ? o.position.z : -1;
    }
    while (ripples.length && t - (ripples[0].t ?? t) > 4) ripples.shift();

    camera.position.x += ((still ? 0 : pointer.x * 0.9) - camera.position.x) * 0.04;
    camera.position.y += ((still ? 3.4 : 3.4 + pointer.y * 0.4) - camera.position.y) * 0.04;
    camera.lookAt(0, -0.3, 0);

    const s = still ? Math.round(stage.get()) : stage.get();
    const from = Math.min(Math.floor(s), 4);
    const to = Math.min(from + 1, 4);
    const f = s - from;

    for (let i = 0; i < count; i += 1) {
      shape(from, i, t, a);
      if (f > 0.001) {
        shape(to, i, t, b);
        const k = smooth(clamp(f * 1.6 - rand(i + 7) * 0.6));
        for (let j = 0; j < 6; j += 1) a[j] += (b[j] - a[j]) * k;
        a[1] += Math.sin(k * Math.PI) * (rand(i + 3) - 0.3) * 2.5;
      }
      o.position.set(a[0], a[1], a[2]);
      o.scale.set(a[3], a[4], a[5]);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      c.copy(low).lerp(high, clamp((a[1] + a[4] / 2 + 3.1) / 3.6));
      // Behind text-heavy sections the cubes go darker so white text stays readable.
      c.lerp(dim, 0.85 * clamp(s) * clamp((3 - s) * 4));
      if (small) c.lerp(dim, 0.75 * clamp(1 - Math.abs(s - 3) * 1.5));
      // One cube in 18 is the accent. It turns white on the red contact section.
      if (i % 18 === 5) c.lerp(hot, clamp(4 - s) * (1 - 0.6 * clamp(s) * clamp(3 - s)));
      if (s > 3) c.lerp(high, (s - 3) * 0.8);
      m.setColorAt(i, c);
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    if (scene.fog) scene.fog.color.set(sceneColor.get());
  });

  return (
    <instancedMesh key={count} ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
      <boxGeometry />
      <meshStandardMaterial roughness={0.55} metalness={0.05} />
    </instancedMesh>
  );
}

// With reduced motion there is no loop: redraw only when the page scrolls.
function DrawOnScroll() {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => stage.on("change", () => invalidate()), [invalidate]);
  return null;
}

export default function Scene({ small, still }: SceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 3.4, 13], fov: 42 }}
      dpr={[1, 1.5]}
      frameloop={still ? "demand" : "always"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[-6, 9, 7]} intensity={2.6} />
      <Cubes small={small} still={still} />
      {still ? <DrawOnScroll /> : null}
    </Canvas>
  );
}
