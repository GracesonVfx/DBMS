// client/src/components/ThreeD/FramedArtwork.jsx
import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, useTexture, useAspect } from '@react-three/drei';
import * as THREE from 'three';

function ArtFrame({ imageUrl, frameColor = '#3E2723' }) {
  const meshRef = useRef();
  const canvasRef = useRef();

  // Load artwork texture
  const artworkTexture = useLoader(THREE.TextureLoader, imageUrl);
  artworkTexture.colorSpace = THREE.SRGBColorSpace;

  // Calculate aspect ratio
  const aspect = useMemo(() => {
    if (artworkTexture.image) {
      return artworkTexture.image.width / artworkTexture.image.height;
    }
    return 4 / 3;
  }, [artworkTexture]);

  const canvasWidth = 3 * aspect;
  const canvasHeight = 3;
  const frameDepth = 0.15;
  const frameBorder = 0.25;
  const outerWidth = canvasWidth + frameBorder * 2;
  const outerHeight = canvasHeight + frameBorder * 2;

  // Load additional frame textures (only the ones that are not empty)
  const [frameAlphaMap, frameNormalMap] = useLoader(THREE.TextureLoader, [
    '/textures/frame-alpha.png',
    '/textures/frame-normal.jpg',
  ]);

  // Frame material
  const frameMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: frameColor, // fallback color instead of empty diffuse map
      alphaMap: frameAlphaMap,
      transparent: true,
      alphaTest: 0.1, // prevents sorting issues with transparent areas
      normalMap: frameNormalMap,
      roughness: 0.7,
      metalness: 0.3,
    });
  }, [frameAlphaMap, frameNormalMap, frameColor]);

  // Subtle floating animation
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.03;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.02;
    }
  });

  return (
    <group ref={meshRef}>
      {/* Frame - four border pieces */}
      {/* Top */}
      <mesh position={[0, canvasHeight / 2 + frameBorder / 2, 0]} material={frameMaterial}>
        <boxGeometry args={[outerWidth, frameBorder, frameDepth]} />
      </mesh>
      {/* Bottom */}
      <mesh position={[0, -(canvasHeight / 2 + frameBorder / 2), 0]} material={frameMaterial}>
        <boxGeometry args={[outerWidth, frameBorder, frameDepth]} />
      </mesh>
      {/* Left */}
      <mesh position={[-(canvasWidth / 2 + frameBorder / 2), 0, 0]} material={frameMaterial}>
        <boxGeometry args={[frameBorder, canvasHeight, frameDepth]} />
      </mesh>
      {/* Right */}
      <mesh position={[canvasWidth / 2 + frameBorder / 2, 0, 0]} material={frameMaterial}>
        <boxGeometry args={[frameBorder, canvasHeight, frameDepth]} />
      </mesh>

      {/* Inner lip / rabbet */}
      {/* Top inner */}
      <mesh position={[0, canvasHeight / 2 + 0.02, 0.02]} material={frameMaterial}>
        <boxGeometry args={[canvasWidth + 0.04, 0.04, frameDepth + 0.04]} />
      </mesh>
      {/* Bottom inner */}
      <mesh position={[0, -(canvasHeight / 2 + 0.02), 0.02]} material={frameMaterial}>
        <boxGeometry args={[canvasWidth + 0.04, 0.04, frameDepth + 0.04]} />
      </mesh>
      {/* Left inner */}
      <mesh position={[-(canvasWidth / 2 + 0.02), 0, 0.02]} material={frameMaterial}>
        <boxGeometry args={[0.04, canvasHeight + 0.04, frameDepth + 0.04]} />
      </mesh>
      {/* Right inner */}
      <mesh position={[canvasWidth / 2 + 0.02, 0, 0.02]} material={frameMaterial}>
        <boxGeometry args={[0.04, canvasHeight + 0.04, frameDepth + 0.04]} />
      </mesh>

      {/* Canvas / Artwork */}
      <mesh ref={canvasRef} position={[0, 0, 0.01]}>
        <planeGeometry args={[canvasWidth, canvasHeight]} />
        <meshStandardMaterial
          map={artworkTexture}
          roughness={0.8}
          metalness={0}
        />
      </mesh>

      {/* Canvas backing */}
      <mesh position={[0, 0, -frameDepth / 2 + 0.01]}>
        <planeGeometry args={[canvasWidth + 0.1, canvasHeight + 0.1]} />
        <meshStandardMaterial color="#2C1810" roughness={1} />
      </mesh>


    </group>
  );
}

function FramedArtworkViewer({ imageUrl, width = '100%', height = '500px' }) {
  return (
    <div style={{ width, height, borderRadius: '12px', overflow: 'hidden' }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#1a1a1a']} />

        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <spotLight
          position={[0, 5, 5]}
          angle={0.4}
          penumbra={0.8}
          intensity={1.5}
          castShadow
          color="#FFF8E1"
        />
        <pointLight position={[-3, 2, 3]} intensity={0.3} color="#B8D4A3" />
        <pointLight position={[3, -1, 2]} intensity={0.2} color="#D4AF57" />

        <Suspense fallback={null}>
          <ArtFrame imageUrl={imageUrl} />
          <ContactShadows
            position={[0, -2.2, 0]}
            opacity={0.4}
            scale={8}
            blur={2}
            far={4}
          />
        </Suspense>

        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={3}
          maxDistance={8}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.5}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}

export { ArtFrame };
export default FramedArtworkViewer;