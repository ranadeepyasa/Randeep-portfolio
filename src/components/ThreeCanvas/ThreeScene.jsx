import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createCharacter } from './Character3D';
import { audioManager } from '../../services/audioManager';

export default function ThreeScene({ isCinematic = false, onIntroComplete }) {
  const mountRef = useRef(null);
  const isCinematicRef = useRef(isCinematic);

  useEffect(() => {
    isCinematicRef.current = isCinematic;
  }, [isCinematic]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. SCENE & FOG
    const scene = new THREE.Scene();
    const creamBgColor = new THREE.Color(0xFAF7F2);
    scene.background = creamBgColor;
    scene.fog = new THREE.Fog(0xFAF7F2, 8, 18);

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

    // Initial placement in portfolio layout (placed comfortably to the right side over the "P" letter area)
    const startRightX = 1.95;
    charObj.group.position.set(isMobileInitial ? 0 : startRightX, isMobileInitial ? -1.5 : -1.35, isMobileInitial ? -0.6 : 0.15);
    charObj.group.rotation.y = isMobileInitial ? 0 : -0.22;
    charObj.group.scale.set(1.25, 1.25, 1.25);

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
      const isMobile = window.innerWidth < 1024;
      let targetCharX = 0;
      let targetCharY = -1.2;
      let targetCharZ = 0.2;
      let targetRotY = 0;
      let targetCamY = 0.2;
      let targetCamZ = 3.8;

      if (!isCinematicRef.current) {
        if (isMobile) {
          targetCharX = 0;
          targetCharY = -1.5;
          targetCharZ = -0.6;
          targetRotY = 0;
          targetCamY = 0.4;
          targetCamZ = 4.4;
        } else {
          // Dynamic Scroll Transition:
          // Top of page (scrollY = 0): Character sits on the far RIGHT over "P" (x = 1.95)
          // As user scrolls toward About: Character glides seamlessly into the EXACT MIDDLE (x = 0.0)
          const scrollTransitionDistance = window.innerHeight * 0.85;
          const rawScrollT = Math.min(1.0, Math.max(0.0, currentScrollY / scrollTransitionDistance));
          // Cubic smoothstep easing
          const centerT = rawScrollT * rawScrollT * (3 - 2 * rawScrollT);

          const startRightX = 1.95;
          const centerTargetX = 0.0;
          targetCharX = startRightX * (1.0 - centerT) + centerTargetX * centerT;

          // Rotation: starts facing slightly toward content (-0.18), then faces straight forward (0.0) when centered
          targetRotY = -0.18 * (1.0 - centerT);

          // Vertical placement:
          // In Hero/About transition: stable at -1.35 to -1.25
          // When scrolling PAST About (into Skills & Projects): character naturally scrolls UP and exits smoothly!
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

      // Responsive, crisp positioning (lockstep with scroll)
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
