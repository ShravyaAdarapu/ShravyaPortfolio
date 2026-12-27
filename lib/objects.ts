import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/** Every 3D object on the site is modelled here from simple shapes, in the site palette. */
export const C = {
  malai: "#fff1e0", jamun: "#3a0b33", rani: "#e0107a", genda: "#ffab14",
  lilac: "#b795f5", pista: "#a9d36f", blush: "#ffb3c7",
};
type Mat = THREE.MeshPhysicalMaterial;
const mat = (color: string, o: Partial<THREE.MeshPhysicalMaterialParameters> = {}): Mat =>
  new THREE.MeshPhysicalMaterial({ color, roughness: 0.38, clearcoat: 0.55, clearcoatRoughness: 0.3, ...o });

type V3 = [number, number, number];
function add(g: THREE.Object3D, geo: THREE.BufferGeometry, m: THREE.Material, p: V3 = [0, 0, 0], r: V3 = [0, 0, 0]) {
  const mesh = new THREE.Mesh(geo, m);
  mesh.position.set(...p); mesh.rotation.set(...r);
  mesh.castShadow = mesh.receiveShadow = true;
  g.add(mesh); return mesh;
}
const box = (w: number, h: number, d: number, r = 0.12) => new RoundedBoxGeometry(w, h, d, 6, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
/** A cylinder with soft edges, standing on Y. */
function puck(r: number, h: number, b = 0.08, r2 = r) {
  b = Math.min(b, h / 2, r, r2);
  const pts: THREE.Vector2[] = [new THREE.Vector2(0, -h / 2)];
  for (let i = 0; i <= 6; i++) { const a = -Math.PI / 2 + (i / 6) * (Math.PI / 2); pts.push(new THREE.Vector2(r - b + Math.cos(a) * b, -h / 2 + b + Math.sin(a) * b)); }
  for (let i = 0; i <= 6; i++) { const a = (i / 6) * (Math.PI / 2); pts.push(new THREE.Vector2(r2 - b + Math.cos(a) * b, h / 2 - b + Math.sin(a) * b)); }
  pts.push(new THREE.Vector2(0, h / 2));
  return new THREE.LatheGeometry(pts, 56);
}
const X: V3 = [Math.PI / 2, 0, 0]; // face the camera
const Z: V3 = [0, 0, Math.PI / 2];

export type RadioParts = { root: THREE.Group; knob: THREE.Object3D; knob2: THREE.Object3D; cone: THREE.Object3D; needle: THREE.Object3D; antenna: THREE.Object3D };

export function radio(): RadioParts {
  const g = new THREE.Group();
  add(g, box(4.4, 2.7, 1.3, 0.42), mat(C.genda));
  add(g, box(4.02, 2.32, 0.2, 0.1), mat(C.malai), [0, 0, 0.6]);
  // speaker
  add(g, new THREE.TorusGeometry(0.82, 0.12, 20, 60), mat(C.rani), [-0.98, -0.02, 0.72]);
  const cone = new THREE.Group(); cone.position.set(-0.98, -0.02, 0.7); g.add(cone);
  add(cone, puck(0.76, 0.08, 0.03), mat(C.jamun, { roughness: 0.7, clearcoat: 0 }), [0, 0, 0], X);
  const dots = mat(C.blush);
  for (let ring = 0; ring < 4; ring++) for (let i = 0; i < Math.max(1, ring * 6); i++) {
    const a = (i / Math.max(1, ring * 6)) * Math.PI * 2;
    add(cone, new THREE.SphereGeometry(0.05, 14, 12), dots, [Math.cos(a) * ring * 0.19, Math.sin(a) * ring * 0.19, 0.05]);
  }
  // tuning window
  add(g, box(1.76, 0.82, 0.12, 0.05), mat(C.lilac), [0.96, 0.54, 0.7]);
  const tick = mat(C.jamun);
  for (let i = 0; i < 13; i++) add(g, box(0.035, i % 3 ? 0.16 : 0.32, 0.03, 0.01), tick, [0.24 + i * 0.12, 0.5, 0.77]);
  const needle = add(g, box(0.06, 0.66, 0.05, 0.02), mat(C.rani), [0.6, 0.54, 0.8]);
  // knobs
  const knobAt = (x: number, c: string, r: number) => {
    const k = new THREE.Group(); k.position.set(x, -0.5, 0.78); g.add(k);
    add(k, puck(r, 0.3, 0.08), mat(c), [0, 0, 0], X);
    add(k, box(0.07, r * 0.8, 0.06, 0.03), mat(C.malai), [0, r * 0.48, 0.16]);
    return k;
  };
  const knob = knobAt(0.54, C.rani, 0.4), knob2 = knobAt(1.42, C.jamun, 0.32);
  // handle, feet, antenna
  add(g, new THREE.TorusGeometry(1.05, 0.13, 18, 50, Math.PI), mat(C.rani), [-0.4, 1.28, 0]).scale.set(1.35, 0.72, 1);
  for (const x of [-1.5, 1.5]) add(g, puck(0.22, 0.24, 0.06), mat(C.jamun), [x, -1.42, 0]);
  const antenna = new THREE.Group(); antenna.position.set(1.75, 1.3, -0.2); antenna.rotation.z = -0.42; g.add(antenna);
  add(antenna, puck(0.12, 0.2, 0.05), mat(C.jamun));
  add(antenna, new THREE.CylinderGeometry(0.035, 0.045, 1.9, 16), mat("#f3d9c8", { metalness: 0.6, roughness: 0.25 }), [0, 0.98, 0]);
  add(antenna, new THREE.SphereGeometry(0.15, 28, 22), mat(C.rani), [0, 2, 0]);
  return { root: g, knob, knob2, cone, needle, antenna };
}

function mic() {
  const g = new THREE.Group();
  add(g, new THREE.CapsuleGeometry(0.86, 0.9, 16, 48), mat(C.rani), [0, 0.95, 0]);
  const line = mat(C.jamun);
  for (let i = 0; i < 4; i++) add(g, new THREE.TorusGeometry(0.87, 0.045, 12, 60), line, [0, 0.85 + i * 0.24, 0], X);
  add(g, new THREE.TorusGeometry(0.885, 0.13, 16, 60), mat(C.genda), [0, 0.5, 0], X);
  add(g, new THREE.TorusGeometry(1.24, 0.1, 16, 50, Math.PI), mat(C.lilac), [0, 0.75, 0], [0, 0, Math.PI]);
  for (const x of [-1.24, 1.24]) add(g, new THREE.SphereGeometry(0.17, 24, 18), mat(C.genda), [x, 0.75, 0]);
  add(g, puck(0.13, 1.1, 0.03), mat(C.lilac), [0, -0.98, 0]);
  add(g, puck(0.95, 0.28, 0.12), mat(C.jamun), [0, -1.6, 0]);
  return g;
}
function headphones() {
  const g = new THREE.Group();
  add(g, new THREE.TorusGeometry(1.4, 0.17, 20, 70, Math.PI), mat(C.lilac), [0, 0.2, 0]).scale.y = 1.12;
  add(g, new THREE.TorusGeometry(1.4, 0.24, 20, 50, Math.PI * 0.5), mat(C.rani), [0, 0.32, 0], [0, 0, Math.PI * 0.25]);
  for (const s of [-1, 1]) {
    add(g, puck(0.72, 0.34, 0.14), mat(C.genda), [s * 1.5, -0.3, 0], Z);
    add(g, puck(0.66, 0.36, 0.18), mat(C.jamun, { roughness: 0.7, clearcoat: 0.1 }), [s * 1.2, -0.3, 0], Z);
    add(g, puck(0.34, 0.12, 0.05), mat(C.malai), [s * 1.7, -0.3, 0], Z);
  }
  return g;
}
function laptop() {
  const g = new THREE.Group();
  add(g, box(3.5, 0.2, 2.3, 0.1), mat(C.blush), [0, -0.9, 0.5]);
  add(g, box(3.05, 0.05, 1.15, 0.02), mat(C.jamun), [0, -0.79, 0.2]);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 11; c++) add(g, box(0.21, 0.07, 0.2, 0.03), mat(C.malai), [-1.33 + c * 0.266, -0.75, -0.2 + r * 0.265]);
  add(g, box(0.95, 0.04, 0.55, 0.02), mat("#ff9db7"), [0, -0.79, 1.18]);
  const s = new THREE.Group(); s.position.set(0, -0.82, -0.6); s.rotation.x = -0.28; g.add(s);
  add(s, box(3.5, 2.35, 0.17, 0.09), mat(C.blush), [0, 1.2, 0]);
  add(s, box(3.2, 2.05, 0.06, 0.03), mat(C.malai), [0, 1.2, 0.08]);
  add(s, box(3.2, 0.24, 0.05, 0.02), mat(C.lilac), [0, 2.08, 0.11]);
  [C.rani, C.genda, C.pista].forEach((c, i) => add(s, new THREE.SphereGeometry(0.06, 16, 12), mat(c), [-1.44 + i * 0.19, 2.08, 0.15]));
  [0.45, 0.75, 0.6, 1.1, 1.35].forEach((h, i) => add(s, box(0.3, h, 0.14, 0.06), mat([C.lilac, C.genda, C.pista, C.rani, C.jamun][i]), [0.05 + i * 0.34, 0.34 + h / 2, 0.14]));
  add(s, box(0.95, 0.17, 0.08, 0.04), mat(C.jamun), [-0.9, 1.6, 0.12]);
  add(s, box(0.7, 0.12, 0.08, 0.04), mat(C.blush), [-1.02, 1.34, 0.12]);
  add(s, puck(0.36, 0.1, 0.04), mat(C.rani), [-0.95, 0.74, 0.13], X);
  return g;
}
function clapper() {
  const g = new THREE.Group();
  add(g, box(3.1, 1.9, 0.26, 0.12), mat(C.jamun), [0, -0.45, 0]);
  for (let i = 0; i < 3; i++) add(g, box(2.5 - i * 0.55, 0.13, 0.06, 0.03), mat([C.blush, C.genda, C.lilac][i]), [-0.02 - i * 0.275, -0.1 - i * 0.38, 0.15]);
  const bar = (y: number, rot: number) => {
    const b = new THREE.Group(); b.position.set(-1.5, y, 0); b.rotation.z = rot; g.add(b);
    add(b, box(3.1, 0.44, 0.3, 0.1), mat(C.malai), [1.5, 0, 0]);
    for (let i = 0; i < 4; i++) add(b, box(0.32, 0.45, 0.32, 0.02), mat(C.rani), [0.5 + i * 0.72, 0, 0], [0, 0, 0]);
  };
  bar(0.72, 0); bar(1.28, 0.36);
  add(g, puck(0.17, 0.4, 0.05), mat(C.genda), [-1.36, 0.98, 0], X);
  return g;
}
function dumbbell() {
  const g = new THREE.Group();
  add(g, puck(0.19, 2.2, 0.05), mat("#f3d9c8", { metalness: 0.4 }), [0, 0, 0], Z);
  for (const s of [-1, 1]) {
    add(g, puck(1.02, 0.42, 0.16), mat(C.rani), [s * 0.98, 0, 0], Z);
    add(g, puck(0.78, 0.36, 0.14), mat(C.jamun), [s * 1.38, 0, 0], Z);
    add(g, puck(0.5, 0.3, 0.12), mat(C.lilac), [s * 1.7, 0, 0], Z);
  }
  g.rotation.z = 0.35; return g;
}
function campus() {
  const g = new THREE.Group();
  add(g, box(4, 0.22, 2, 0.08), mat(C.jamun), [0, -1.4, 0]);
  add(g, box(3.6, 0.2, 1.75, 0.08), mat(C.blush), [0, -1.2, 0]);
  add(g, box(3.1, 1.7, 1.1, 0.06), mat(C.malai), [0, -0.3, -0.15]);
  for (let i = 0; i < 4; i++) add(g, puck(0.17, 1.6, 0.05), mat(C.lilac), [-1.2 + i * 0.8, -0.32, 0.6]);
  add(g, box(3.5, 0.28, 1.65, 0.09), mat(C.genda), [0, 0.62, 0.05]);
  add(g, box(1.5, 1.15, 1.1, 0.12), mat(C.malai), [0, 1.25, 0]);
  add(g, box(0.72, 0.24, 0.16, 0.06), mat(C.rani), [0, 1.26, 0.6]); add(g, box(0.24, 0.72, 0.16, 0.06), mat(C.rani), [0, 1.26, 0.6]);
  add(g, box(1.75, 0.2, 1.3, 0.08), mat(C.genda), [0, 1.88, 0]);
  add(g, box(0.62, 1.05, 0.1, 0.05), mat(C.jamun), [0, -0.6, 0.42]);
  for (const x of [-1.2, 1.2]) add(g, box(0.4, 0.5, 0.1, 0.05), mat(C.pista), [x * 1.0, -0.05, 0.42]);
  return g;
}
function megaphone() {
  const g = new THREE.Group();
  const pts = [[0.42, -1.1], [0.46, -0.9], [0.62, 0.2], [1.05, 0.95], [1.32, 1.22], [1.36, 1.3], [1.28, 1.32], [0.98, 1.02], [0.5, 0.2], [0.3, -1]].map(p => new THREE.Vector2(p[0], p[1]));
  add(g, new THREE.LatheGeometry(pts, 60), mat(C.lilac, { side: THREE.DoubleSide }));
  add(g, new THREE.TorusGeometry(1.33, 0.1, 16, 60), mat(C.rani), [0, 1.3, 0], X);
  add(g, puck(0.56, 0.62, 0.14), mat(C.genda), [0, -1.2, 0]);
  add(g, puck(0.24, 0.24, 0.08), mat(C.jamun), [0, -1.6, 0]);
  add(g, puck(0.3, 0.7, 0.12), mat(C.rani), [0, 0.75, 0]);
  add(g, box(0.36, 1.05, 0.34, 0.14), mat(C.jamun), [0, -0.78, 0.86], [Math.PI / 2 - 0.35, 0, 0]);
  const w = new THREE.Group(); w.add(g); g.rotation.set(-0.3, 0, -1.05); return w;
}
function books() {
  const g = new THREE.Group();
  const book = (y: number, w: number, c: string, ry: number) => {
    const b = new THREE.Group(); b.position.y = y; b.rotation.y = ry; g.add(b);
    add(b, box(w, 0.1, 2, 0.05), mat(c), [0, 0.2, 0]); add(b, box(w, 0.1, 2, 0.05), mat(c), [0, -0.2, 0]);
    add(b, box(0.12, 0.5, 2, 0.05), mat(c), [-w / 2 + 0.05, 0, 0]); add(b, box(w - 0.18, 0.34, 1.84, 0.03), mat(C.malai, { roughness: 0.8, clearcoat: 0 }), [0.03, 0, 0]);
  };
  book(-1.15, 3.1, C.rani, 0.12); book(-0.64, 2.8, C.lilac, -0.16); book(-0.13, 2.5, C.genda, 0.2);
  const p = new THREE.Group(); p.position.set(0.62, 1.12, 0.1); p.rotation.set(0.1, 0, -0.55); g.add(p);
  add(p, puck(0.21, 1.7, 0.03), mat(C.pista)); add(p, new THREE.ConeGeometry(0.2, 0.42, 32), mat("#ffd9b0"), [0, -1.05, 0], [Math.PI, 0, 0]);
  add(p, new THREE.ConeGeometry(0.08, 0.17, 24), mat(C.jamun), [0, -1.2, 0], [Math.PI, 0, 0]); add(p, puck(0.22, 0.26, 0.09), mat(C.blush), [0, 0.95, 0]);
  return g;
}
function pipeline() {
  const g = new THREE.Group();
  const cols = [C.lilac, C.genda, C.rani];
  cols.forEach((c, i) => { // stacked database
    add(g, puck(1.12, 0.62, 0.16), mat(c), [-0.75, -1 + i * 0.7, 0]);
    add(g, new THREE.SphereGeometry(0.09, 18, 14), mat(C.malai), [-0.35, -1 + i * 0.7, 1.05]);
  });
  const pipe = new THREE.CatmullRomCurve3([[-0.75, 0.6, 0], [-0.7, 1.45, 0], [0.4, 1.7, 0], [1.45, 1.35, 0.1], [1.6, 0.3, 0.2], [1.6, -0.5, 0.2]].map(p => new THREE.Vector3(...(p as V3))));
  add(g, new THREE.TubeGeometry(pipe, 80, 0.17, 20), mat(C.pista));
  for (let i = 0; i < 3; i++) add(g, puck(0.52 - i * 0.02, 0.2, 0.07), mat(C.genda), [1.6, -1.2 + i * 0.22, 0.2]);
  add(g, new THREE.TorusGeometry(0.24, 0.07, 14, 40), mat(C.jamun), [1.6, -0.42, 0.2], X);
  return g;
}

export const OBJECTS: Record<string, { make: () => THREE.Object3D; rot: V3; z?: number }> = {
  radio: { make: () => radio().root, rot: [0.16, -0.42, 0.03], z: 15.5 },
  mic: { make: mic, rot: [0.16, -0.5, -0.18], z: 11 },
  headphones: { make: headphones, rot: [0.18, -0.62, 0.12], z: 10 },
  laptop: { make: laptop, rot: [0.22, -0.48, 0.02], z: 10.5 },
  clapper: { make: clapper, rot: [0.12, -0.5, -0.08], z: 11.5 },
  dumbbell: { make: dumbbell, rot: [0.3, -0.6, 0] },
  campus: { make: campus, rot: [0.26, -0.55, 0], z: 11 },
  megaphone: { make: megaphone, rot: [0.1, -0.5, 0], z: 10 },
  books: { make: books, rot: [0.4, -0.55, 0], z: 11 },
  pipeline: { make: pipeline, rot: [0.28, -0.35, 0], z: 10 },
};

export function stage(canvas: HTMLCanvasElement, dpr = 1) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: false });
  renderer.setPixelRatio(dpr);
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.62;
  const key = new THREE.DirectionalLight("#fff3e2", 2.1); key.position.set(-4, 6, 7); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 5; key.shadow.bias = -0.0008; key.shadow.normalBias = 0.03;
  Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 });
  const rim = new THREE.DirectionalLight("#ffc2de", 1.3); rim.position.set(5, 2, -3);
  scene.add(key, rim);
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50); camera.position.set(0, 0.2, 9);
  const dispose = () => { scene.traverse(o => { const m = o as THREE.Mesh; if (m.isMesh) { m.geometry.dispose(); (m.material as THREE.Material).dispose(); } }); pm.dispose(); renderer.dispose(); };
  return { renderer, scene, camera, dispose };
}
