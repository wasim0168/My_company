import { useEffect, useRef } from "react";
import * as THREE from "three";

const ORANGE = 0xff8a00;
const DEEP_ORANGE = 0xff5a00;

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
const progress = (t, delay, dur) => Math.min(1, Math.max(0, (t - delay) / dur));

// Rounded pill between two points
function capsuleBetween(a, b, radius, material) {
  const len = a.distanceTo(b);
  const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(radius, len, 8, 20), material);
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    b.clone().sub(a).normalize()
  );
  return mesh;
}

// The big "R"
function buildR(material) {
  const s = new THREE.Shape();
  s.moveTo(0, 9.7);
  s.lineTo(7.2, 9.8);
  s.bezierCurveTo(9.0, 9.8, 9.9, 8.4, 9.45, 6.9); // bowl outer
  s.bezierCurveTo(9.2, 5.5, 8.4, 4.4, 7.5, 3.75);
  s.lineTo(9.6, 0.25); // leg right edge
  s.lineTo(6.9, 0.07); // leg bottom
  s.lineTo(3.9, 3.6); // leg inner edge
  s.lineTo(6.1, 4.9);
  s.bezierCurveTo(7.8, 4.9, 7.8, 7.9, 6.1, 7.9); // counter
  s.lineTo(1.75, 7.9);
  s.closePath();

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 1.2,
    bevelEnabled: true,
    bevelThickness: 0.18,
    bevelSize: 0.15,
    bevelSegments: 5,
    curveSegments: 40,
  });
  geo.translate(0, 0, -0.6);
  return new THREE.Mesh(geo, material);
}

export default function LogoScene({ height = 420, showText = false }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ---------- Scene ----------
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    mount.appendChild(renderer.domElement);

    // ---------- Lights ----------
    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(6, 10, 12);
    scene.add(key);
    const rim = new THREE.PointLight(DEEP_ORANGE, 120, 40);
    rim.position.set(-9, -2, 6);
    scene.add(rim);

    // ---------- Material ----------
    const mat = new THREE.MeshStandardMaterial({
      color: ORANGE,
      emissive: DEEP_ORANGE,
      emissiveIntensity: 0.18,
      metalness: 0.35,
      roughness: 0.32,
    });

    // ---------- Logo parts ----------
    const logo = new THREE.Group();
    const parts = new THREE.Group();
    parts.position.set(-3.6, -4.9, 0); // center the mark
    logo.add(parts);
    scene.add(logo);

    const R = buildR(mat);
    parts.add(R);

    // "<" chevron
    const chevron = new THREE.Group();
    const v = new THREE.Vector3(-2.4, 4.9, 0);
    chevron.add(capsuleBetween(new THREE.Vector3(0.6, 7.4, 0), v, 0.35, mat));
    chevron.add(capsuleBetween(v, new THREE.Vector3(0.6, 1.9, 0), 0.35, mat));
    chevron.position.copy(v);
    chevron.children.forEach((c) => c.position.sub(v));
    parts.add(chevron);

    // Speed lines
    const lineDefs = [
      [0.6, 3.3, 5.7],
      [0.4, 3.75, 4.4],
      [0.75, 2.1, 3.1],
    ];
    const lines = lineDefs.map(([x1, x2, y]) => {
      const m = capsuleBetween(
        new THREE.Vector3(x1, y, 0),
        new THREE.Vector3(x2, y, 0),
        0.28,
        mat
      );
      m.userData.baseX = m.position.x;
      parts.add(m);
      return m;
    });

    // ---------- Floating particles ----------
    const count = 80;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 26;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 3;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({
      color: ORANGE,
      size: 0.09,
      transparent: true,
      opacity: 0.6,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // ---------- Responsive resize ----------
    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
      const distH = 12 / (2 * Math.tan(halfFov)); // fit logo height
      const distW = 15 / (2 * Math.tan(halfFov) * camera.aspect); // fit logo width
      camera.position.set(0, 0, Math.max(distH, distW));
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    // ---------- Mouse parallax ----------
    const target = { x: 0, y: 0 };
    const onMove = (e) => {
      const r = mount.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove);

    // ---------- Animate ----------
    const clock = new THREE.Clock();
    let raf;

    const tick = () => {
      const t = reduceMotion ? 10 : clock.getElapsedTime();

      // R spins in and settles
      const pr = easeOutCubic(progress(t, 0, 1.4));
      R.scale.setScalar(0.001 + pr * 0.999);
      R.rotation.y = (1 - pr) * Math.PI * 1.5;

      // Chevron pops in
      const pc = easeOutBack(progress(t, 0.6, 0.8));
      chevron.scale.setScalar(Math.max(0.001, pc));

      // Speed lines slide in, then pulse
      lines.forEach((l, i) => {
        const p = easeOutCubic(progress(t, 0.9 + i * 0.15, 0.8));
        const idle = t > 2.5 ? Math.sin(t * 2.2 - i * 0.8) * 0.18 : 0;
        l.position.x = l.userData.baseX + (1 - p) * -7 + idle;
        l.scale.y = Math.max(0.001, p);
      });

      // Float + mouse tilt
      logo.position.y = Math.sin(t * 1.1) * 0.25;
      logo.rotation.y += (target.x * 0.45 + Math.sin(t * 0.5) * 0.15 - logo.rotation.y) * 0.06;
      logo.rotation.x += (target.y * 0.25 - logo.rotation.x) * 0.06;

      particles.rotation.y = t * 0.03;
      rim.intensity = 110 + Math.sin(t * 1.5) * 25;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();

    // ---------- Cleanup ----------
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
      });
      mat.dispose();
      pMat.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className="flex w-full min-w-0 flex-col items-center overflow-hidden">
      <div
        ref={mountRef}
        style={{ width: "100%", height: `clamp(260px, 85vw, ${height}px)` }}
      />
      {showText && (
        <div className="-mt-2 max-w-full text-center">
          <h1 className="text-3xl font-bold tracking-[0.15em] text-white sm:text-4xl md:text-6xl md:tracking-[0.25em]">
            RESI<span className="text-[#ff8a00]">CODE</span>
          </h1>
          <div className="mt-3 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#ff8a00] md:w-12" />
            <span className="text-xs tracking-[0.4em] text-white md:text-lg md:tracking-[0.5em]">
              SOLUTIONS
            </span>
            <span className="h-px w-8 bg-[#ff8a00] md:w-12" />
          </div>
          <p className="mt-4 text-[10px] tracking-[0.2em] text-white/80 md:text-xs md:tracking-[0.3em]">
            WE BUILD WHAT YOU IMAGINE
          </p>
        </div>
      )}
    </div>
  );
}