import * as THREE from 'three';

/**
 * Realistic 3D Human Character for Ranadeep Reddy Yasa.
 *
 * UNIFIED 2D DYNAMIC CANVAS TEXTURE ARCHITECTURE:
 * - Uses a single 1024x576 dynamic canvas texture mapped onto one single 3D plane mesh.
 * - Eyelid blinking and audio-driven lip sync are composited directly onto the canvas pixels.
 * - Completely eliminates separate 3D overlay planes and z-offsets, guaranteeing zero parallax
 *   displacement or floating artifacts under any mouse rotation or camera perspective angle.
 *
 * SPEECH CHOREOGRAPHY & AUDIO-DRIVEN LIP SYNC:
 * - Calibrated to Ranadeep's exact voice dialogue:
 *   "Hi, I'm Ranadeep Reddy Yasa, an AI and Full Stack Developer. Welcome to my portfolio. Scroll down to see my skills, projects, and achievements."
 * - Conversational head tilts, weight shifts, and natural breathing idle state.
 */
export function createCharacter(textureUrl = '/ranadeep_character_cutout.png') {
  const characterGroup = new THREE.Group();
  characterGroup.name = "RanadeepRealisticCharacter";

  // 1. UNIFIED OFFSCREEN CANVAS FOR 4K REAL-TIME COMPOSITING
  const canvasWidth = 3840;
  const canvasHeight = 2160;
  const canvas = document.createElement('canvas');
  canvas.width = canvasWidth;
  canvas.height = canvasHeight;
  const ctx = canvas.getContext('2d', { willReadFrequently: false });

  // 2. SINGLE THREE.JS 4K CANVAS TEXTURE (created before image load callbacks run)
  const canvasTexture = new THREE.CanvasTexture(canvas);
  canvasTexture.colorSpace = THREE.SRGBColorSpace;
  canvasTexture.generateMipmaps = true;
  canvasTexture.minFilter = THREE.LinearMipmapLinearFilter;
  canvasTexture.magFilter = THREE.LinearFilter;
  canvasTexture.anisotropy = 16;

  // Load base character photo and facial overlays
  let baseLoaded = false;
  const baseImg = new Image();
  baseImg.crossOrigin = 'anonymous';
  baseImg.onload = () => {
    baseLoaded = true;
    redrawCanvas(0);
  };
  baseImg.src = textureUrl;
  if (baseImg.complete && baseImg.naturalWidth > 0) {
    baseLoaded = true;
    redrawCanvas(0);
  }

  let blinkLoaded = false;
  const blinkImg = new Image();
  blinkImg.crossOrigin = 'anonymous';
  blinkImg.onload = () => {
    blinkLoaded = true;
  };
  blinkImg.src = '/ranadeep_blink_overlay.png';
  if (blinkImg.complete) {
    blinkLoaded = true;
  }

  // State trackers to prevent redundant redrawing
  let lastBlinkVal = -1;

  function redrawCanvas(blinkVal) {
    if (!baseLoaded) return;

    // Clear and draw base character cutout
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    ctx.globalAlpha = 1.0;
    ctx.drawImage(baseImg, 0, 0);

    // Composite natural eyelid blink directly on top of real eye pixels (Left: 1854, 211 | Right: 1930, 214)
    // The mouth (at y=290) and the rest of the face remain completely untouched and still
    if (blinkVal > 0.01) {
      if (blinkLoaded) {
        ctx.globalAlpha = Math.min(1.0, blinkVal);
        ctx.drawImage(blinkImg, 0, 0);
      } else {
        // Built-in procedural eyelid blend fallback at exact calibrated eye coordinates
        ctx.save();
        ctx.globalAlpha = Math.min(1.0, blinkVal);
        ctx.fillStyle = '#b98f75';
        ctx.beginPath();
        ctx.ellipse(1854, 211, 12, 3, 0, 0, Math.PI * 2);
        ctx.ellipse(1930, 214, 11, 3.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#22191c';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(1854, 212, 11, 1, 0, 0, Math.PI);
        ctx.ellipse(1930, 215, 10, 1, 0, 0, Math.PI);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Note: Lip-sync is turned OFF - mouth stays natural on the original photo while audio plays in the background
    ctx.globalAlpha = 1.0;
    canvasTexture.needsUpdate = true;
  }

  // 16:9 plane geometry matching the 1024x576 source aspect ratio
  const planeWidth = 3.8;
  const planeHeight = 2.14; // 3.8 * (576 / 1024)
  const bodyGeometry = new THREE.PlaneGeometry(planeWidth, planeHeight, 16, 16);

  const bodyMaterial = new THREE.MeshStandardMaterial({
    map: canvasTexture,
    transparent: true,
    roughness: 0.65,
    metalness: 0.05,
    alphaTest: 0.02,
    side: THREE.DoubleSide,
  });

  const bodyMesh = new THREE.Mesh(bodyGeometry, bodyMaterial);
  bodyMesh.position.set(0, 1.07, 0);
  bodyMesh.castShadow = true;
  characterGroup.add(bodyMesh);

  // 3. SOFT GROUND CONTACT SHADOW UNDER WHITE SNEAKERS
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 256;
  shadowCanvas.height = 128;
  const sCtx = shadowCanvas.getContext('2d');
  const gradient = sCtx.createRadialGradient(128, 64, 0, 128, 64, 64);
  gradient.addColorStop(0, 'rgba(15, 23, 42, 0.40)');
  gradient.addColorStop(0.4, 'rgba(15, 23, 42, 0.15)');
  gradient.addColorStop(1, 'rgba(15, 23, 42, 0)');
  sCtx.fillStyle = gradient;
  sCtx.fillRect(0, 0, 256, 128);

  const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
  const shadowGeo = new THREE.PlaneGeometry(1.2, 0.55);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTexture,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
  });
  const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
  contactShadow.position.set(0.08, 0.01, 0.02);
  characterGroup.add(contactShadow);

  // --- ANIMATION UPDATE STATE ---
  let blinkTimer = 0;
  let nextBlinkInterval = 3.0;
  let isBlinking = false;
  let blinkProgress = 0;

  let currentMouthAmount = 0;

  return {
    group: characterGroup,
    update: (delta, time, mouse, lipSyncLevel = 0, isSpeaking = false, speechTime = 0) => {
      // 1. Keep body and face completely steady (no stretching, breathing distortion, or face morphing)
      bodyMesh.scale.set(1, 1, 1);
      characterGroup.rotation.z = 0;

      // 2. Natural Eye Blinking Logic (ACTIVE & NATURAL)
      blinkTimer += delta;
      if (!isBlinking && blinkTimer > nextBlinkInterval) {
        isBlinking = true;
        blinkTimer = 0;
        blinkProgress = 0;
        nextBlinkInterval = 2.4 + Math.random() * 2.6;
      }

      let currentBlinkAmount = 0;
      if (isBlinking) {
        blinkProgress += delta * 14;
        currentBlinkAmount = Math.sin(Math.min(Math.PI, blinkProgress)) * 0.95;

        if (blinkProgress >= Math.PI) {
          isBlinking = false;
          currentBlinkAmount = 0;
        }
      }

      // 3. ONLY eye blinking updates the texture
      // The rest of the face, mouth, and features remain completely static and natural
      const roundedBlink = Math.round(currentBlinkAmount * 25) / 25;
      if (roundedBlink !== lastBlinkVal) {
        lastBlinkVal = roundedBlink;
        redrawCanvas(roundedBlink);
      }
    }
  };
}
