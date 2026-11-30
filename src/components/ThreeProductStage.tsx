import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RotateCcw, SlidersHorizontal, ChevronDown, ChevronUp } from 'lucide-react';
import { ThreeModelType } from '../data/products';

export type ThreeFinishId = 'midnight' | 'titanium' | 'obsidian';

interface ThreeProductStageProps {
  modelType: ThreeModelType;
  finish?: ThreeFinishId;
  onFinishChange?: (finish: ThreeFinishId) => void;
  fallbackImage?: string;
  heightClass?: string;
  showDock?: boolean;
  initialExploded?: number;
  interactive?: boolean;
  caption?: string;
}

const FINISH_PALETTES: Record<
  ThreeFinishId,
  { shell: number; metal: number; cushion: number; accent: number; metalness: number; roughness: number }
> = {
  midnight: {
    shell: 0x111726,
    metal: 0x3b4459,
    cushion: 0x161b26,
    accent: 0x00a9ff,
    metalness: 0.78,
    roughness: 0.28,
  },
  titanium: {
    shell: 0x8b95a6,
    metal: 0xc2cad6,
    cushion: 0x202634,
    accent: 0x00a9ff,
    metalness: 0.92,
    roughness: 0.2,
  },
  obsidian: {
    shell: 0x1c2130,
    metal: 0x5c6478,
    cushion: 0x12151f,
    accent: 0x6b5bff,
    metalness: 0.72,
    roughness: 0.34,
  },
};

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createBrushedBumpTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y++) {
      const shade = 115 + Math.floor((Math.sin(y * 1.7) * 0.5 + 0.5) * 26);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, 256, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

function createWattageDisplayTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#070b14';
    ctx.fillRect(0, 0, 512, 320);

    ctx.strokeStyle = 'rgba(0, 169, 255, 0.28)';
    ctx.lineWidth = 3;
    ctx.strokeRect(18, 18, 476, 284);

    ctx.fillStyle = '#00A9FF';
    ctx.font = '600 22px monospace';
    ctx.fillText('PRAXORIQ GaN-V LIVE OUTPUT', 42, 68);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 108px sans-serif';
    ctx.fillText('140W', 42, 198);

    ctx.fillStyle = '#B3BAC6';
    ctx.font = '500 24px monospace';
    ctx.fillText('C1 100W   C2 40W   34.2 C', 42, 264);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 14, 128, 128, 120);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
    grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.22)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  return new THREE.CanvasTexture(canvas);
}

interface ExplodablePart {
  object: THREE.Object3D;
  restPos: THREE.Vector3;
  explodeOffset: THREE.Vector3;
}

interface BuiltModel {
  root: THREE.Group;
  shellMaterials: THREE.MeshPhysicalMaterial[];
  metalMaterials: THREE.MeshPhysicalMaterial[];
  accentMaterials: THREE.MeshStandardMaterial[];
  explodable: ExplodablePart[];
}

function buildHeadphonesModel(bumpMap: THREE.CanvasTexture): BuiltModel {
  const root = new THREE.Group();
  const shellMaterials: THREE.MeshPhysicalMaterial[] = [];
  const metalMaterials: THREE.MeshPhysicalMaterial[] = [];
  const accentMaterials: THREE.MeshStandardMaterial[] = [];
  const explodable: ExplodablePart[] = [];
  const palette = FINISH_PALETTES.midnight;

  const shellMat = new THREE.MeshPhysicalMaterial({
    color: palette.shell,
    metalness: palette.metalness,
    roughness: palette.roughness,
    clearcoat: 0.35,
    clearcoatRoughness: 0.25,
    bumpMap,
    bumpScale: 0.008,
  });
  shellMaterials.push(shellMat);

  const metalMat = new THREE.MeshPhysicalMaterial({
    color: palette.metal,
    metalness: 0.92,
    roughness: 0.18,
    bumpMap,
    bumpScale: 0.012,
  });
  metalMaterials.push(metalMat);

  const cushionMat = new THREE.MeshStandardMaterial({
    color: palette.cushion,
    metalness: 0.05,
    roughness: 0.78,
  });

  const driverMat = new THREE.MeshStandardMaterial({
    color: 0x263147,
    metalness: 0.85,
    roughness: 0.22,
  });

  const accentMat = new THREE.MeshStandardMaterial({
    color: palette.accent,
    emissive: palette.accent,
    emissiveIntensity: 0.85,
    metalness: 0.3,
    roughness: 0.2,
  });
  accentMaterials.push(accentMat);

  const archPoints: THREE.Vector3[] = [];
  for (let i = 0; i <= 32; i++) {
    const t = i / 32;
    const angle = Math.PI * (0.08 + t * 0.84);
    archPoints.push(new THREE.Vector3(Math.cos(angle) * 1.18, Math.sin(angle) * 1.24 + 0.36, 0));
  }
  const archCurve = new THREE.CatmullRomCurve3(archPoints);
  const headbandMesh = new THREE.Mesh(new THREE.TubeGeometry(archCurve, 40, 0.115, 16, false), shellMat);
  headbandMesh.castShadow = true;
  root.add(headbandMesh);

  const innerCurve = new THREE.CatmullRomCurve3(
    archPoints.slice(5, 28).map((p) => new THREE.Vector3(p.x * 0.92, p.y - 0.09, 0)),
  );
  const innerPad = new THREE.Mesh(new THREE.TubeGeometry(innerCurve, 28, 0.09, 12, false), cushionMat);
  root.add(innerPad);
  explodable.push(
    { object: headbandMesh, restPos: headbandMesh.position.clone(), explodeOffset: new THREE.Vector3(0, 0.36, 0) },
    { object: innerPad, restPos: innerPad.position.clone(), explodeOffset: new THREE.Vector3(0, 0.18, 0) },
  );

  for (const side of [-1, 1]) {
    const slider = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.42, 16), metalMat);
    slider.position.set(side * 1.14, 0.46, 0);
    slider.rotation.z = side * 0.12;
    root.add(slider);

    const yoke = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.045, 14, 32, Math.PI * 0.92), metalMat);
    yoke.position.set(side * 1.05, -0.08, 0);
    yoke.rotation.y = Math.PI / 2;
    yoke.rotation.x = Math.PI * 0.04;
    root.add(yoke);
    explodable.push({
      object: yoke,
      restPos: yoke.position.clone(),
      explodeOffset: new THREE.Vector3(side * 0.25, 0.06, 0),
    });

    const cupGroup = new THREE.Group();
    cupGroup.position.set(side * 0.98, -0.26, 0);
    cupGroup.rotation.z = side * -0.14;
    root.add(cupGroup);

    const outerShell = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.62, 0.32, 36), shellMat);
    outerShell.rotation.z = Math.PI / 2;
    outerShell.position.x = side * 0.14;
    outerShell.castShadow = true;
    cupGroup.add(outerShell);

    const capDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.51, 0.08, 36), metalMat);
    capDisc.rotation.z = Math.PI / 2;
    capDisc.position.x = side * 0.31;
    cupGroup.add(capDisc);

    const glowRing = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.022, 12, 48), accentMat);
    glowRing.rotation.y = Math.PI / 2;
    glowRing.position.x = side * 0.33;
    cupGroup.add(glowRing);

    const driverCore = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.06, 28), driverMat);
    driverCore.rotation.z = Math.PI / 2;
    driverCore.position.x = side * -0.02;
    cupGroup.add(driverCore);

    const driverCoil = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.028, 12, 32), accentMat);
    driverCoil.rotation.y = Math.PI / 2;
    driverCoil.position.x = side * -0.05;
    cupGroup.add(driverCoil);

    const cushion = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.16, 18, 36), cushionMat);
    cushion.rotation.y = Math.PI / 2;
    cushion.scale.set(1.12, 1.0, 0.92);
    cushion.position.x = side * -0.16;
    cupGroup.add(cushion);

    if (side === 1) {
      const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.1, 24), metalMat);
      dial.position.set(0.18, -0.46, 0.22);
      dial.rotation.x = Math.PI / 2;
      cupGroup.add(dial);
    }

    explodable.push(
      { object: outerShell, restPos: outerShell.position.clone(), explodeOffset: new THREE.Vector3(side * 0.48, 0, 0) },
      { object: capDisc, restPos: capDisc.position.clone(), explodeOffset: new THREE.Vector3(side * 0.82, 0, 0) },
      { object: glowRing, restPos: glowRing.position.clone(), explodeOffset: new THREE.Vector3(side * 0.92, 0, 0) },
      { object: driverCore, restPos: driverCore.position.clone(), explodeOffset: new THREE.Vector3(side * 0.18, 0, 0) },
      { object: driverCoil, restPos: driverCoil.position.clone(), explodeOffset: new THREE.Vector3(side * 0.08, 0, 0) },
      { object: cushion, restPos: cushion.position.clone(), explodeOffset: new THREE.Vector3(side * -0.26, 0, 0) },
    );
  }

  root.position.y = -0.14;
  root.rotation.y = -0.35;
  return { root, shellMaterials, metalMaterials, accentMaterials, explodable };
}

function buildGanHubModel(bumpMap: THREE.CanvasTexture): BuiltModel {
  const root = new THREE.Group();
  const shellMaterials: THREE.MeshPhysicalMaterial[] = [];
  const metalMaterials: THREE.MeshPhysicalMaterial[] = [];
  const accentMaterials: THREE.MeshStandardMaterial[] = [];
  const explodable: ExplodablePart[] = [];
  const palette = FINISH_PALETTES.midnight;

  const shellMat = new THREE.MeshPhysicalMaterial({
    color: palette.shell,
    metalness: 0.85,
    roughness: 0.25,
    bumpMap,
    bumpScale: 0.01,
  });
  shellMaterials.push(shellMat);

  const metalMat = new THREE.MeshPhysicalMaterial({
    color: palette.metal,
    metalness: 0.95,
    roughness: 0.16,
  });
  metalMaterials.push(metalMat);

  const accentMat = new THREE.MeshStandardMaterial({
    color: palette.accent,
    emissive: palette.accent,
    emissiveIntensity: 0.8,
    metalness: 0.3,
    roughness: 0.2,
  });
  accentMaterials.push(accentMat);

  const screenTex = createWattageDisplayTexture();
  const screenMat = new THREE.MeshStandardMaterial({
    map: screenTex,
    emissiveMap: screenTex,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.55,
    roughness: 0.12,
    metalness: 0.1,
  });

  const shape = new THREE.Shape();
  const w = 1.65;
  const h = 1.1;
  const r = 0.14;
  shape.moveTo(-w / 2 + r, -h / 2);
  shape.lineTo(w / 2 - r, -h / 2);
  shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  shape.lineTo(w / 2, h / 2 - r);
  shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  shape.lineTo(-w / 2 + r, h / 2);
  shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  shape.lineTo(-w / 2, -h / 2 + r);
  shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);

  const bodyGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 1.5,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.06,
    bevelSegments: 4,
  });
  bodyGeo.center();
  const mainBody = new THREE.Mesh(bodyGeo, shellMat);
  mainBody.castShadow = true;
  root.add(mainBody);

  const copperMat = new THREE.MeshStandardMaterial({
    color: 0xb87333,
    metalness: 0.9,
    roughness: 0.24,
  });
  const vaporPlate = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.14, 1.32), copperMat);
  vaporPlate.position.set(0, 0.52, 0);
  root.add(vaporPlate);
  explodable.push({
    object: vaporPlate,
    restPos: vaporPlate.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0.65, 0),
  });

  const displayPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.66), screenMat);
  displayPlane.position.set(0.24, 0, 0.82);
  root.add(displayPlane);
  explodable.push({
    object: displayPlane,
    restPos: displayPlane.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0, 0.52),
  });

  const portGroup = new THREE.Group();
  portGroup.position.set(-0.48, 0, 0.81);
  root.add(portGroup);
  for (let i = 0; i < 4; i++) {
    const portOuter = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.095, 0.04), metalMat);
    portOuter.position.y = 0.32 - i * 0.21;
    portGroup.add(portOuter);
    const portInner = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.048, 0.05), accentMat);
    portInner.position.y = 0.32 - i * 0.21;
    portGroup.add(portInner);
  }
  explodable.push({
    object: portGroup,
    restPos: portGroup.position.clone(),
    explodeOffset: new THREE.Vector3(-0.18, 0, 0.35),
  });

  const topBezel = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.05, 1.58), metalMat);
  topBezel.position.set(0, 0.61, 0);
  root.add(topBezel);
  explodable.push({
    object: topBezel,
    restPos: topBezel.position.clone(),
    explodeOffset: new THREE.Vector3(0, 1.05, 0),
  });

  for (const fx of [-0.6, 0.6]) {
    for (const fz of [-0.55, 0.55]) {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.06, 16), metalMat);
      foot.position.set(fx, -0.62, fz);
      root.add(foot);
    }
  }

  root.rotation.y = -0.45;
  return { root, shellMaterials, metalMaterials, accentMaterials, explodable };
}

function buildEarbudsModel(bumpMap: THREE.CanvasTexture): BuiltModel {
  const root = new THREE.Group();
  const shellMaterials: THREE.MeshPhysicalMaterial[] = [];
  const metalMaterials: THREE.MeshPhysicalMaterial[] = [];
  const accentMaterials: THREE.MeshStandardMaterial[] = [];
  const explodable: ExplodablePart[] = [];
  const palette = FINISH_PALETTES.midnight;

  const shellMat = new THREE.MeshPhysicalMaterial({
    color: palette.shell,
    metalness: 0.78,
    roughness: 0.26,
    bumpMap,
    bumpScale: 0.01,
  });
  shellMaterials.push(shellMat);

  const metalMat = new THREE.MeshPhysicalMaterial({
    color: 0x9aa3b2,
    metalness: 0.94,
    roughness: 0.18,
    bumpMap,
    bumpScale: 0.015,
  });
  metalMaterials.push(metalMat);

  const accentMat = new THREE.MeshStandardMaterial({
    color: palette.accent,
    emissive: palette.accent,
    emissiveIntensity: 1.0,
    metalness: 0.2,
    roughness: 0.2,
  });
  accentMaterials.push(accentMat);

  const caseBase = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.62, 1.05), metalMat);
  caseBase.position.set(-0.32, -0.35, -0.15);
  root.add(caseBase);

  const caseLid = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.24, 1.05), metalMat);
  caseLid.position.set(-0.32, 0.36, -0.62);
  caseLid.rotation.x = -1.18;
  root.add(caseLid);
  explodable.push({
    object: caseLid,
    restPos: caseLid.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0.45, -0.25),
  });

  const ledSlit = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.045, 0.03), accentMat);
  ledSlit.position.set(-0.32, -0.16, 0.38);
  root.add(ledSlit);

  const tipMat = new THREE.MeshStandardMaterial({ color: 0x181c24, roughness: 0.82, metalness: 0.05 });
  for (let i = 0; i < 2; i++) {
    const bud = new THREE.Group();
    bud.position.set(0.86 + i * 0.48, -0.34, 0.35 - i * 0.46);
    bud.rotation.y = i === 0 ? -0.5 : 0.7;
    root.add(bud);

    const body = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 24), shellMat);
    body.scale.set(1.15, 0.92, 0.9);
    bud.add(body);

    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 0.22, 16), tipMat);
    nozzle.position.set(-0.22, -0.05, 0.08);
    nozzle.rotation.z = Math.PI / 2.2;
    bud.add(nozzle);

    const faceRing = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.018, 10, 24), accentMat);
    faceRing.position.set(0.14, 0.04, 0.14);
    faceRing.rotation.y = 0.6;
    bud.add(faceRing);

    explodable.push({
      object: bud,
      restPos: bud.position.clone(),
      explodeOffset: new THREE.Vector3(0.28 * (i + 1), 0.35 + i * 0.12, 0.15),
    });
  }

  root.rotation.y = -0.25;
  return { root, shellMaterials, metalMaterials, accentMaterials, explodable };
}

export const ThreeProductStage: React.FC<ThreeProductStageProps> = ({
  modelType,
  finish = 'midnight',
  onFinishChange,
  fallbackImage,
  heightClass = 'h-[420px] lg:h-[500px]',
  showDock = true,
  initialExploded = 0,
  interactive = true,
  caption,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [exploded, setExploded] = useState(initialExploded);
  const [dockOpen, setDockOpen] = useState(true);
  const [webglFailed, setWebglFailed] = useState(false);

  const finishRef = useRef<ThreeFinishId>(finish);
  const explodedRef = useRef<number>(exploded);
  const requestRenderRef = useRef<(() => void) | null>(null);
  const resetViewRef = useRef<(() => void) | null>(null);
  const builtModelRef = useRef<BuiltModel | null>(null);

  useEffect(() => {
    finishRef.current = finish;
    const built = builtModelRef.current;
    if (built) {
      const p = FINISH_PALETTES[finish];
      built.shellMaterials.forEach((m) => {
        m.color.setHex(p.shell);
        m.metalness = p.metalness;
        m.roughness = p.roughness;
      });
      built.metalMaterials.forEach((m) => m.color.setHex(p.metal));
      built.accentMaterials.forEach((m) => {
        m.color.setHex(p.accent);
        m.emissive.setHex(p.accent);
      });
      requestRenderRef.current?.();
    }
  }, [finish]);

  useEffect(() => {
    explodedRef.current = exploded;
    requestRenderRef.current?.();
  }, [exploded]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        preserveDrawingBuffer: isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 300);
    renderer.setSize(width, height, false);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 60);
    const defaultCamPos =
      modelType === 'headphones'
        ? new THREE.Vector3(0.42, 0.36, 6.7)
        : modelType === 'gan-hub'
          ? new THREE.Vector3(2.65, 1.45, 4.35)
          : new THREE.Vector3(0.65, 1.4, 4.6);
    camera.position.copy(defaultCamPos);

    scene.add(new THREE.HemisphereLight(0xcce6ff, 0x0b0f1a, 0.85));

    const keyLight = new THREE.DirectionalLight(0xfff5e8, 1.8);
    keyLight.position.set(4, 6, 5);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const electricRim = new THREE.PointLight(0x00a9ff, 12, 14);
    electricRim.position.set(-3.2, 1.8, -2.5);
    scene.add(electricRim);

    const violetRim = new THREE.PointLight(0x6b5bff, 10, 14);
    violetRim.position.set(3.4, -0.8, -2.2);
    scene.add(violetRim);

    const contactShadowTex = createContactShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.CircleGeometry(2.15, 48),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.55,
      }),
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.25;
    scene.add(shadowPlane);

    const bumpMap = createBrushedBumpTexture();
    const built =
      modelType === 'headphones'
        ? buildHeadphonesModel(bumpMap)
        : modelType === 'gan-hub'
          ? buildGanHubModel(bumpMap)
          : buildEarbudsModel(bumpMap);
    builtModelRef.current = built;
    scene.add(built.root);

    const initialPal = FINISH_PALETTES[finishRef.current];
    built.shellMaterials.forEach((m) => {
      m.color.setHex(initialPal.shell);
      m.metalness = initialPal.metalness;
      m.roughness = initialPal.roughness;
    });
    built.metalMaterials.forEach((m) => m.color.setHex(initialPal.metal));
    built.accentMaterials.forEach((m) => {
      m.color.setHex(initialPal.accent);
      m.emissive.setHex(initialPal.accent);
    });

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = interactive;
    controls.enableRotate = interactive;
    controls.minDistance = 3.0;
    controls.maxDistance = 9.5;
    controls.target.set(0, modelType === 'headphones' ? 0.06 : 0, 0);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.autoRotate = !isSoftwareGl && !prefersReducedMotion;
    controls.autoRotateSpeed = 0.75;

    let currentExplode = explodedRef.current;
    let frameId = 0;
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;
    const startTimeMs = performance.now();
    let lastTimeMs = startTimeMs;

    const applyExplode = (value: number) => {
      for (const item of built.explodable) {
        item.object.position.copy(item.restPos).addScaledVector(item.explodeOffset, value);
      }
    };

    const drawImmediate = () => {
      if (disposed) return;
      currentExplode = explodedRef.current;
      applyExplode(currentExplode);
      controls.update();
      renderer.render(scene, camera);
    };

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    };

    const requestRender = () => {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = window.requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        drawImmediate();
        const done = () => {
          renderBusy = false;
          if (renderDirty && !disposed) requestRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    };

    requestRenderRef.current = requestRender;
    resetViewRef.current = () => {
      camera.position.copy(defaultCamPos);
      controls.target.set(0, modelType === 'headphones' ? 0.06 : 0, 0);
      controls.update();
      setExploded(0);
      drawImmediate();
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    if (isSoftwareGl || prefersReducedMotion) {
      controls.addEventListener('change', requestRender);
      drawImmediate();
    } else {
      renderer.compile(scene, camera);
      const tick = () => {
        if (disposed) return;
        const now = performance.now();
        const delta = Math.min((now - lastTimeMs) / 1000, 0.05);
        lastTimeMs = now;
        const elapsed = (now - startTimeMs) / 1000;
        currentExplode = THREE.MathUtils.damp(currentExplode, explodedRef.current, 6, delta);
        applyExplode(currentExplode);
        built.root.position.y = (modelType === 'headphones' ? -0.14 : 0) + Math.sin(elapsed * 1.15) * 0.05;
        controls.update();
        renderer.render(scene, camera);
        frameId = window.requestAnimationFrame(tick);
      };
      tick();
    }

    let lastWidth = width;
    let lastHeight = height;
    let resizeRafId = 0;

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (!entry) return;
      const w = Math.max(Math.round(entry.contentRect.width), 280);
      const h = Math.max(Math.round(entry.contentRect.height), 280);
      if (w === lastWidth && h === lastHeight) return;
      lastWidth = w;
      lastHeight = h;

      if (resizeRafId) window.cancelAnimationFrame(resizeRafId);
      resizeRafId = window.requestAnimationFrame(() => {
        resizeRafId = 0;
        if (disposed) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        if (isSoftwareGl || prefersReducedMotion) {
          drawImmediate();
        }
      });
    });
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.cancelAnimationFrame(resizeRafId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      envRT.dispose();
      bumpMap.dispose();
      contactShadowTex.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
      builtModelRef.current = null;
    };
  }, [modelType, interactive]);

  if (webglFailed && fallbackImage) {
    return (
      <div className={`relative w-full ${heightClass} overflow-hidden rounded-2xl border border-white/10 bg-[#121827]`}>
        <img
          src={fallbackImage}
          alt={caption || 'Praxoriq 3D hardware studio view'}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      data-testid="three-product-stage"
      data-model={modelType}
      data-finish={finish}
      className={`relative w-full ${heightClass} overflow-hidden rounded-2xl border border-white/10 bg-[#0D1322]`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(55% 55% at 50% 45%, rgba(0, 169, 255, 0.14) 0%, rgba(107, 91, 255, 0.08) 45%, rgba(11, 15, 26, 0) 78%)',
        }}
      />

      <div ref={containerRef} className="relative z-10 h-full w-full cursor-grab active:cursor-grabbing" />

      {caption && (
        <div className="pointer-events-none absolute left-4 top-4 z-20 text-xs font-medium tracking-wide text-[#B3BAC6]">
          <span>{caption}</span>
          <span className="mx-2 text-white/30">·</span>
          <span className="text-[#00A9FF]">Drag to orbit 360°</span>
        </div>
      )}

      {showDock && (
        <div className="absolute bottom-3 left-1/2 z-20 w-[min(92%,520px)] -translate-x-1/2">
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setDockOpen((v) => !v)}
              aria-expanded={dockOpen}
              className="mb-1.5 inline-flex items-center gap-1.5 rounded-t-lg border border-b-0 border-white/15 bg-[#0B0F1A]/95 px-3 py-1 text-xs font-medium text-[#B3BAC6] transition-colors hover:text-white whitespace-nowrap"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#00A9FF]" />
              <span>{dockOpen ? 'Hide 3D Controls' : 'Show 3D Controls'}</span>
              {dockOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
            </button>
          </div>

          {dockOpen && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#0B0F1A]/95 px-4 py-2.5 text-xs text-white shadow-xl">
              <div className="flex items-center gap-2">
                <span className="text-[#B3BAC6]">Finish</span>
                {(['midnight', 'titanium', 'obsidian'] as ThreeFinishId[]).map((id) => {
                  const active = finish === id;
                  const swatchColor =
                    id === 'midnight' ? '#141B2D' : id === 'titanium' ? '#9BA4B5' : '#323A4F';
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-label={`Select ${id} finish`}
                      aria-pressed={active}
                      onClick={() => onFinishChange?.(id)}
                      className={`h-5 w-5 rounded-full border transition-transform ${
                        active
                          ? 'scale-110 border-[#00A9FF] ring-2 ring-[#00A9FF]/40'
                          : 'border-white/30 hover:scale-105'
                      }`}
                      style={{ backgroundColor: swatchColor }}
                    />
                  );
                })}
              </div>

              <label className="flex min-w-[140px] flex-1 items-center gap-2.5">
                <span className="whitespace-nowrap text-[#B3BAC6]">Explode</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={exploded}
                  onChange={(e) => setExploded(parseFloat(e.target.value))}
                  aria-label="Exploded view separation"
                  className="h-1.5 flex-1 cursor-pointer accent-[#00A9FF]"
                />
                <span className="w-8 text-right font-mono tabular-nums text-[#00A9FF]">
                  {Math.round(exploded * 100)}%
                </span>
              </label>

              <button
                type="button"
                onClick={() => resetViewRef.current?.()}
                aria-label="Reset 3D camera"
                className="inline-flex items-center gap-1 rounded-md border border-white/15 px-2.5 py-1 text-xs font-medium text-[#B3BAC6] transition-colors hover:border-[#00A9FF] hover:text-white whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ThreeProductStage;
