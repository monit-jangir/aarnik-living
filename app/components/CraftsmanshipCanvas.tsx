'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface CraftsmanshipCanvasProps {
  activeStep: number;
  scrollProgress: number;
  wireframeMode: boolean;
}

export default function CraftsmanshipCanvas({
  activeStep,
  scrollProgress,
  wireframeMode,
}: CraftsmanshipCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  
  // Keep reactive states in refs to access them inside the requestAnimationFrame render loop
  const stateRef = useRef({
    activeStep,
    scrollProgress,
    wireframeMode,
  });

  useEffect(() => {
    stateRef.current = { activeStep, scrollProgress, wireframeMode };
  }, [activeStep, scrollProgress, wireframeMode]);

  useEffect(() => {
    if (!containerRef.current) return;

    // --- 1. Scene, Camera, & WebGL Renderer Setup ---
    const scene = new THREE.Scene();
    scene.background = null; // Let the CSS background show through

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // --- 2. Lighting Setup ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xfff6e6, 1.3);
    mainLight.position.set(5, 5, 5);
    scene.add(mainLight);

    const rimLight = new THREE.DirectionalLight(0x90b0ff, 0.5);
    rimLight.position.set(-5, 3, -5);
    scene.add(rimLight);

    // --- 3. Procedural Canvas Texture Generation ---
    
    // Helper to generate wood bark texture
    const createBarkTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Base dark brown bark color
        ctx.fillStyle = '#422c22';
        ctx.fillRect(0, 0, 512, 512);

        // Vertical fiber textures
        for (let i = 0; i < 200; i++) {
          const x = Math.random() * 512;
          const w = 2 + Math.random() * 10;
          ctx.fillStyle = Math.random() > 0.5 ? '#2c1e17' : '#573c2f';
          ctx.fillRect(x, 0, w, 512);
        }

        // Horizontal cracks & grain noise
        ctx.fillStyle = 'rgba(26, 16, 12, 0.4)';
        for (let i = 0; i < 500; i++) {
          const rx = Math.random() * 512;
          const ry = Math.random() * 512;
          const rw = 2 + Math.random() * 4;
          const rh = 10 + Math.random() * 40;
          ctx.fillRect(rx, ry, rw, rh);
        }
      }
      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      return texture;
    };

    // Helper to generate wood rings texture (for cut ends)
    const createRingsTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Base cream wood color
        ctx.fillStyle = '#d7ba9b';
        ctx.fillRect(0, 0, 512, 512);

        // Concentric circles with noise offset
        const cx = 256;
        const cy = 256;
        for (let r = 8; r < 250; r += 6) {
          ctx.strokeStyle = Math.random() > 0.4 ? 'rgba(102, 70, 50, 0.4)' : 'rgba(84, 56, 38, 0.2)';
          ctx.lineWidth = 1.5 + Math.random() * 2;
          ctx.beginPath();
          
          for (let angle = 0; angle <= Math.PI * 2 + 0.1; angle += 0.05) {
            // Apply sine wave distortion to simulate organic ring growth
            const rOffset = Math.sin(angle * 6) * 3 + Math.cos(angle * 12) * 1.5;
            const x = cx + (r + rOffset) * Math.cos(angle);
            const y = cy + (r + rOffset) * Math.sin(angle);
            if (angle === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }
          ctx.stroke();
        }

        // Center pith (dark core)
        ctx.fillStyle = '#4c3123';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
      }
      return new THREE.CanvasTexture(canvas);
    };

    // Helper to generate wood flat split face texture (internal grain)
    const createInnerGrainTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Base light brown
        ctx.fillStyle = '#cbab86';
        ctx.fillRect(0, 0, 512, 512);

        // Wavey longitudinal grains
        for (let y = 0; y < 512; y += 4) {
          ctx.strokeStyle = Math.random() > 0.5 ? 'rgba(92, 61, 46, 0.3)' : 'rgba(139, 90, 43, 0.1)';
          ctx.lineWidth = 1 + Math.random() * 2;
          ctx.beginPath();
          for (let x = 0; x < 512; x += 10) {
            const yOffset = Math.sin(x * 0.02) * 8 + Math.sin(x * 0.05) * 3;
            if (x === 0) {
              ctx.moveTo(x, y + yOffset);
            } else {
              ctx.lineTo(x, y + yOffset);
            }
          }
          ctx.stroke();
        }
      }
      return new THREE.CanvasTexture(canvas);
    };

    const barkTex = createBarkTexture();
    const ringsTex = createRingsTexture();
    const grainTex = createInnerGrainTexture();

    // --- 4. Material Definitions ---
    const barkMaterial = new THREE.MeshStandardMaterial({
      map: barkTex,
      roughness: 0.85,
      bumpMap: barkTex,
      bumpScale: 0.04,
    });

    const ringsMaterial = new THREE.MeshStandardMaterial({
      map: ringsTex,
      roughness: 0.6,
    });

    const grainMaterial = new THREE.MeshStandardMaterial({
      map: grainTex,
      roughness: 0.5,
    });

    // --- 5. 3D Model Construction ---

    // Parent container for the split log
    const logGroup = new THREE.Group();
    scene.add(logGroup);

    // Left Half Cylinder
    const leftLogGroup = new THREE.Group();
    const geomLeftBark = new THREE.CylinderGeometry(1.2, 1.2, 3.2, 32, 1, false, 0, Math.PI);
    const meshLeftBark = new THREE.Mesh(geomLeftBark, [barkMaterial, ringsMaterial, ringsMaterial]);
    leftLogGroup.add(meshLeftBark);

    // Cover the flat split face with internal grain texture
    const geomLeftFlat = new THREE.PlaneGeometry(2.4, 3.2);
    const meshLeftFlat = new THREE.Mesh(geomLeftFlat, grainMaterial);
    meshLeftFlat.rotation.y = Math.PI / 2;
    meshLeftFlat.position.x = -0.001; // Offset slightly left to avoid z-fighting
    leftLogGroup.add(meshLeftFlat);
    logGroup.add(leftLogGroup);

    // Right Half Cylinder
    const rightLogGroup = new THREE.Group();
    const geomRightBark = new THREE.CylinderGeometry(1.2, 1.2, 3.2, 32, 1, false, Math.PI, Math.PI);
    const meshRightBark = new THREE.Mesh(geomRightBark, [barkMaterial, ringsMaterial, ringsMaterial]);
    rightLogGroup.add(meshRightBark);

    const geomRightFlat = new THREE.PlaneGeometry(2.4, 3.2);
    const meshRightFlat = new THREE.Mesh(geomRightFlat, grainMaterial);
    meshRightFlat.rotation.y = -Math.PI / 2;
    meshRightFlat.position.x = 0.001; // Offset slightly right to avoid z-fighting
    rightLogGroup.add(meshRightFlat);
    logGroup.add(rightLogGroup);

    // --- 6. Glowing Laser Scanner Plane (For Step 2: Scanning) ---
    const laserGeometry = new THREE.PlaneGeometry(3.0, 3.0);
    const laserMaterial = new THREE.MeshBasicMaterial({
      color: 0xB8976A, // Brand Gold scan line
      transparent: true,
      opacity: 0.0, // Hidden at start
      side: THREE.DoubleSide,
      blending: THREE.NormalBlending,
    });
    const laserMesh = new THREE.Mesh(laserGeometry, laserMaterial);
    laserMesh.rotation.x = Math.PI / 2;
    scene.add(laserMesh);

    // Add glowing laser grid lines
    const laserGrid = new THREE.GridHelper(3.0, 20, 0xB8976A, 0x8C7451);
    laserGrid.position.y = 0.01;
    laserGrid.rotation.x = Math.PI / 2;
    laserGrid.material.transparent = true;
    laserGrid.material.opacity = 0.0; // Hidden at start
    laserMesh.add(laserGrid);

    // --- 7. Joint Assemblies (For Step 3: Mortise & Tenon Joinery) ---
    const jointGroup = new THREE.Group();
    scene.add(jointGroup);

    // The Mortise Block (Bottom Block with a slot)
    const mortiseBlock = new THREE.Group();
    const basePart1 = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.2, 0.8), grainMaterial);
    basePart1.position.set(-0.5, 0, 0);
    const basePart2 = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.2, 0.8), grainMaterial);
    basePart2.position.set(0.5, 0, 0);
    const bottomPart = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.4, 0.8), grainMaterial);
    bottomPart.position.set(0, -0.8, 0);
    mortiseBlock.add(basePart1, basePart2, bottomPart);
    jointGroup.add(mortiseBlock);

    // The Tenon Block (Top block with a protruding tongue)
    const tenonBlock = new THREE.Group();
    const topPart = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.0, 0.8), grainMaterial);
    topPart.position.set(0, 0.7, 0);
    const tonguePart = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.8, 0.76), grainMaterial); // Slightly thinner to slide in
    tonguePart.position.set(0, -0.2, 0);
    tenonBlock.add(topPart, tonguePart);
    jointGroup.add(tenonBlock);

    // Position joint group off-canvas initially
    jointGroup.position.set(0, -10, 0);

    // --- 8. Particle System Setup (Resin / Moisture / Dust) ---
    const particleCount = 1800;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const dustColor = new THREE.Color('#B8976A'); // Gold/Aura dust
    const moistureColor = new THREE.Color('#A8B5A0'); // Sage moisture

    for (let i = 0; i < particleCount * 3; i += 3) {
      // Cylinder distribution orbit
      const radius = 1.3 + Math.random() * 2.2;
      const angle = Math.random() * Math.PI * 2;
      const py = (Math.random() - 0.5) * 4.0;

      particlePositions[i] = radius * Math.cos(angle);
      particlePositions[i + 1] = py;
      particlePositions[i + 2] = radius * Math.sin(angle);

      // Color coding: alternate between moisture and dust
      const isMoisture = Math.random() > 0.4;
      const c = isMoisture ? moistureColor : dustColor;
      particleColors[i] = c.r;
      particleColors[i + 1] = c.g;
      particleColors[i + 2] = c.b;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.04,
      vertexColors: true,
      transparent: true,
      opacity: 0.85, // Increase opacity for visibility on light background
      sizeAttenuation: true,
      blending: THREE.NormalBlending, // Normal blending for light backgrounds
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // --- 9. Grid Overlay & Circular Compass Assist ---
    const spaceGrid = new THREE.GridHelper(16, 20, 0xB8976A, 0xE8E4DF); // Gold and warm grey grid lines
    spaceGrid.position.y = -2.5;
    spaceGrid.material.transparent = true;
    spaceGrid.material.opacity = 0.2; // Slightly more visible grid on white background
    scene.add(spaceGrid);

    // --- 10. Animation & Render Loop ---
    let frameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Retrieve state values safely
      const { activeStep: step, scrollProgress: prog, wireframeMode: wire } = stateRef.current;

      // Update wireframe property on all materials
      barkMaterial.wireframe = wire;
      ringsMaterial.wireframe = wire;
      grainMaterial.wireframe = wire;
      laserMaterial.wireframe = wire;

      // Continuous slow background rotation for life/movement
      const idleRotation = time * 0.05;

      // --- SCROLL-LINKED TRANSFORM MATRIX (Lerping targets) ---
      
      // Step 0: Raw Log Whole Sourcing
      if (step === 0) {
        // Position / Rotation
        logGroup.position.set(0, 0, 0);
        logGroup.rotation.set(0.3, idleRotation + prog * Math.PI, 0);
        leftLogGroup.position.set(0, 0, 0);
        rightLogGroup.position.set(0, 0, 0);

        // Laser scanner off
        laserMaterial.opacity = 0.0;
        laserGrid.material.opacity = 0.0;

        // Joint group off-screen
        jointGroup.position.set(0, -10, 0);

        // Cameras normal
        camera.position.set(0, 0, 7.5);
      }
      // Step 1: Kiln Seasoning
      else if (step === 1) {
        logGroup.position.set(0, 0, 0);
        // Turn log horizontally to represent chamber alignment
        const targetRotX = 0.2 + prog * 0.6;
        logGroup.rotation.set(targetRotX, idleRotation + Math.PI, 0.4);
        leftLogGroup.position.set(0, 0, 0);
        rightLogGroup.position.set(0, 0, 0);

        laserMaterial.opacity = 0.0;
        laserGrid.material.opacity = 0.0;

        jointGroup.position.set(0, -10, 0);
        
        // Zoom camera in slightly to show seasoning detail
        camera.position.set(0, 0, 7.5 - prog * 1.0);
      }
      // Step 2: Core Scanning & Split
      else if (step === 2) {
        // Split halves apart based on scroll progress
        const splitDist = 0.1 + prog * 1.5;
        leftLogGroup.position.set(-splitDist, 0, 0);
        rightLogGroup.position.set(splitDist, 0, 0);

        logGroup.position.set(0, 0, 0);
        logGroup.rotation.set(0, 0, 0);

        // Turn laser scan effect on
        laserMaterial.opacity = 0.45;
        laserGrid.material.opacity = 0.6;

        // Slide laser scan plane up and down
        laserMesh.position.y = Math.sin(time * 2.5) * 1.5;

        jointGroup.position.set(0, -10, 0);

        camera.position.set(0, 0, 6.5);
      }
      // Step 3: Artisan Joinery
      else if (step === 3) {
        // Hide standard log
        logGroup.position.set(0, -10, 0);

        // Position & slide the joints together
        jointGroup.position.set(0, 0, 0);
        jointGroup.rotation.set(0.4, idleRotation - prog * Math.PI * 0.5, 0);

        // Tenon block slides vertically into the Mortise block
        const slideY = 2.4 - Math.min(prog * 2.4, 2.4);
        tenonBlock.position.y = slideY;
        mortiseBlock.position.y = -0.5;

        laserMaterial.opacity = 0.0;
        laserGrid.material.opacity = 0.0;

        camera.position.set(0, 0, 6.0);
      }

      // Slowly swirl particles
      particles.rotation.y = time * 0.15;
      particles.rotation.x = time * 0.05;

      // Render scene
      renderer.render(scene, camera);
    };

    animate();

    // --- 11. Handle Responsiveness ---
    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      rendererRef.current.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // --- Cleanup Loop ---
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      if (rendererRef.current && containerRef.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        containerRef.current.removeChild(rendererRef.current.domElement);
      }
      // Dispose geometry/materials for memory management
      geomLeftBark.dispose();
      geomLeftFlat.dispose();
      geomRightBark.dispose();
      geomRightFlat.dispose();
      laserGeometry.dispose();
      basePart1.geometry.dispose();
      basePart2.geometry.dispose();
      bottomPart.geometry.dispose();
      topPart.geometry.dispose();
      tonguePart.geometry.dispose();
      particleGeometry.dispose();
      spaceGrid.dispose();
      laserGrid.dispose();

      barkTex.dispose();
      ringsTex.dispose();
      grainTex.dispose();

      barkMaterial.dispose();
      ringsMaterial.dispose();
      grainMaterial.dispose();
      laserMaterial.dispose();
      particleMaterial.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 1,
        pointerEvents: 'none', // Allow scrolling on overlays
      }}
    />
  );
}
