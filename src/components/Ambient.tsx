"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

/** A sculpted petal surface: tapered base, asymmetric waved tip, and a parabolic cup. */
export function createPetalGeometry() {
  const geometry = new THREE.BufferGeometry();
  const positions: number[] = [],
    uv: number[] = [],
    indices: number[] = [];
  const rows = 18,
    columns = 12;
  for (let row = 0; row <= rows; row++) {
    const t = row / rows;
    const halfWidth =
      0.002 +
      0.067 * Math.pow(Math.sin(Math.PI * t), 0.62) * (0.48 + 0.52 * t) +
      0.009 * Math.pow(t, 12);
    for (let column = 0; column <= columns; column++) {
      const u = (column / columns) * 2 - 1;
      const tip = Math.exp(-Math.pow((t - 1) / 0.16, 2));
      const x = halfWidth * u * (1 + 0.07 * Math.sin(t * 15 + u * 3));
      const y =
        (t - 0.48) * 0.21 -
        0.015 * tip * (1 - u * u) +
        0.004 * tip * Math.sin(u * 6);
      const z =
        0.038 * u * u * Math.sin(Math.PI * t) +
        0.035 * t * t +
        0.004 * Math.sin(t * 9 + u * 5) * t;
      positions.push(x, y, z);
      uv.push(column / columns, t);
      if (row < rows && column < columns) {
        const a = row * (columns + 1) + column,
          b = a + columns + 1;
        indices.push(a, b, a + 1, a + 1, b, b + 1);
      }
    }
  }
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3),
  );
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export default function Ambient({
  paused,
  shower = false,
}: {
  paused: boolean;
  shower?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const burst = useRef(shower);
  useEffect(() => {
    burst.current = shower;
  }, [shower]);
  useEffect(() => {
    if (paused || !ref.current) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }
    const host = ref.current;
    host.appendChild(renderer.domElement);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 50);
    camera.position.z = 12;
    const geometry = createPetalGeometry();
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const paint = canvas.getContext("2d");
    if (paint) {
      const gradient = paint.createRadialGradient(58, 70, 5, 64, 64, 87);
      gradient.addColorStop(0, "rgba(255,250,240,1)");
      gradient.addColorStop(0.55, "rgba(248,232,219,.92)");
      gradient.addColorStop(0.85, "rgba(225,193,179,.7)");
      gradient.addColorStop(1, "rgba(225,193,179,.18)");
      paint.fillStyle = gradient;
      paint.fillRect(0, 0, 128, 128);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const material = new THREE.MeshStandardMaterial({
      map: texture,
      transparent: true,
      opacity: 0.43,
      roughness: 0.76,
      metalness: 0.04,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    material.forceSinglePass = true;
    const maximum = 73,
      dummy = new THREE.Object3D();
    const petals = new THREE.InstancedMesh(geometry, material, maximum);
    petals.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    petals.frustumCulled = false;
    const colors = ["#fff5e7", "#eed5ce", "#ead7b7", "#f0ded3"];
    const data = Array.from({ length: maximum }, (_, i) => {
      petals.setColorAt(i, new THREE.Color(colors[i % colors.length]));
      return {
        lane:
          (i % 2 ? 1 : -1) *
          (i % 7 === 0 ? Math.random() * 0.65 : 0.72 + Math.random() * 0.27),
        y: (Math.random() - 0.5) * 16,
        z: (Math.random() - 0.5) * 7,
        size: 0.65 + Math.random() * 0.85,
        phase: Math.random() * Math.PI * 2,
        speed: 0.12 + Math.random() * 0.14,
      };
    });
    scene.add(petals, new THREE.AmbientLight(0xffffff, 2));
    const light = new THREE.DirectionalLight(0xffefd4, 2.4);
    light.position.set(2, 5, 5);
    scene.add(light);
    const dotsGeometry = new THREE.BufferGeometry();
    const dots = new Float32Array(45 * 3);
    for (let i = 0; i < dots.length; i++) dots[i] = (Math.random() - 0.5) * 18;
    dotsGeometry.setAttribute("position", new THREE.BufferAttribute(dots, 3));
    const dotsMaterial = new THREE.PointsMaterial({
      color: "#c8a86b",
      size: 0.022,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    });
    const motes = new THREE.Points(dotsGeometry, dotsMaterial);
    scene.add(motes);
    let frame = 0,
      previous = 0,
      elapsed = 0,
      px = 0,
      py = 0,
      velocity = 0,
      scroll = window.scrollY,
      slow = 0,
      density = 1,
      showerStart = -10,
      seenBurst = false;
    const resize = () => {
      renderer.setSize(innerWidth, innerHeight);
      camera.aspect = innerWidth / innerHeight;
      camera.updateProjectionMatrix();
      petals.count = Math.max(
        16,
        Math.floor((innerWidth < 600 ? 31 : 73) * density),
      );
    };
    resize();
    const pointer = (event: PointerEvent) => {
      px = event.clientX / innerWidth - 0.5;
      py = event.clientY / innerHeight - 0.5;
    };
    const onScroll = () => {
      velocity = Math.min(3, Math.abs(window.scrollY - scroll) / 100);
      scroll = window.scrollY;
    };
    const orientation = (event: DeviceOrientationEvent) => {
      if (event.gamma !== null)
        px = THREE.MathUtils.clamp(event.gamma / 60, -0.5, 0.5);
      if (event.beta !== null)
        py = THREE.MathUtils.clamp((event.beta - 45) / 90, -0.5, 0.5);
    };
    function draw(time: number) {
      frame = requestAnimationFrame(draw);

      const dt = Math.min((time - (previous || time)) / 1000, 0.05);
      previous = time;
      elapsed += dt;
      velocity *= 0.96;
      if (burst.current && !seenBurst) {
        showerStart = elapsed;
        seenBurst = true;
      }
      if (!burst.current) seenBurst = false;
      const showerStrength = Math.max(0, 1 - (elapsed - showerStart) / 4);
      if (dt > 0.026) slow++;
      else slow = Math.max(0, slow - 1);
      if (slow > 80) {
        density = Math.max(0.45, density * 0.8);
        resize();
        slow = 0;
      }
      for (let i = 0; i < petals.count; i++) {
        const petal = data[i];
        petal.y -= dt * (petal.speed + velocity * 0.1 + showerStrength * 0.35);
        if (petal.y < -8) petal.y = 8;
        const halfWidth =
          Math.tan(THREE.MathUtils.degToRad(22.5)) *
          (12 - petal.z) *
          camera.aspect;
        const drift =
          Math.sin(elapsed * 0.32 + petal.phase) * 0.2 +
          Math.sin(elapsed * 0.13 + petal.phase) * 0.14;
        dummy.position.set(
          petal.lane * halfWidth + drift + px * 0.2,
          petal.y + py * 0.12,
          petal.z,
        );
        dummy.rotation.set(
          0.4 + Math.sin(elapsed * 0.7 + petal.phase) * 0.65,
          elapsed * 0.2 + petal.phase,
          Math.sin(elapsed * 0.46 + petal.phase) * 0.55 +
            Math.sin(elapsed * 1.7 + petal.phase) * 0.08,
        );
        dummy.scale.setScalar(petal.size);
        dummy.updateMatrix();
        petals.setMatrixAt(i, dummy.matrix);
      }
      petals.instanceMatrix.needsUpdate = true;
      motes.rotation.z = elapsed * 0.006;
      renderer.render(scene, camera);
    }
    const visibility = () => {
      cancelAnimationFrame(frame);
      previous = 0;
      if (!document.hidden) frame = requestAnimationFrame(draw);
    };
    visibility();
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", pointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("deviceorientation", orientation, {
      passive: true,
    });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", pointer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("deviceorientation", orientation);
      geometry.dispose();
      texture.dispose();
      material.dispose();
      dotsGeometry.dispose();
      dotsMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [paused]);
  return <div className="ambient" ref={ref} aria-hidden="true" />;
}
