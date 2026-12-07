import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';
import { Box, Grid, RotateCw } from 'lucide-react';

export type CadModelPreset = 'steps-stl' | 'rpi4-enclosure' | 'rpi5-enclosure';

interface ThreeModelViewerProps {
  preset: CadModelPreset;
  stlUrl?: string;
}

function buildProceduralEnclosure(variant: 'rpi4' | 'rpi5', material: THREE.Material): THREE.Group {
  const group = new THREE.Group();

  const w = 9.2;
  const d = 6.2;
  const h = variant === 'rpi5' ? 2.8 : 2.5;

  const baseGeo = new THREE.BoxGeometry(w, 0.25, d);
  const baseMesh = new THREE.Mesh(baseGeo, material);
  baseMesh.position.y = 0.125;
  group.add(baseMesh);

  const wallLongGeo = new THREE.BoxGeometry(w, h, 0.24);
  const frontWall = new THREE.Mesh(wallLongGeo, material);
  frontWall.position.set(0, h / 2, d / 2 - 0.12);
  group.add(frontWall);

  const backWall = new THREE.Mesh(wallLongGeo, material);
  backWall.position.set(0, h / 2, -d / 2 + 0.12);
  group.add(backWall);

  const wallShortGeo = new THREE.BoxGeometry(0.24, h, d - 0.48);
  const leftWall = new THREE.Mesh(wallShortGeo, material);
  leftWall.position.set(-w / 2 + 0.12, h / 2, 0);
  group.add(leftWall);

  const rightSegGeo = new THREE.BoxGeometry(0.24, h, 1.4);
  const rightTop = new THREE.Mesh(rightSegGeo, material);
  rightTop.position.set(w / 2 - 0.12, h / 2, -2.1);
  group.add(rightTop);

  const rightBot = new THREE.Mesh(rightSegGeo, material);
  rightBot.position.set(w / 2 - 0.12, h / 2, 2.1);
  group.add(rightBot);

  const standoffGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.55, 16);
  const offsets: [number, number][] = [
    [-3.1, -2.1],
    [2.7, -2.1],
    [-3.1, 2.1],
    [2.7, 2.1],
  ];
  offsets.forEach(([ox, oz]) => {
    const post = new THREE.Mesh(standoffGeo, material);
    post.position.set(ox, 0.45, oz);
    group.add(post);
  });

  const lidGeo = new THREE.BoxGeometry(w - 0.3, 0.2, d - 0.3);
  const lidMesh = new THREE.Mesh(lidGeo, material);
  lidMesh.position.y = h + 0.55;
  group.add(lidMesh);

  if (variant === 'rpi5') {
    const fanRingGeo = new THREE.TorusGeometry(1.15, 0.14, 12, 32);
    const fanRing = new THREE.Mesh(fanRingGeo, material);
    fanRing.rotation.x = Math.PI / 2;
    fanRing.position.set(-0.5, h + 0.72, 0);
    group.add(fanRing);
  }

  return group;
}

type Edge3D = [[number, number, number], [number, number, number]];

function extractEdgesFromGeometry(geo: THREE.BufferGeometry, maxTriangles = 450): Edge3D[] {
  const pos = geo.attributes.position;
  if (!pos) return [];

  geo.computeBoundingBox();
  const box = geo.boundingBox || new THREE.Box3();
  const center = new THREE.Vector3();
  const size = new THREE.Vector3();
  box.getCenter(center);
  box.getSize(size);
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const scale = 5.5 / maxDim;

  const totalTris = Math.floor(pos.count / 3);
  const step = Math.max(1, Math.floor(totalTris / maxTriangles));
  const edges: Edge3D[] = [];

  for (let t = 0; t < totalTris; t += step) {
    const i0 = t * 3;
    const p0: [number, number, number] = [
      (pos.getX(i0) - center.x) * scale,
      (pos.getZ(i0) - center.z) * scale,
      (pos.getY(i0) - center.y) * scale,
    ];
    const p1: [number, number, number] = [
      (pos.getX(i0 + 1) - center.x) * scale,
      (pos.getZ(i0 + 1) - center.z) * scale,
      (pos.getY(i0 + 1) - center.y) * scale,
    ];
    const p2: [number, number, number] = [
      (pos.getX(i0 + 2) - center.x) * scale,
      (pos.getZ(i0 + 2) - center.z) * scale,
      (pos.getY(i0 + 2) - center.y) * scale,
    ];
    edges.push([p0, p1], [p1, p2], [p2, p0]);
  }
  return edges;
}

function buildBoxEdges(cx: number, cy: number, cz: number, sx: number, sy: number, sz: number): Edge3D[] {
  const hx = sx / 2;
  const hy = sy / 2;
  const hz = sz / 2;
  const v: [number, number, number][] = [
    [cx - hx, cy - hy, cz - hz],
    [cx + hx, cy - hy, cz - hz],
    [cx + hx, cy + hy, cz - hz],
    [cx - hx, cy + hy, cz - hz],
    [cx - hx, cy - hy, cz + hz],
    [cx + hx, cy - hy, cz + hz],
    [cx + hx, cy + hy, cz + hz],
    [cx - hx, cy + hy, cz + hz],
  ];
  const pairs: [number, number][] = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7],
  ];
  return pairs.map(([a, b]) => [v[a], v[b]]);
}

function buildEnclosureEdges(variant: 'rpi4' | 'rpi5'): Edge3D[] {
  const h = variant === 'rpi5' ? 1.55 : 1.35;
  const edges: Edge3D[] = [
    ...buildBoxEdges(0, -0.7, 0, 4.6, 0.18, 3.1), // base
    ...buildBoxEdges(0, 0.05, 1.48, 4.6, h, 0.14), // front
    ...buildBoxEdges(0, 0.05, -1.48, 4.6, h, 0.14), // back
    ...buildBoxEdges(-2.23, 0.05, 0, 0.14, h, 2.82), // left
    ...buildBoxEdges(2.23, 0.05, -1.0, 0.14, h, 0.85), // right A
    ...buildBoxEdges(2.23, 0.05, 1.0, 0.14, h, 0.85), // right B
    ...buildBoxEdges(0, h / 2 + 0.48, 0, 4.45, 0.14, 2.95), // lid
  ];
  if (variant === 'rpi5') {
    edges.push(...buildBoxEdges(-0.2, h / 2 + 0.62, 0, 1.4, 0.12, 1.4));
  }
  return edges;
}

export const ThreeModelViewer: React.FC<ThreeModelViewerProps> = ({ preset, stlUrl }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [wireframe, setWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [loading, setLoading] = useState(false);
  const [loadNote, setLoadNote] = useState<string>('');

  const materialRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const wireframeRef = useRef(wireframe);
  const autoRotateRef = useRef(autoRotate);

  useEffect(() => {
    wireframeRef.current = wireframe;
    if (materialRef.current) {
      materialRef.current.wireframe = wireframe;
    }
  }, [wireframe]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 340;

    // Attempt WebGL first; gracefully fall back to interactive 2D Canvas 3D projection if WebGL is unavailable
    let renderer: THREE.WebGLRenderer | null = null;
    try {
      const testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl2') ||
        testCanvas.getContext('webgl') ||
        testCanvas.getContext('experimental-webgl');
      if (gl) {
        renderer = new THREE.WebGLRenderer({ antialias: true });
      }
    } catch {
      renderer = null;
    }

    if (renderer) {
      const scene = new THREE.Scene();
      scene.background = new THREE.Color('#141715');

      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
      camera.position.set(10, 8, 12);

      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.autoRotate = autoRotateRef.current;
      controls.autoRotateSpeed = 1.3;
      controlsRef.current = controls;

      scene.add(new THREE.AmbientLight(0xf4f1ea, 0.7));
      const keyLight = new THREE.DirectionalLight(0xfff4e0, 1.3);
      keyLight.position.set(12, 18, 10);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x7c9a82, 0.75);
      rimLight.position.set(-10, 6, -12);
      scene.add(rimLight);

      scene.add(new THREE.GridHelper(18, 18, 0x56755d, 0x232825));

      const modelMaterial = new THREE.MeshStandardMaterial({
        color: 0xc49250,
        roughness: 0.42,
        metalness: 0.28,
        wireframe: wireframeRef.current,
      });
      materialRef.current = modelMaterial;

      let animId = 0;
      let activeObject: THREE.Object3D | null = null;

      const placeCentered = (obj: THREE.Object3D) => {
        const box = new THREE.Box3().setFromObject(obj);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 7.5 / maxDim;
        obj.scale.setScalar(scale);
        obj.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
        scene.add(obj);
        activeObject = obj;
      };

      if (preset === 'steps-stl' && stlUrl) {
        setLoading(true);
        setLoadNote('Loading STL mesh...');
        const loader = new STLLoader();
        loader.load(
          stlUrl,
          (geometry) => {
            geometry.computeVertexNormals();
            const mesh = new THREE.Mesh(geometry, modelMaterial);
            mesh.rotation.x = -Math.PI / 2;
            placeCentered(mesh);
            setLoading(false);
            setLoadNote('Loaded real STL mesh from open-scad-general');
          },
          undefined,
          () => {
            setLoading(false);
            setLoadNote('STL fallback preview');
            placeCentered(buildProceduralEnclosure('rpi4', modelMaterial));
          }
        );
      } else {
        setLoading(false);
        const variant = preset === 'rpi5-enclosure' ? 'rpi5' : 'rpi4';
        setLoadNote(`Parametric 3D CAD preview (${variant.toUpperCase()} OpenSCAD spec)`);
        placeCentered(buildProceduralEnclosure(variant, modelMaterial));
      }

      const animate = () => {
        animId = window.requestAnimationFrame(animate);
        controls.update();
        renderer!.render(scene, camera);
      };
      animate();

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      };
      window.addEventListener('resize', handleResize);

      return () => {
        window.cancelAnimationFrame(animId);
        window.removeEventListener('resize', handleResize);
        controls.dispose();
        if (activeObject) scene.remove(activeObject);
        modelMaterial.dispose();
        renderer?.dispose();
      };
    }

    // Fallback: Interactive 2D Canvas Isometric CAD Renderer (runs cleanly with zero WebGL!)
    materialRef.current = null;
    controlsRef.current = null;

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let edges: Edge3D[] = [];
    if (preset === 'steps-stl' && stlUrl) {
      setLoading(true);
      setLoadNote('2D Canvas CAD Projection · Loading STL...');
      const loader = new STLLoader();
      loader.load(
        stlUrl,
        (geo) => {
          edges = extractEdgesFromGeometry(geo);
          setLoading(false);
          setLoadNote('2D CAD Projection · Real STL from open-scad-general');
        },
        undefined,
        () => {
          edges = buildEnclosureEdges('rpi4');
          setLoading(false);
          setLoadNote('2D CAD Projection · Parametric Preview');
        }
      );
    } else {
      const variant = preset === 'rpi5-enclosure' ? 'rpi5' : 'rpi4';
      edges = buildEnclosureEdges(variant);
      setLoading(false);
      setLoadNote(`2D CAD Projection (${variant.toUpperCase()} OpenSCAD spec)`);
    }

    let yaw = 0.65;
    let pitch = 0.42;
    let zoom = 52;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      yaw += (e.clientX - lastX) * 0.01;
      pitch = Math.max(-1.2, Math.min(1.2, pitch + (e.clientY - lastY) * 0.01));
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = () => {
      dragging = false;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      zoom = Math.max(24, Math.min(95, zoom - e.deltaY * 0.05));
    };

    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    canvas.addEventListener('wheel', onWheel, { passive: false });

    let animId = 0;
    const render2D = () => {
      animId = window.requestAnimationFrame(render2D);
      if (autoRotateRef.current && !dragging) {
        yaw += 0.008;
      }

      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = '#141715';
      ctx.fillRect(0, 0, w, h);

      // Subtle floor grid
      ctx.strokeStyle = 'rgba(86, 117, 93, 0.25)';
      ctx.lineWidth = 1;
      for (let g = -4; g <= 4; g++) {
        ctx.beginPath();
        const x1 = w / 2 + g * 28;
        ctx.moveTo(x1, h * 0.15);
        ctx.lineTo(x1, h * 0.85);
        ctx.stroke();
      }

      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      const project = ([x, y, z]: [number, number, number]): [number, number] => {
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y2 = y * cosP - z1 * sinP;
        const z2 = y * sinP + z1 * cosP;
        const perspective = 12 / (12 + z2);
        return [w / 2 + x1 * zoom * perspective, h / 2 - y2 * zoom * perspective];
      };

      ctx.strokeStyle = wireframeRef.current ? '#7C9A82' : '#C49250';
      ctx.lineWidth = wireframeRef.current ? 1 : 1.4;
      ctx.beginPath();
      for (const [a, b] of edges) {
        const [ax, ay] = project(a);
        const [bx, by] = project(b);
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
      }
      ctx.stroke();
    };
    render2D();

    const handleResize = () => {
      if (!container) return;
      canvas.width = container.clientWidth || 520;
      canvas.height = container.clientHeight || 340;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.cancelAnimationFrame(animId);
      canvas.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', handleResize);
    };
  }, [preset, stlUrl]);

  return (
    <div className="relative overflow-hidden rounded-xl border border-charcoal-700 bg-charcoal-950">
      <div ref={containerRef} className="h-[320px] w-full cursor-grab active:cursor-grabbing sm:h-[360px]" />

      {/* Top HUD */}
      <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 rounded-md border border-charcoal-700/90 bg-charcoal-900/85 px-2.5 py-1 font-mono text-[10px] text-parchment-200 backdrop-blur-sm">
        <Box className="h-3 w-3 text-bronze-400" />
        <span>{loading ? 'PARSING STL...' : loadNote}</span>
      </div>

      {/* Controls */}
      <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setWireframe((w) => !w)}
          className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-[11px] backdrop-blur-sm transition-colors ${
            wireframe
              ? 'border-bronze-400 bg-bronze-400/20 text-bronze-300'
              : 'border-charcoal-700 bg-charcoal-900/85 text-parchment-200 hover:border-bronze-400'
          }`}
        >
          <Grid className="h-3 w-3" />
          Wireframe
        </button>
        <button
          type="button"
          onClick={() => setAutoRotate((r) => !r)}
          className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-[11px] backdrop-blur-sm transition-colors ${
            autoRotate
              ? 'border-olive-400/60 bg-olive-500/20 text-olive-400'
              : 'border-charcoal-700 bg-charcoal-900/85 text-parchment-200 hover:border-olive-400'
          }`}
        >
          <RotateCw className="h-3 w-3" />
          Orbit
        </button>
      </div>

      <div className="pointer-events-none absolute bottom-3 left-3 hidden font-mono text-[10px] text-slate-soft sm:block">
        Drag to orbit · Scroll to zoom
      </div>
    </div>
  );
};
