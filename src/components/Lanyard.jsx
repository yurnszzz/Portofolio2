/* eslint-disable react/no-unknown-property */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, extend, useFrame } from '@react-three/fiber';
import { useGLTF, Environment, Lightformer } from '@react-three/drei';
import { BallCollider, CuboidCollider, Physics, RigidBody, useRopeJoint, useSphericalJoint } from '@react-three/rapier';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';

// Assets from public/ directory
const cardGLB = '/card.glb';

import * as THREE from 'three';
import './Lanyard.css';

extend({ MeshLineGeometry, MeshLineMaterial });

// The card model's front face is UV-mapped to the LEFT half of the texture
// atlas and the back face to the RIGHT half (measured from card.glb). Each
// custom image is composited into its own half so the two faces render
// independently, aspect-preserving (no stretching).
const FRONT_UV_RECT = { x: 0, y: 0, w: 0.5, h: 0.755 };
const BACK_UV_RECT = { x: 0.5, y: 0, w: 0.5, h: 0.757 };

/**
 * Generates a CanvasTexture with repeating name text on a dark background.
 * Used as the strap/band texture instead of a static PNG.
 * Canvas height is tall enough for name to be legible on the band.
 */
function createStrapTexture(name = 'Hasan Shofiyyur Rahman', letterSpacing = 10) {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  // Dark background matching cosmic theme
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Repeating name text — large, bold, bright white
  ctx.font = '600 36px Inter, system-ui, sans-serif';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';

  const separator = '  ★  ';
  const text = `${name}${separator}`;
  const y = canvas.height / 2;

  // Lebar satu unit teks (nama + separator), termasuk extra spacing tiap huruf
  const getSpacedWidth = (str) => {
    let width = 0;
    for (const char of str) width += ctx.measureText(char).width + letterSpacing;
    return width;
  };

  // Gambar huruf demi huruf, x maju sebesar (lebar huruf + letterSpacing)
  const drawSpacedText = (str, startX) => {
    let x = startX;
    for (const char of str) {
      ctx.fillText(char, x, y);
      x += ctx.measureText(char).width + letterSpacing;
    }
    return x;
  };

  const unitWidth = getSpacedWidth(text);

  // Fill the full width with repeating spaced text
  let x = 0;
  while (x < canvas.width + unitWidth) {
    x = drawSpacedText(text, x);
  }

const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.flipY = false;   // <- tambahin baris ini
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.anisotropy = 16;
  texture.needsUpdate = true;
  return texture;
}

// ─────────────────────────────────────────────
// CARD SCALE MATH (critical — clip must align with rope)
//
// In card.glb, the clip (metal connector) sits at approximately
// y ≈ 1.2 in local model space.
//
// The visual group is offset inside the RigidBody by position=[0, Y_OFFSET, -0.05].
// The spherical joint attaches j3 to the card body at [0, JOINT_Y, 0].
//
// For the band to visually connect to the clip:
//   JOINT_Y = Y_OFFSET + (clip_local_y * SCALE)
//   JOINT_Y = Y_OFFSET + (1.2 * SCALE)
//
// Original:  SCALE=2.25  Y_OFFSET=-1.2  → JOINT_Y = -1.2 + 2.7 = 1.5 ✓
// New 2x:    SCALE=4.25  Y_OFFSET=-3.6  → JOINT_Y = -3.6 + 5.1 = 1.5 ✓
//
// Collider must also scale proportionally:
//   Original: [0.8, 1.125, 0.01]
//   Ratio: 4.25 / 2.25 = 1.889
//   New: [0.8*1.889, 1.125*1.889, 0.01] ≈ [1.51, 2.125, 0.01]
// ─────────────────────────────────────────────
const CARD_SCALE = 4.25;
const CARD_Y_OFFSET = -3.6;
const JOINT_Y = 1.5; // = CARD_Y_OFFSET + 1.2 * CARD_SCALE
const COLLIDER_HALF = [1.51, 2.125, 0.01];

export default function Lanyard({
  position = [0, 0, 30],
  gravity = [0, -40, 0],
  fov = 20,
  transparent = true,
  frontImage = null,
  backImage = null,
  imageFit = 'cover',
  lanyardWidth = 1
}) {
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);
  const wrapperRef = useRef(null);
  // Pause Rapier physics when hero is scrolled out of view.
  // Physics resumes from exact last position (no 'lompatan') — paused prop
  // freezes the simulation without touching R3F's render loop or clock.
  const [heroVisible, setHeroVisible] = useState(true);

  // Preload custom images at wrapper level — hide entire canvas via CSS opacity
  // until both images are ready. This prevents ANY flash of the library template
  // because CSS opacity:0 stops pixel painting before the GPU compositing stage.
  const frontLoaded = useLoadedImage(frontImage);
  const backLoaded = useLoadedImage(backImage);
  const imagesReady = (!frontImage || frontLoaded) && (!backImage || backLoaded);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const hero = document.getElementById('hero');
    if (!hero) return;
    const obs = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { threshold: 0 }
    );
    obs.observe(hero);
    return () => obs.disconnect();
  }, []);

  // Enable canvas pointer-events only when cursor is in the right half of the
  // viewport (where the card visually rests). Left half stays pass-through so
  // the hero button can be clicked.
  // setPointerCapture in Band's onPointerDown ensures that once a drag begins,
  // the browser keeps delivering pointermove/up to the canvas even if the CSS
  // value flips back to 'none' while the cursor crosses to the left.
  useEffect(() => {
    // R3F wraps <canvas> in an intermediate <div style="width:100%;height:100%">
    // that also needs its pointer-events toggled — targeting the canvas alone is not enough.
    const getR3FDiv = () => wrapperRef.current?.querySelector('div');
    const handleMouseMove = (e) => {
      const r3fDiv = getR3FDiv();
      if (!r3fDiv) return;
      r3fDiv.style.pointerEvents = e.clientX > window.innerWidth / 2 ? 'auto' : 'none';
    };
    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Don't render on mobile for performance
  if (isMobile) return null;

  return (
    <div
      className="lanyard-wrapper"
      ref={wrapperRef}
      style={{ opacity: imagesReady ? 1 : 0 }}
    >
      <Canvas
        camera={{ position: position, fov: fov }}
        dpr={[1, 2]}
        gl={{ alpha: transparent }}
        onCreated={({ gl }) => {
          gl.setClearColor(new THREE.Color(0x000000), transparent ? 0 : 1);
          // Start with pointer-events off; mousemove handler enables it on right half
          gl.domElement.style.pointerEvents = 'none';
        }}
      >
        <ambientLight intensity={Math.PI} />
        <Physics gravity={gravity} timeStep={1 / 60} paused={!heroVisible}>
          <Band
            frontImage={frontImage}
            backImage={backImage}
            frontLoadedImg={frontLoaded}
            backLoadedImg={backLoaded}
            imageFit={imageFit}
            lanyardWidth={lanyardWidth}
          />
        </Physics>
        <Environment blur={0.75}>
          <Lightformer intensity={2} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
          <Lightformer intensity={3} color="white" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
          <Lightformer intensity={3} color="white" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
          <Lightformer intensity={10} color="white" position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]} />
        </Environment>
      </Canvas>
    </div>
  );
}

/**
 * Hook: loads an image URL (including SVG) into an HTMLImageElement.
 * SVGs are rasterized by the browser when drawn onto a canvas, so this
 * lets us feed them to Three.js which normally can't handle SVG textures.
 */
function useLoadedImage(src) {
  const [image, setImage] = useState(null);
  useEffect(() => {
    if (!src) return;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => setImage(img);
    img.onerror = () => console.warn('[Lanyard] Failed to load image:', src);
    img.src = src;
  }, [src]);
  return image;
}

function Band({
  maxSpeed = 50,
  minSpeed = 0,
  frontImage = null,
  backImage = null,
  frontLoadedImg = null,
  backLoadedImg = null,
  imageFit = 'cover',
  lanyardWidth = 1
}) {
  const band = useRef(),
    fixed = useRef(),
    j1 = useRef(),
    j2 = useRef(),
    j3 = useRef(),
    card = useRef();
  const vec = new THREE.Vector3(),
    ang = new THREE.Vector3(),
    rot = new THREE.Vector3(),
    dir = new THREE.Vector3();
  const segmentProps = { type: 'dynamic', canSleep: true, colliders: false, angularDamping: 4, linearDamping: 4 };
  const { nodes, materials } = useGLTF(cardGLB);

  // Dynamic strap texture with repeating name
  const strapTexture = useMemo(() => createStrapTexture(), []);

  // Use pre-loaded images from parent (no duplicate loading)
  const frontImg = frontLoadedImg;
  const backImg = backLoadedImg;

  const cardMap = useMemo(() => {
    const baseMap = materials.base.map;
    if (!frontImage && !backImage) return baseMap;

    const baseImg = baseMap.image;
    const W = baseImg.width;
    const H = baseImg.height;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return baseMap;
    ctx.drawImage(baseImg, 0, 0, W, H);

    const drawFitted = (img, rect) => {
      const rx = rect.x * W;
      const ry = rect.y * H;
      const rw = rect.w * W;
      const rh = rect.h * H;
      const pick = imageFit === 'contain' ? Math.min : Math.max;
      const scale = pick(rw / img.width, rh / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      const dx = rx + (rw - dw) / 2;
      const dy = ry + (rh - dh) / 2;
      ctx.save();
      ctx.beginPath();
      ctx.rect(rx, ry, rw, rh);
      ctx.clip();
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.restore();
    };

    if (frontImage && frontImg) drawFitted(frontImg, FRONT_UV_RECT);
    if (backImage && backImg) drawFitted(backImg, BACK_UV_RECT);

    const composite = new THREE.CanvasTexture(canvas);
    composite.colorSpace = THREE.SRGBColorSpace;
    composite.flipY = baseMap.flipY;
    composite.anisotropy = 16;
    composite.needsUpdate = true;
    return composite;
  }, [frontImage, backImage, imageFit, frontImg, backImg, materials.base.map]);

  const [curve] = useState(
    () =>
      new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()])
  );
  const [dragged, drag] = useState(false);
  const [hovered, hover] = useState(false);

  // Shortened rope segments (0.7 instead of 1) so the larger card
  // doesn't hang too far below the viewport top edge
  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 0.7]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 0.7]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 0.7]);
  // Spherical joint — j3 connects to card body at [0, JOINT_Y, 0]
  // This ensures the band visually meets the metal clip on the card model
  useSphericalJoint(j3, card, [
    [0, 0, 0],
    [0, JOINT_Y, 0]
  ]);

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = dragged ? 'grabbing' : 'grab';
      return () => void (document.body.style.cursor = 'auto');
    }
  }, [hovered, dragged]);

  useFrame((state, delta) => {
    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      // Wake ALL bodies — no boundary checks, no clamping, fully free movement
      [card, j1, j2, j3, fixed].forEach(ref => ref.current?.wakeUp());
      card.current?.setNextKinematicTranslation({ x: vec.x - dragged.x, y: vec.y - dragged.y, z: vec.z - dragged.z });
    }
    if (fixed.current) {
      [j1, j2].forEach(ref => {
        if (!ref.current.lerped) ref.current.lerped = new THREE.Vector3().copy(ref.current.translation());
        const clampedDistance = Math.max(0.1, Math.min(1, ref.current.lerped.distanceTo(ref.current.translation())));
        ref.current.lerped.lerp(
          ref.current.translation(),
          delta * (minSpeed + clampedDistance * (maxSpeed - minSpeed))
        );
      });
      curve.points[0].copy(j3.current.translation());
      curve.points[1].copy(j2.current.lerped);
      curve.points[2].copy(j1.current.lerped);
      curve.points[3].copy(fixed.current.translation());
      band.current.geometry.setPoints(curve.getPoints(32));
      ang.copy(card.current.angvel());
      rot.copy(card.current.rotation());
      card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z });
    }
  });

  curve.curveType = 'chordal';

  return (
    <>
      {/* Anchor group — positioned at top-right of 3D world.
          With camera at z=13, fov=30: visible y-range ≈ ±3.5, x-range ≈ ±6.2 (16:9).
          y=4 is above viewport (rope comes from top edge).
          x=4 shifts the anchor to the right side. */}
      <group position={[4, 5, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody position={[0.5, 0, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1, 0, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.5, 0, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[2, 0, 0]} ref={card} {...segmentProps} type={dragged ? 'kinematicPosition' : 'dynamic'}>
          <CuboidCollider args={COLLIDER_HALF} />
          <group
            scale={CARD_SCALE}
            position={[0, CARD_Y_OFFSET, -0.05]}
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerUp={e => (e.target.releasePointerCapture(e.pointerId), drag(false))}
            onPointerDown={e => (
              e.target.setPointerCapture(e.pointerId),
              drag(new THREE.Vector3().copy(e.point).sub(vec.copy(card.current.translation())))
            )}
          >
            <mesh geometry={nodes.card.geometry}>
              <meshPhysicalMaterial
                map={cardMap}
                map-anisotropy={16}
                clearcoat={1}
                clearcoatRoughness={0.15}
                roughness={0.9}
                metalness={0.8}
              />
            </mesh>
            <mesh geometry={nodes.clip.geometry} material={materials.metal} material-roughness={0.3} />
            <mesh geometry={nodes.clamp.geometry} material={materials.metal} />
          </group>
        </RigidBody>
      </group>
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial
          color="white"
          depthTest={false}
          resolution={[1000, 1000]}
          useMap
          map={strapTexture}
          repeat={[1, 1]}
          lineWidth={lanyardWidth}
        />
      </mesh>
    </>
  );
}
