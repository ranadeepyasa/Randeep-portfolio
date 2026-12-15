import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createCharacter } from './Character3D';
import { audioManager } from '../../services/audioManager';

export default function ThreeScene({ isCinematic = false, onIntroComplete, theme = 'light' }) {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const isCinematicRef = useRef(isCinematic);

  useEffect(() => {
    isCinematicRef.current = isCinematic;
  }, [isCinematic]);

  // Synchronize Three.js scene background and fog color with active light/dark theme
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const targetHex = theme === 'dark' ? 0x0B1120 : 0xFAF7F2;
    scene.background = new THREE.Color(targetHex);
    if (scene.fog) {
      scene.fog.color.setHex(targetHex);
    }
  }, [theme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. SCENE & FOG
    const scene = new THREE.Scene();
    const initialBgHex = theme === 'dark' ? 0x0B1120 : 0xFAF7F2;
    scene.background = new THREE.Color(initialBgHex);
    scene.fog = new THREE.Fog(initialBgHex, 8, 18);
    sceneRef.current = scene;

    // 2. CAMERA
    const width = container.clientWidth;
    const height = container.clientHeight;
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    const isMobileInitial = width < 1024;
    camera.position.set(0, 0.4, 4.4); // Start directly in portfolio framing

    // 3. RENDERER (Optimized for 60fps/120fps buttery smooth scroll performance)
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
      precision: "mediump",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.shadowMap.enabled = false;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    // 4. STUDIO LIGHTING
    const ambientLight = new THREE.AmbientLight(0xFFF9F2, 1.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xFFFFFF, 1.6);
    keyLight.position.set(2.5, 4, 3.5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xFDF4E3, 0.7);
    fillLight.position.set(-3, 2, 2.5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x93C5FD, 1.1);
    rimLight.position.set(0, 3, -3);
    scene.add(rimLight);

    // 5. 3D CHARACTER INSTANCE
    const charObj = createCharacter('/ranadeep_character_cutout.png');
    scene.add(charObj.group);

    // Initial placement in portfolio layout
    const startRightX = 1.95;
    const isTabletInitial = width >= 768 && width < 1024;
    const initialX = isTabletInitial ? 0.92 : isMobileInitial ? 0 : startRightX;
    const initialY = isTabletInitial ? -1.25 : isMobileInitial ? -0.45 : -1.35;
    const initialZ = isTabletInitial ? 0.0 : isMobileInitial ? 0.0 : 0.15;
    const initialScale = isTabletInitial ? 0.98 : isMobileInitial ? 0.92 : 1.25;
    charObj.group.position.set(initialX, initialY, initialZ);
    charObj.group.rotation.y = isMobileInitial && !isTabletInitial ? 0 : -0.22;
    charObj.group.scale.set(initialScale, initialScale, initialScale);

    // 6. MOUSE TRACKING
    const mouse = { x: 0, y: 0 };
    const onMouseMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    // 7. SCROLL DYNAMICS WITH FLUID SPRING-DAMPER SMOOTHING
    let targetScrollY = window.scrollY;
    let currentScrollY = window.scrollY;
    const onScroll = () => {
      targetScrollY = window.scrollY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // 8. RESIZE HANDLER
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    };
    window.addEventListener('resize', onResize);

    // 9. ANIMATION LOOP WITH RESPONSIVE, ZERO-LAG SCROLL GLIDE
    const clock = new THREE.Clock();
    let animFrameId;

    const animate = () => {
      animFrameId = requestAnimationFrame(animate);

      const delta = Math.min(clock.getDelta(), 0.05);
      const time = clock.getElapsedTime();

      // Direct, responsive scroll damping without sluggish double-lag
      currentScrollY = THREE.MathUtils.damp(currentScrollY, targetScrollY, 14.0, delta);

      // Audio sync
      const lipSyncLevel = audioManager.getLipSyncLevel();
      const isSpeaking = audioManager.isPlaying;

      // Update character skeletal movements with speech choreography timing
      charObj.update(delta, time, mouse, lipSyncLevel, isSpeaking, audioManager.currentTime);

      // Target positions depending on viewport
      const vw = window.innerWidth;
      const isTablet = vw >= 768 && vw < 1024;
      const isPhone = vw < 768;
      let targetCharX = 0;
      let targetCharY = -1.2;
      let targetCharZ = 0.2;
      let targetRotY = 0;
      let targetScale = 1.25;
      let targetCamY = 0.2;
      let targetCamZ = 3.8;

      if (!isCinematicRef.current) {
        if (isPhone) {
          // Framed cleanly in the top hero portrait stage on mobile; smoothly exits upward on scroll
          targetCharX = 0;
          targetCharZ = 0.0;
          targetRotY = 0;
          targetScale = 0.92;
          targetCamY = 0.4;
          targetCamZ = 4.4;
          const mobileExitStart = 20;
          if (currentScrollY > mobileExitStart) {
            const scrollPast = currentScrollY - mobileExitStart;
            targetCharY = -0.45 + (scrollPast / (window.innerHeight * 0.28)) * 4.5;
          } else {
            targetCharY = -0.45;
          }
        } else if (isTablet) {
          // Side-by-side right column in Tablet Hero; glides upward out of view as user scrolls into About/Skills
          targetCharX = 0.92;
          targetCharZ = 0.0;
          targetRotY = -0.16;
          targetScale = 0.98;
          targetCamY = 0.4;
          targetCamZ = 4.4;
          const tabletExitStart = window.innerHeight * 0.15;
          if (currentScrollY > tabletExitStart) {
            const scrollPast = currentScrollY - tabletExitStart;
            targetCharY = -1.25 + (scrollPast / (window.innerHeight * 0.5)) * 4.5;
          } else {
            targetCharY = -1.25;
          }
        } else {
          // Desktop & Laptop scroll choreography:
          // Top of page (scrollY = 0): Character sits on the far RIGHT over "P" (x = 1.95)
          // As user scrolls toward About: Character glides seamlessly into the EXACT MIDDLE (x = 0.0)
          const scrollTransitionDistance = window.innerHeight * 0.85;
          const rawScrollT = Math.min(1.0, Math.max(0.0, currentScrollY / scrollTransitionDistance));
          const centerT = rawScrollT * rawScrollT * (3 - 2 * rawScrollT);

          const startRightX = 1.95;
          const centerTargetX = 0.0;
          targetCharX = startRightX * (1.0 - centerT) + centerTargetX * centerT;
          targetRotY = -0.18 * (1.0 - centerT);
          targetScale = 1.25;

          const aboutSectionEnd = window.innerHeight * 0.95;
          if (currentScrollY > aboutSectionEnd) {
            const scrollPast = currentScrollY - aboutSectionEnd;
            targetCharY = -1.25 + (scrollPast / (window.innerHeight * 0.75)) * 3.6;
          } else {
            targetCharY = -1.35 * (1.0 - centerT) + (-1.25) * centerT;
          }

          targetCharZ = 0.15 * (1.0 - centerT) + 0.25 * centerT;

          targetCamY = 0.4;
          targetCamZ = 4.4;
        }
      } else {
        targetRotY = mouse.x * 0.10;
      }

      // Smooth responsive scaling & positioning
      const nextScale = THREE.MathUtils.damp(charObj.group.scale.x, targetScale, 12.0, delta);
      charObj.group.scale.set(nextScale, nextScale, nextScale);
      charObj.group.position.x = THREE.MathUtils.damp(charObj.group.position.x, targetCharX, 16.0, delta);
      charObj.group.position.y = THREE.MathUtils.damp(charObj.group.position.y, targetCharY, 16.0, delta);
      charObj.group.position.z = THREE.MathUtils.damp(charObj.group.position.z, targetCharZ, 16.0, delta);

      charObj.group.rotation.y = THREE.MathUtils.damp(charObj.group.rotation.y, targetRotY, 14.0, delta);

      // Hide 3D group when scrolled completely off-screen above the viewport (frees up 100% GPU for Skills, Projects, etc.)
      charObj.group.visible = charObj.group.position.y < 3.0;

      renderer.render(scene, camera);
    };

    animate();

    // CLEANUP
    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{ overflow: 'hidden' }}
    />
  );
}
