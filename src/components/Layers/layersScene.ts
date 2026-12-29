// three.js scene for the "three layers" section.
// Loaded with a dynamic import only when the section is near the viewport.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export type LayersScene = {
  setProgress: (p: number) => void;
  setPointer: (x: number, y: number) => void;
  setActive: (on: boolean) => void;
  resize: () => void;
  dispose: () => void;
};

const W = 1024;
const H = 704;
const R = 44; // corner radius in texture pixels

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function makeCanvas(draw: (c: CanvasRenderingContext2D) => void, font: string) {
  const cv = document.createElement("canvas");
  cv.width = W;
  cv.height = H;
  const c = cv.getContext("2d")!;
  c.save();
  roundRect(c, 0, 0, W, H, R);
  c.clip();
  c.font = `600 40px ${font}`;
  draw(c);
  c.restore();
  return cv;
}

// Layer 1: wireframe
function drawWire(c: CanvasRenderingContext2D, font: string) {
  c.fillStyle = "#EEF0F3";
  c.fillRect(0, 0, W, H);
  c.strokeStyle = "#A9B0BA";
  c.lineWidth = 3;
  c.setLineDash([14, 10]);
  roundRect(c, 64, 60, 896, 72, 14); c.stroke();
  roundRect(c, 64, 176, 520, 300, 18); c.stroke();
  c.beginPath(); c.moveTo(64, 176); c.lineTo(584, 476); c.moveTo(584, 176); c.lineTo(64, 476); c.stroke();
  roundRect(c, 624, 176, 336, 60, 12); c.stroke();
  roundRect(c, 624, 256, 336, 60, 12); c.stroke();
  roundRect(c, 624, 336, 336, 60, 12); c.stroke();
  roundRect(c, 64, 524, 240, 84, 42); c.stroke();
  c.setLineDash([]);
  c.fillStyle = "#9AA1AB";
  c.font = `500 26px ${font}`;
  c.fillText("Header", 92, 106);
  c.fillText("Image", 280, 334);
  c.fillText("Field", 650, 214);
  c.fillText("Field", 650, 294);
  c.fillText("Field", 650, 374);
  c.fillText("Button", 140, 576);
  // redline spacing marks
  c.strokeStyle = "#FF4F2E"; c.fillStyle = "#FF4F2E"; c.lineWidth = 2.5;
  c.beginPath(); c.moveTo(0, 156); c.lineTo(64, 156); c.stroke();
  c.font = `500 22px ${font}`;
  c.fillText("64", 18, 148);
  c.beginPath(); c.moveTo(604, 176); c.lineTo(604, 476); c.stroke();
  c.fillText("24", 596, 512);
}

// Layer 2: layout and type
function drawLayout(c: CanvasRenderingContext2D, font: string) {
  c.fillStyle = "#FFFFFF";
  c.fillRect(0, 0, W, H);
  c.fillStyle = "#14161A";
  c.font = `700 34px ${font}`;
  c.fillText("Northwind", 64, 108);
  c.fillStyle = "#6B7280";
  c.font = `500 24px ${font}`;
  ["Work", "Studio", "Contact"].forEach((t, i) => c.fillText(t, 640 + i * 112, 106));
  c.fillStyle = "#E5E7EB";
  roundRect(c, 64, 176, 520, 300, 18); c.fill();
  c.fillStyle = "#14161A";
  c.font = `700 46px ${font}`;
  c.fillText("Tell us about", 624, 230);
  c.fillText("your project", 624, 284);
  c.fillStyle = "#6B7280";
  c.font = `500 24px ${font}`;
  c.fillText("We reply within one day.", 624, 330);
  c.strokeStyle = "#D1D5DB"; c.lineWidth = 2;
  roundRect(c, 624, 364, 336, 60, 12); c.stroke();
  c.fillStyle = "#9CA3AF"; c.fillText("Your name", 646, 402);
  c.fillStyle = "#14161A";
  roundRect(c, 64, 524, 240, 84, 42); c.fill();
  c.fillStyle = "#FFFFFF"; c.font = `600 28px ${font}`;
  c.fillText("Book a call", 108, 576);
}

// Layer 3: finished visual
function drawVisual(c: CanvasRenderingContext2D, font: string) {
  const bg = c.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#FFFFFF"); bg.addColorStop(1, "#EEF1FF");
  c.fillStyle = bg; c.fillRect(0, 0, W, H);
  c.fillStyle = "#2F55FF";
  c.beginPath(); c.arc(80, 98, 12, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#14161A"; c.font = `700 34px ${font}`;
  c.fillText("Northwind", 104, 110);
  c.fillStyle = "#4B5563"; c.font = `500 24px ${font}`;
  ["Work", "Studio", "Contact"].forEach((t, i) => c.fillText(t, 640 + i * 112, 106));
  const img = c.createLinearGradient(64, 176, 584, 476);
  img.addColorStop(0, "#FF8A5C"); img.addColorStop(0.5, "#C9406C"); img.addColorStop(1, "#2F55FF");
  c.fillStyle = img; roundRect(c, 64, 176, 520, 300, 18); c.fill();
  c.fillStyle = "rgba(255,255,255,.92)";
  roundRect(c, 92, 396, 220, 52, 26); c.fill();
  c.fillStyle = "#14161A"; c.font = `600 22px ${font}`;
  c.fillText("Brand film · 2026", 114, 430);
  c.fillStyle = "#2F55FF"; c.font = `600 22px ${font}`;
  c.fillText("Step 1 of 2", 624, 196);
  c.fillStyle = "#14161A"; c.font = `700 46px ${font}`;
  c.fillText("Tell us about", 624, 250);
  c.fillText("your project", 624, 304);
  c.fillStyle = "#FFFFFF";
  roundRect(c, 624, 344, 336, 60, 12); c.fill();
  c.strokeStyle = "#2F55FF"; c.lineWidth = 3; roundRect(c, 624, 344, 336, 60, 12); c.stroke();
  c.fillStyle = "#14161A"; c.font = `500 24px ${font}`; c.fillText("Aarav Mehta", 646, 382);
  [["Website", true], ["Brand film", false]].forEach(([t, on], i) => {
    const x = 624 + i * 168;
    c.fillStyle = on ? "#14161A" : "#FFFFFF";
    roundRect(c, x, 428, 152, 52, 26); c.fill();
    if (!on) { c.strokeStyle = "#D1D5DB"; c.lineWidth = 2; roundRect(c, x, 428, 152, 52, 26); c.stroke(); }
    c.fillStyle = on ? "#FFFFFF" : "#14161A"; c.font = `600 22px ${font}`;
    c.fillText(t as string, x + 26, 462);
  });
  c.shadowColor = "rgba(47,85,255,.45)"; c.shadowBlur = 30; c.shadowOffsetY = 12;
  c.fillStyle = "#2F55FF"; roundRect(c, 64, 524, 240, 84, 42); c.fill();
  c.shadowColor = "transparent";
  c.fillStyle = "#FFFFFF"; c.font = `600 28px ${font}`;
  c.fillText("Book a call", 108, 576);
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const seg = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));

export function createLayersScene(host: HTMLElement, font: string): LayersScene {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.9;

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 11);

  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(3, 5, 6);
  scene.add(key);

  const pw = 4.0;
  const ph = (pw * H) / W;
  const depth = 0.09;
  const body = new RoundedBoxGeometry(pw, ph, depth, 4, 0.17);
  const face = new THREE.PlaneGeometry(pw * 0.985, ph * 0.985);

  const draws = [drawWire, drawLayout, drawVisual];
  const bodyColors = [0xd9dde3, 0xf2f2f2, 0xffffff];
  const textures: THREE.Texture[] = [];
  const materials: THREE.Material[] = [];

  const rig = new THREE.Group();
  scene.add(rig);
  const layers = draws.map((draw, i) => {
    const tex = new THREE.CanvasTexture(makeCanvas((c) => draw(c, font), font));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    textures.push(tex);
    const bm = new THREE.MeshPhysicalMaterial({
      color: bodyColors[i],
      roughness: 0.35,
      clearcoat: 1,
      clearcoatRoughness: 0.2,
      transparent: i === 0,
      opacity: i === 0 ? 0.96 : 1,
    });
    const fm = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false });
    materials.push(bm, fm);
    const g = new THREE.Group();
    const b = new THREE.Mesh(body, bm);
    const f = new THREE.Mesh(face, fm);
    f.position.z = depth / 2 + 0.002;
    g.add(b, f);
    rig.add(g);
    return g;
  });

  // Soft contact shadow under the stack
  const shadowTex = (() => {
    const cv = document.createElement("canvas");
    cv.width = cv.height = 128;
    const c = cv.getContext("2d")!;
    const gr = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, "rgba(20,22,26,.35)");
    gr.addColorStop(1, "rgba(20,22,26,0)");
    c.fillStyle = gr;
    c.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(cv);
  })();
  textures.push(shadowTex);
  const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false });
  materials.push(shadowMat);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(6, 3), shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -2.6;
  scene.add(shadow);

  let progress = 0;
  let px = 0, py = 0, sx = 0, sy = 0;
  let active = false;
  let narrow = false;
  const timer = new THREE.Timer();
  timer.connect(document);

  const render = () => {
    timer.update();
    const t = timer.getElapsed();
    sx += (px - sx) * 0.06;
    sy += (py - sy) * 0.06;

    const p = progress;
    const split = ease(seg(p, 0.08, 0.42)) * (1 - ease(seg(p, 0.7, 0.9)));
    const turn = ease(seg(p, 0.0, 0.45));
    const face = ease(seg(p, 0.62, 0.92));
    const gap = narrow ? 1.05 : 1.25;

    layers.forEach((g, i) => {
      const off = i - 1; // -1 wire, 0 layout, 1 visual
      g.position.y = off * gap * split;
      g.position.z = off * 0.12 * (1 - split) + off * 0.6 * split;
      g.position.x = off * (narrow ? 0.15 : 0.35) * split;
    });

    rig.rotation.x = THREE.MathUtils.lerp(-1.05, -0.5, turn) * (1 - face) + sy * 0.08;
    rig.rotation.y = THREE.MathUtils.lerp(0.75, 0.45, turn) * (1 - face) + sx * 0.12;
    rig.rotation.z = THREE.MathUtils.lerp(0.35, 0.12, turn) * (1 - face);
    rig.position.y = Math.sin(t * 0.9) * 0.06;
    const s = narrow ? 1.05 : 1.12;
    rig.scale.setScalar(s * (0.92 + 0.08 * face));
    shadow.material.opacity = 0.9 - split * 0.5;

    renderer.render(scene, camera);
  };

  const resize = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    narrow = w < 560;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (!active) render();
  };
  resize();
  render();

  return {
    setProgress: (p) => {
      progress = p;
      if (!active) render();
    },
    setPointer: (x, y) => {
      px = x;
      py = y;
    },
    setActive: (on) => {
      if (on === active) return;
      active = on;
      renderer.setAnimationLoop(on ? render : null);
    },
    resize,
    dispose: () => {
      renderer.setAnimationLoop(null);
      timer.dispose();
      body.dispose();
      face.dispose();
      shadow.geometry.dispose();
      textures.forEach((t) => t.dispose());
      materials.forEach((m) => m.dispose());
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
