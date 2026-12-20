/**
 * Interactive 3D controller board for the home hero. Built procedurally (no model files):
 * drag to rotate, hover a part for its name, scroll to pull the layers apart.
 * Loaded on the client only (dynamic import from Board3D).
 */
import {
  ACESFilmicToneMapping,
  BoxGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  HemisphereLight,
  InstancedMesh,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Raycaster,
  Scene,
  SRGBColorSpace,
  Vector2,
  Vector3,
  WebGLRenderer,
  type Material,
  type Texture,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface BoardOptions {
  canvas: HTMLCanvasElement;
  onHover: (id: string | null, x: number, y: number) => void;
  reducedMotion: boolean;
}

export interface BoardHandle {
  setExplode(p: number): void;
  dispose(): void;
}

const BW = 10; // board width (x)
const BD = 7; // board depth (z)
const SLAB = 0.07;
const CW = 2048;
const CH = Math.round((CW * BD) / BW);

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const px = (x: number) => ((x + BW / 2) / BW) * CW;
const pz = (z: number) => ((z + BD / 2) / BD) * CH;
const pl = (l: number) => (l / BW) * CW;

/** A part footprint on the board, in board units (centre x/z, size w/d). */
interface Foot {
  id: string;
  x: number;
  z: number;
  w: number;
  d: number;
  ref: string;
}

const FOOT: Foot[] = [
  { id: 'terminals', x: -1.65, z: -2.95, w: 6.1, d: 0.85, ref: 'J1' },
  { id: 'wifi', x: 3.1, z: -1.55, w: 1.85, d: 2.55, ref: 'U3' },
  { id: 'mcu', x: 0.15, z: 0.35, w: 1.75, d: 1.75, ref: 'U1' },
  { id: 'crystal', x: 1.55, z: 1.15, w: 0.55, d: 0.3, ref: 'Y1' },
  { id: 'secure', x: 1.6, z: -0.25, w: 0.42, d: 0.42, ref: 'U4' },
  { id: 'power', x: -3.05, z: 0.15, w: 2.0, d: 1.1, ref: 'U2' },
  { id: 'caps', x: -3.15, z: 1.75, w: 1.9, d: 0.95, ref: 'C1' },
  { id: 'can', x: -1.25, z: -1.35, w: 0.6, d: 0.45, ref: 'U5' },
  { id: 'leds', x: 1.45, z: 3.0, w: 1.4, d: 0.25, ref: 'D1' },
  { id: 'header', x: 3.55, z: 2.45, w: 1.45, d: 0.65, ref: 'J3' },
  { id: 'jst', x: 4.45, z: 0.7, w: 0.6, d: 1.9, ref: 'J4' },
  { id: 'usb', x: -4.55, z: 2.05, w: 0.95, d: 0.95, ref: 'J2' },
];

function maskTexture(): { tex: CanvasTexture; ctx: CanvasRenderingContext2D } {
  const c = document.createElement('canvas');
  c.width = CW;
  c.height = CH;
  const g = c.getContext('2d')!;
  const r = rng(7);

  // solder mask
  const bg = g.createLinearGradient(0, 0, CW, CH);
  bg.addColorStop(0, '#0d1a2d');
  bg.addColorStop(1, '#0a1424');
  g.fillStyle = bg;
  g.fillRect(0, 0, CW, CH);

  // copper traces under the mask
  g.lineCap = 'round';
  g.lineJoin = 'round';
  const route = (ax: number, az: number, bx: number, bz: number) => {
    const dx = bx - ax;
    const dz = bz - az;
    const pts: [number, number][] = [[ax, az]];
    if (Math.abs(dx) > Math.abs(dz)) {
      const run = (Math.abs(dx) - Math.abs(dz)) / 2;
      const x1 = ax + Math.sign(dx) * run;
      pts.push([x1, az], [x1 + Math.sign(dx) * Math.abs(dz), bz]);
    } else {
      const run = (Math.abs(dz) - Math.abs(dx)) / 2;
      const z1 = az + Math.sign(dz) * run;
      pts.push([ax, z1], [bx, z1 + Math.sign(dz) * Math.abs(dx)]);
    }
    pts.push([bx, bz]);
    return pts;
  };
  const stroke = (pts: [number, number][], w: number) => {
    g.beginPath();
    pts.forEach(([x, z], i) => (i ? g.lineTo(px(x), pz(z)) : g.moveTo(px(x), pz(z))));
    g.lineWidth = w + 4;
    g.strokeStyle = '#122640';
    g.stroke();
    g.lineWidth = w;
    g.strokeStyle = '#1b3a60';
    g.stroke();
  };
  const mcu = FOOT[2];
  const targets = FOOT.filter((f) => f.id !== 'mcu');
  targets.forEach((t, i) => {
    const n = t.id === 'terminals' ? 8 : t.id === 'wifi' ? 6 : 3;
    for (let k = 0; k < n; k++) {
      const off = (k - (n - 1) / 2) * 0.16;
      const side = Math.abs(t.x - mcu.x) > Math.abs(t.z - mcu.z);
      const ax = side ? mcu.x + Math.sign(t.x - mcu.x) * 0.95 : mcu.x + off + (i % 2) * 0.05;
      const az = side ? mcu.z + off : mcu.z + Math.sign(t.z - mcu.z) * 0.95;
      const bx = t.id === 'terminals' ? t.x - t.w / 2 + 0.38 + k * 0.75 : t.x + (side ? -Math.sign(t.x - mcu.x) * (t.w / 2) : off);
      const bz = t.id === 'terminals' ? t.z + 0.5 : t.z + (side ? off : -Math.sign(t.z - mcu.z) * (t.d / 2));
      stroke(route(ax, az, bx, bz), 7);
    }
  });
  // random short traces and vias for texture
  for (let i = 0; i < 70; i++) {
    const x = -4.6 + r() * 9.2;
    const z = -3.2 + r() * 6.4;
    const l = 0.3 + r() * 0.9;
    const dir = Math.floor(r() * 4);
    const ex = x + (dir === 0 ? l : dir === 1 ? -l : dir === 2 ? l * 0.7 : 0);
    const ez = z + (dir === 3 ? l : dir === 2 ? l * 0.7 : 0);
    stroke([[x, z], [ex, ez]], 5);
    g.beginPath();
    g.arc(px(ex), pz(ez), 9, 0, Math.PI * 2);
    g.fillStyle = '#c9a24c';
    g.fill();
    g.beginPath();
    g.arc(px(ex), pz(ez), 4, 0, Math.PI * 2);
    g.fillStyle = '#05080e';
    g.fill();
  }

  // ground pour hatch near the power stage
  g.save();
  g.globalAlpha = 0.25;
  g.fillStyle = '#1b3a60';
  g.fillRect(px(-4.85), pz(-0.75), pl(2.2), pl(1.9));
  g.restore();

  // pads and silkscreen outlines
  g.font = '600 30px "JetBrains Mono", monospace';
  g.textBaseline = 'middle';
  for (const f of FOOT) {
    g.fillStyle = '#c9a24c';
    const pw = pl(f.w);
    const pd = pl(f.d);
    const x0 = px(f.x) - pw / 2;
    const z0 = pz(f.z) - pd / 2;
    g.globalAlpha = 0.9;
    g.fillRect(x0 + 6, z0 + 6, pw - 12, pd - 12);
    g.globalAlpha = 1;
    g.strokeStyle = '#e8eef6';
    g.lineWidth = 4;
    g.strokeRect(x0 - 10, z0 - 10, pw + 20, pd + 20);
    g.fillStyle = '#e8eef6';
    g.fillText(f.ref, x0 - 6, z0 - 34);
  }

  // mounting holes
  for (const [x, z] of [[-4.55, -3.05], [4.55, -3.05], [-4.55, 3.05], [4.55, 3.05]]) {
    g.beginPath();
    g.arc(px(x), pz(z), 46, 0, Math.PI * 2);
    g.fillStyle = '#c9a24c';
    g.fill();
    g.beginPath();
    g.arc(px(x), pz(z), 26, 0, Math.PI * 2);
    g.fillStyle = '#03050a';
    g.fill();
  }

  // branding
  g.fillStyle = '#e8eef6';
  g.font = '700 78px "Space Grotesk", "Inter", sans-serif';
  g.fillText('MORVEX', px(-0.9), pz(2.55));
  g.font = '600 30px "JetBrains Mono", monospace';
  g.fillText('DEMO BOARD · REV A', px(-0.9), pz(3.05));
  g.fillText('ENGINEERED IN EGYPT', px(1.55), pz(-0.95));
  g.font = '600 26px "JetBrains Mono", monospace';
  ['24V', 'GND', 'A1', 'A2', 'D1', 'D2', 'TX', 'RX'].forEach((s, k) => g.fillText(s, px(-4.55 + k * 0.75), pz(-2.32)));
  ['PWR', 'NET', 'RUN', 'ERR'].forEach((s, k) => g.fillText(s, px(0.88 + k * 0.38), pz(3.3)));

  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 8;
  return { tex, ctx: g };
}

function copperTexture(): CanvasTexture {
  const w = 1024;
  const h = Math.round((w * BD) / BW);
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d')!;
  const r = rng(11);
  g.fillStyle = '#1a1710';
  g.fillRect(0, 0, w, h);
  const grad = g.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#d08a45');
  grad.addColorStop(0.5, '#b8722f');
  grad.addColorStop(1, '#e09a55');
  g.fillStyle = grad;
  // inner ground plane with clearances
  g.fillRect(20, 20, w - 40, h - 40);
  g.fillStyle = '#1a1710';
  for (let i = 0; i < 90; i++) {
    const x = 40 + r() * (w - 80);
    const y = 40 + r() * (h - 80);
    g.beginPath();
    g.arc(x, y, 5 + r() * 6, 0, Math.PI * 2);
    g.fill();
  }
  // split lines between power domains
  g.strokeStyle = '#1a1710';
  g.lineWidth = 10;
  g.beginPath();
  g.moveTo(w * 0.3, 20);
  g.lineTo(w * 0.3, h * 0.55);
  g.lineTo(w * 0.05, h * 0.55);
  g.moveTo(w * 0.62, h - 20);
  g.lineTo(w * 0.62, h * 0.45);
  g.lineTo(w - 20, h * 0.45);
  g.stroke();
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

function labelTexture(lines: string[], bg: string, fg: string, size = 256): CanvasTexture {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d')!;
  g.fillStyle = bg;
  g.fillRect(0, 0, size, size);
  g.fillStyle = fg;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  lines.forEach((l, i) => {
    g.font = `${i === 0 ? 700 : 500} ${i === 0 ? size * 0.13 : size * 0.085}px "JetBrains Mono", monospace`;
    g.fillText(l, size / 2, size / 2 + (i - (lines.length - 1) / 2) * size * 0.16);
  });
  g.beginPath();
  g.arc(size * 0.14, size * 0.14, size * 0.04, 0, Math.PI * 2);
  g.fill();
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

function shadowTexture(): CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(128, 128, 10, 128, 128, 128);
  grad.addColorStop(0, 'rgba(0,0,0,0.5)');
  grad.addColorStop(0.5, 'rgba(0,0,0,0.22)');
  grad.addColorStop(0.85, 'rgba(0,0,0,0.04)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  return new CanvasTexture(c);
}

const M = {
  chip: () => new MeshStandardMaterial({ color: 0x15171c, roughness: 0.42, metalness: 0.1 }),
  metal: () => new MeshStandardMaterial({ color: 0xd2d8e0, roughness: 0.26, metalness: 1 }),
  gold: () => new MeshStandardMaterial({ color: 0xd8b04a, roughness: 0.3, metalness: 1 }),
  blue: () => new MeshStandardMaterial({ color: 0x1f6fe5, roughness: 0.45, metalness: 0.05 }),
  white: () => new MeshStandardMaterial({ color: 0xece7db, roughness: 0.55, metalness: 0 }),
  dark: () => new MeshStandardMaterial({ color: 0x22262d, roughness: 0.7, metalness: 0.2 }),
  module: () => new MeshStandardMaterial({ color: 0x0f2340, roughness: 0.5, metalness: 0.15 }),
  sleeve: () => new MeshStandardMaterial({ color: 0x1c2d6e, roughness: 0.45, metalness: 0.1 }),
};

interface Part {
  id: string;
  group: Group;
  baseY: number;
  lift: number;
  mats: MeshStandardMaterial[];
}

export function createBoard({ canvas, onHover, reducedMotion }: BoardOptions): BoardHandle {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const envTex = pmrem.fromScene(room, 0.04).texture;
  scene.environment = envTex;
  room.traverse((o) => {
    const m = o as Mesh;
    if (m.geometry) m.geometry.dispose();
  });

  const camera = new PerspectiveCamera(30, 1, 0.1, 100);
  const camDir = new Vector3(0, 0.58, 0.82).normalize();

  scene.add(new HemisphereLight(0xcfe3ff, 0x0b1020, 0.55));
  const key = new DirectionalLight(0xffffff, 1.6);
  key.position.set(6, 10, 6);
  scene.add(key);
  const rim = new DirectionalLight(0x3b8cff, 1.4);
  rim.position.set(-8, 4, -7);
  scene.add(rim);

  const root = new Group();
  root.rotation.set(0.1, -0.42, 0);
  scene.add(root);

  // soft contact shadow
  const shadowTex = shadowTexture();
  const shadow = new Mesh(new PlaneGeometry(11.5, 8), new MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.45;
  root.add(shadow);

  // board: lower slab shows the inner copper layer, upper slab carries mask, silkscreen and parts
  const fr4 = new MeshStandardMaterial({ color: 0x9c8a52, roughness: 0.8 });
  const under = new MeshStandardMaterial({ color: 0x0b1424, roughness: 0.6 });
  const copperTex = copperTexture();
  const copper = new MeshStandardMaterial({ map: copperTex, roughness: 0.35, metalness: 0.75 });
  const lower = new Mesh(new BoxGeometry(BW, SLAB, BD), [fr4, fr4, copper, under, fr4, fr4]);
  lower.position.y = SLAB / 2;
  root.add(lower);

  const { tex: maskTex } = maskTexture();
  const mask = new MeshStandardMaterial({ map: maskTex, roughness: 0.5, metalness: 0.12 });
  const top = new Group();
  root.add(top);
  const upper = new Mesh(new BoxGeometry(BW, SLAB, BD), [fr4, fr4, mask, under, fr4, fr4]);
  upper.position.y = SLAB * 1.5;
  top.add(upper);
  const surface = SLAB * 2;

  const parts: Part[] = [];
  const textures: Texture[] = [copperTex, maskTex, shadowTex];
  const box = (w: number, h: number, d: number, m: Material, x = 0, y = 0, z = 0) => {
    const mesh = new Mesh(new BoxGeometry(w, h, d), m);
    mesh.position.set(x, y + h / 2, z);
    return mesh;
  };
  const cyl = (r: number, h: number, m: Material, x = 0, y = 0, z = 0, seg = 28) => {
    const mesh = new Mesh(new CylinderGeometry(r, r, h, seg), m);
    mesh.position.set(x, y + h / 2, z);
    return mesh;
  };
  const addPart = (id: string, x: number, z: number, lift: number, build: (g: Group, mats: MeshStandardMaterial[]) => void) => {
    const g = new Group();
    g.position.set(x, surface, z);
    g.userData.part = id;
    const mats: MeshStandardMaterial[] = [];
    build(g, mats);
    g.traverse((o) => {
      const m = o as Mesh;
      if (m.isMesh) {
        const list = Array.isArray(m.material) ? m.material : [m.material];
        list.forEach((mm) => mats.includes(mm as MeshStandardMaterial) || mats.push(mm as MeshStandardMaterial));
      }
    });
    top.add(g);
    parts.push({ id, group: g, baseY: surface, lift, mats });
  };

  // screw terminals
  addPart('terminals', -1.65, -2.95, 1.25, (g) => {
    for (let k = 0; k < 8; k++) {
      const bx = -2.625 + k * 0.75;
      g.add(box(0.72, 0.62, 0.82, M.blue(), bx, 0, 0));
      g.add(cyl(0.16, 0.05, M.metal(), bx, 0.62, -0.08));
      g.add(box(0.36, 0.26, 0.06, M.dark(), bx, 0.18, 0.41));
    }
  });

  // ESP32-S3 module with shield can
  addPart('wifi', 3.1, -1.55, 2.3, (g) => {
    const canTex = labelTexture(['ESP32-S3', 'WROOM-1', '2.4 GHz'], '#c7ced8', '#3a4250');
    textures.push(canTex);
    g.add(box(1.85, 0.08, 2.55, M.module()));
    const canTop = new MeshStandardMaterial({ map: canTex, roughness: 0.32, metalness: 0.9 });
    const met = M.metal();
    const can = new Mesh(new BoxGeometry(1.6, 0.22, 1.6), [met, met, canTop, met, met, met]);
    can.position.set(0, 0.08 + 0.11, 0.38);
    g.add(can);
    for (let k = 0; k < 5; k++) g.add(box(0.12, 0.012, 0.5, M.gold(), -0.6 + k * 0.3, 0.08, -0.85));
  });

  // STM32 QFP
  addPart('mcu', 0.15, 0.35, 1.9, (g) => {
    const chipTex = labelTexture(['STM32', 'F446RET6', 'MORVEX'], '#17191e', '#9aa3b2');
    textures.push(chipTex);
    const ch = M.chip();
    const topMat = new MeshStandardMaterial({ map: chipTex, roughness: 0.45, metalness: 0.1 });
    const body = new Mesh(new BoxGeometry(1.3, 0.14, 1.3), [ch, ch, topMat, ch, ch, ch]);
    body.position.set(0, 0.08, 0);
    g.add(body);
    const pins = new InstancedMesh(new BoxGeometry(0.035, 0.03, 0.18), M.metal(), 64);
    const o = new Object3D();
    let n = 0;
    for (let side = 0; side < 4; side++) {
      for (let k = 0; k < 16; k++) {
        const t = -0.6 + k * 0.08;
        o.rotation.set(0, side % 2 ? Math.PI / 2 : 0, 0);
        if (side === 0) o.position.set(t, 0.02, 0.73);
        if (side === 1) o.position.set(0.73, 0.02, t);
        if (side === 2) o.position.set(t, 0.02, -0.73);
        if (side === 3) o.position.set(-0.73, 0.02, t);
        o.updateMatrix();
        pins.setMatrixAt(n++, o.matrix);
      }
    }
    g.add(pins);
  });

  addPart('crystal', 1.55, 1.15, 1.45, (g) => {
    g.add(box(0.5, 0.13, 0.24, M.metal()));
  });
  addPart('secure', 1.6, -0.25, 1.65, (g) => {
    g.add(box(0.36, 0.08, 0.36, M.chip()));
  });

  // buck converter: shielded inductor + regulator
  addPart('power', -3.05, 0.15, 1.35, (g) => {
    g.add(box(1.0, 0.55, 1.0, M.dark(), -0.35, 0, 0));
    g.add(box(0.46, 0.09, 0.46, M.chip(), 0.62, 0, 0.05));
  });

  // electrolytic capacitors
  addPart('caps', -3.15, 1.75, 1.7, (g) => {
    for (const x of [-0.45, 0.45]) {
      g.add(cyl(0.38, 0.88, M.sleeve(), x, 0, 0));
      g.add(cyl(0.34, 0.02, M.metal(), x, 0.88, 0));
      g.add(box(0.8, 0.04, 0.8, M.dark(), x, 0, 0));
    }
  });

  addPart('can', -1.25, -1.35, 1.55, (g) => {
    g.add(box(0.5, 0.1, 0.36, M.chip()));
  });

  // status LEDs
  const ledColors = [0xffb020, 0x2f8cff, 0x22e07a, 0xff3b3b];
  const ledMats: MeshStandardMaterial[] = [];
  addPart('leds', 1.45, 3.0, 1.05, (g) => {
    ledColors.forEach((c, k) => {
      const m = new MeshStandardMaterial({ color: c, emissive: new Color(c), emissiveIntensity: 1.2, roughness: 0.3 });
      ledMats.push(m);
      g.add(box(0.2, 0.1, 0.13, m, -0.57 + k * 0.38, 0, 0));
    });
  });

  // debug header 2x5
  addPart('header', 3.55, 2.45, 1.25, (g) => {
    g.add(box(1.32, 0.24, 0.56, M.chip()));
    const gold = M.gold();
    for (let r2 = 0; r2 < 2; r2++) for (let k = 0; k < 5; k++) g.add(cyl(0.045, 0.5, gold, -0.52 + k * 0.26, 0.2, -0.13 + r2 * 0.26, 10));
  });

  addPart('jst', 4.45, 0.7, 1.15, (g) => {
    for (const z of [-0.5, 0.5]) {
      g.add(box(0.5, 0.42, 0.78, M.white(), 0, 0, z));
      g.add(box(0.06, 0.32, 0.6, M.dark(), -0.22, 0.06, z));
    }
  });

  addPart('usb', -4.55, 2.05, 1.05, (g) => {
    g.add(box(0.85, 0.32, 0.72, M.metal()));
    g.add(box(0.06, 0.16, 0.5, M.chip(), -0.44, 0.08, 0));
  });

  // small passives (not pickable)
  const r = rng(3);
  const passive = new Group();
  top.add(passive);
  const capI = new InstancedMesh(new BoxGeometry(0.16, 0.08, 0.09), new MeshStandardMaterial({ color: 0xb08a5a, roughness: 0.6 }), 70);
  const resI = new InstancedMesh(new BoxGeometry(0.16, 0.06, 0.09), new MeshStandardMaterial({ color: 0x111111, roughness: 0.5 }), 50);
  const clusters: [number, number, number][] = [
    [0.15, 0.35, 1.25],
    [-3.0, 0.9, 1.0],
    [3.1, 0.25, 0.9],
    [-1.25, -1.35, 0.7],
    [1.6, -0.25, 0.6],
    [3.5, 1.4, 0.6],
  ];
  const o = new Object3D();
  const place = (inst: InstancedMesh, count: number) => {
    for (let i = 0; i < count; i++) {
      const [cx, cz, rad] = clusters[i % clusters.length];
      const a = r() * Math.PI * 2;
      const d = rad * (0.75 + r() * 0.5);
      const x = cx + Math.cos(a) * d;
      const z = cz + Math.sin(a) * d;
      const hit = FOOT.some((f) => Math.abs(x - f.x) < f.w / 2 + 0.12 && Math.abs(z - f.z) < f.d / 2 + 0.12);
      o.position.set(x, surface + 0.04, z);
      o.rotation.set(0, r() > 0.5 ? Math.PI / 2 : 0, 0);
      o.scale.setScalar(hit ? 0.0001 : 1);
      o.updateMatrix();
      inst.setMatrixAt(i, o.matrix);
    }
    passive.add(inst);
  };
  place(capI, 70);
  place(resI, 50);

  // ---------- interaction ----------
  const ray = new Raycaster();
  const ndc = new Vector2();
  const pickables: Object3D[] = parts.map((p) => p.group);
  let hovered: Part | null = null;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let yaw = -0.42;
  let pitch = 0.1;
  let velYaw = 0;
  let lastInteract = -10;
  let explodeTarget = 0;
  let explode = 0;

  const partOf = (obj: Object3D | null): Part | null => {
    while (obj) {
      if (obj.userData.part) return parts.find((p) => p.id === obj!.userData.part) ?? null;
      obj = obj.parent;
    }
    return null;
  };
  const setHover = (p: Part | null, cx: number, cy: number) => {
    if (hovered !== p) {
      if (hovered) hovered.mats.forEach((m) => !ledMats.includes(m) && m.emissive.setHex(0x000000));
      hovered = p;
      if (hovered) hovered.mats.forEach((m) => !ledMats.includes(m) && m.emissive.setHex(0x0d3a8a));
    }
    canvas.style.cursor = dragging ? 'grabbing' : p ? 'pointer' : 'grab';
    onHover(p ? p.id : null, cx, cy);
  };
  const pick = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(pickables, true)[0];
    setHover(hit ? partOf(hit.object) : null, e.clientX - rect.left, e.clientY - rect.top);
  };
  const onDown = (e: PointerEvent) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    velYaw = 0;
    lastInteract = performance.now() / 1000;
    canvas.setPointerCapture?.(e.pointerId);
    canvas.style.cursor = 'grabbing';
  };
  const onMove = (e: PointerEvent) => {
    if (dragging) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velYaw = dx * 0.008;
      yaw += velYaw;
      pitch = Math.max(-0.15, Math.min(0.85, pitch + dy * 0.005));
      lastInteract = performance.now() / 1000;
      onHover(null, 0, 0);
    } else if (e.pointerType === 'mouse') {
      pick(e);
    }
  };
  const onUp = (e: PointerEvent) => {
    dragging = false;
    canvas.releasePointerCapture?.(e.pointerId);
    if (e.pointerType !== 'mouse') pick(e);
    else canvas.style.cursor = hovered ? 'pointer' : 'grab';
  };
  const onLeave = () => {
    if (!dragging) setHover(null, 0, 0);
  };
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);
  canvas.addEventListener('pointerleave', onLeave);
  canvas.style.cursor = 'grab';

  // ---------- sizing ----------
  const resize = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const vfov = (camera.fov * Math.PI) / 180;
    const fitW = 12.6;
    const fitH = 9.6;
    const dist = Math.max(fitW / camera.aspect / 2 / Math.tan(vfov / 2), fitH / 2 / Math.tan(vfov / 2));
    camera.position.copy(camDir).multiplyScalar(dist);
    camera.lookAt(0, 0.6, 0);
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  // ---------- loop ----------
  let raf = 0;
  let visible = true;
  let prev = performance.now() / 1000;
  const io = new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(frame);
  });
  io.observe(canvas);

  function frame() {
    raf = 0;
    if (!visible || document.hidden) return;
    const t = performance.now() / 1000;
    const dt = Math.min(0.05, t - prev);
    prev = t;

    const idle = !dragging && t - lastInteract > 2.5;
    if (!dragging) {
      yaw += velYaw;
      velYaw *= 0.92;
    }
    const sway = idle && !reducedMotion ? Math.sin(t * 0.35) * 0.22 : 0;
    root.rotation.y += (yaw + sway - root.rotation.y) * Math.min(1, dt * 4);
    root.rotation.x += (pitch - root.rotation.x) * Math.min(1, dt * 4);
    root.position.y = reducedMotion ? 0 : Math.sin(t * 0.9) * 0.06;

    explode += (explodeTarget - explode) * Math.min(1, dt * 6);
    top.position.y = explode * 0.7;
    for (const p of parts) p.group.position.y = p.baseY + explode * p.lift;
    passive.position.y = explode * 0.55;

    if (!reducedMotion) {
      ledMats[1].emissiveIntensity = Math.random() < 0.08 ? 0.2 : 1.4;
      ledMats[2].emissiveIntensity = Math.sin(t * Math.PI * 2) > 0 ? 1.6 : 0.15;
    }
    ledMats[3].emissiveIntensity = 0.12;

    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }
  const onVis = () => {
    if (!document.hidden && visible && !raf) {
      prev = performance.now() / 1000;
      raf = requestAnimationFrame(frame);
    }
  };
  document.addEventListener('visibilitychange', onVis);
  raf = requestAnimationFrame(frame);

  return {
    setExplode(p: number) {
      explodeTarget = Math.max(0, Math.min(1, p));
      if (!raf && visible) raf = requestAnimationFrame(frame);
    },
    dispose() {
      cancelAnimationFrame(raf);
      raf = 0;
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      canvas.removeEventListener('pointerleave', onLeave);
      scene.traverse((obj) => {
        const m = obj as Mesh;
        if (m.isMesh) {
          m.geometry.dispose();
          (Array.isArray(m.material) ? m.material : [m.material]).forEach((mm) => mm.dispose());
        }
      });
      textures.forEach((x) => x.dispose());
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
