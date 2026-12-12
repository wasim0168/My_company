import { useEffect, useRef } from "react";
import * as THREE from "three";
import logoSrc from "../assets/images/logo.png";

const SPLASH_DURATION = 2800; // ms, total time before the website appears
const FADE_START = 2200;      // ms, when the screen starts fading out

const clamp = (v) => Math.min(Math.max(v, 0), 1);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

function SplashScreen({ onFinish }) {
  const mountRef = useRef(null);
  const wrapperRef = useRef(null);
  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;

  useEffect(() => {
    const container = mountRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene and camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Logo plane (size is set after the image loads, so the aspect ratio is correct)
    const logoMaterial = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
    });
    const logo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), logoMaterial);
    logo.position.y = 0.4;
    logo.scale.setScalar(0.8);
    scene.add(logo);

    const loader = new THREE.TextureLoader();
    const texture = loader.load(logoSrc, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      const aspect = tex.image.width / tex.image.height;
      logo.geometry.dispose();
      logo.geometry = new THREE.PlaneGeometry(2.2, 2.2 / aspect);
      logoMaterial.map = tex;
      logoMaterial.needsUpdate = true;
    });

    // Loading bar: grey track + orange fill
    const barGeometry = new THREE.PlaneGeometry(2, 0.04);
    const track = new THREE.Mesh(
      barGeometry,
      new THREE.MeshBasicMaterial({ color: 0x222222 })
    );
    track.position.set(0, -1.4, 0);
    scene.add(track);

    // Shift the fill so it grows from the left edge
    const fillGeometry = new THREE.PlaneGeometry(2, 0.04);
    fillGeometry.translate(1, 0, 0);
    const fill = new THREE.Mesh(
      fillGeometry,
      new THREE.MeshBasicMaterial({ color: 0xff6a00 })
    );
    fill.position.set(-1, -1.4, 0);
    fill.scale.x = 0;
    scene.add(fill);

    // Animation loop driven by elapsed time
    const start = performance.now();
    let frameId;

    const animate = (now) => {
      const t = now - start;

      // Logo: fade in and zoom to full size
      const logoT = easeOut(clamp(t / 800));
      logoMaterial.opacity = logoT;
      logo.scale.setScalar(0.8 + 0.2 * logoT);

      // Bar: fills from 0.2s to 2.2s
      fill.scale.x = clamp((t - 200) / 2000);

      // Fade out the whole splash
      if (t > FADE_START) {
        wrapperRef.current.style.opacity = 1 - clamp((t - FADE_START) / 600);
      }

      renderer.render(scene, camera);

      if (t >= SPLASH_DURATION) {
        onFinishRef.current();
        return;
      }
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);

    // Cleanup when the component unmounts
    return () => {
      cancelAnimationFrame(frameId);
      texture.dispose();
      logo.geometry.dispose();
      logoMaterial.dispose();
      barGeometry.dispose();
      fillGeometry.dispose();
      track.material.dispose();
      fill.material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-ink"
    >
      <div ref={mountRef} className="h-[300px] w-[400px] max-w-full" />
    </div>
  );
}

export default SplashScreen;