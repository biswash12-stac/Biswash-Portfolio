
"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroVisual() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch (error) {
      console.error("Unable to initialize portrait renderer:", error);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.OrthographicCamera(
      -5,
      5,
      5,
      -5,
      0.1,
      100
    );

    camera.position.z = 20;

    const textureLoader = new THREE.TextureLoader();
    const portraitTexture = textureLoader.load(
      "/images/newBiswash.png",
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;

        updatePortraitScale();
      },
      undefined,
      (error) => {
        console.error("Could not load /images/bg-remove.png:", error);
      }
    );

    const portraitMaterial = new THREE.MeshBasicMaterial({
      map: portraitTexture,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const portraitGeometry = new THREE.PlaneGeometry(1, 1);

    const portrait = new THREE.Mesh(
      portraitGeometry,
      portraitMaterial
    );

    const PORTRAIT_HEIGHT = 8.2;

    portrait.position.set(0, -0.2, 0);
    scene.add(portrait);

    function updatePortraitScale() {
      const image = portraitTexture.image;

      if (!image?.width || !image?.height) return;

      const imageAspect = image.width / image.height;

      portrait.scale.set(
        PORTRAIT_HEIGHT * imageAspect,
        PORTRAIT_HEIGHT,
        1
      );
    }

    function resize() {
      if (!container.clientWidth || !container.clientHeight) return;

      const width = container.clientWidth;
      const height = container.clientHeight;

      renderer.setSize(width, height);

      const viewHeight = 10;
      const viewWidth = viewHeight * (width / height);

      camera.left = -viewWidth / 2;
      camera.right = viewWidth / 2;
      camera.top = viewHeight / 2;
      camera.bottom = -viewHeight / 2;

      camera.updateProjectionMatrix();
      updatePortraitScale();
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    let animationFrame = 0;
    let disposed = false;

    const animate = () => {
      if (disposed) return;

      animationFrame = requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };

    resize();
    animate();

    return () => {
      disposed = true;

      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();

      portraitGeometry.dispose();
      portraitMaterial.dispose();
      portraitTexture.dispose();

      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{
        filter: "drop-shadow(0 0 22px rgba(230, 57, 70, 0.16))",
        WebkitMaskImage:
          "linear-gradient(to bottom, black 0%, black 72%, transparent 100%)",
        maskImage:
          "linear-gradient(to bottom, black 0%, black 72%, transparent 100%)",
      }}
      aria-hidden="true"
    />
  );
}
