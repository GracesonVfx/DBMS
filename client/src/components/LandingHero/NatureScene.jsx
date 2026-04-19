// client/src/components/LandingHero/NatureScene.jsx
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const FLOWER_COUNT = 15000;
const CHUNK_SIZE = 40;
const HILL_HEIGHT = 4;

function FlowerChunk({ zOffset, speed }) {
  const groupRef = useRef();

  const { matrices, colors, floorPositions } = useMemo(() => {
    const mats = new Float32Array(FLOWER_COUNT * 16);
    const cols = new Float32Array(FLOWER_COUNT * 3);
    const dummy = new THREE.Object3D();
    const colorObj = new THREE.Color();

    for (let i = 0; i < FLOWER_COUNT; i++) {
        const x = (Math.random() - 0.5) * CHUNK_SIZE;
        const z = (Math.random() - 0.5) * CHUNK_SIZE;

        // Creating organic rolling hills using sine waves
        const y = Math.sin(x * 0.15) * Math.cos(z * 0.15) * HILL_HEIGHT 
                + Math.sin(x * 0.3) * 1 
                + Math.cos(z * 0.25) * 1.5;

        // We place the flower slightly above the ground layer
        dummy.position.set(x, y + (Math.random() * 0.5 + 0.2), z);
        
        // Random orientations
        dummy.rotation.x = (Math.random() - 0.5) * 0.5;
        dummy.rotation.y = Math.random() * Math.PI;
        dummy.rotation.z = (Math.random() - 0.5) * 0.5;

        // Size variation
        const scale = Math.random() * 0.15 + 0.05;
        dummy.scale.set(scale, scale, scale);
        dummy.updateMatrix();
        dummy.matrix.toArray(mats, i * 16);

        // Colors: rich yellows, warm oranges, occasional bright yellow
        const rand = Math.random();
        if (rand > 0.9) colorObj.set('#FFF176'); // Bright pale
        else if (rand > 0.7) colorObj.set('#FFCA28'); // Gold
        else if (rand > 0.5) colorObj.set('#FF8F00'); // Deep Orange
        else colorObj.set('#FFB300'); // Standard Yellow

        cols[i * 3] = colorObj.r;
        cols[i * 3 + 1] = colorObj.g;
        cols[i * 3 + 2] = colorObj.b;
    }

    // Prepare floor geometry matching the hills
    const floorSegments = 40;
    const floorPos = new Float32Array((floorSegments + 1) * (floorSegments + 1) * 3);
    let idx = 0;
    for (let i = 0; i <= floorSegments; i++) {
        for (let j = 0; j <= floorSegments; j++) {
            const x = (j / floorSegments - 0.5) * CHUNK_SIZE;
            const z = (i / floorSegments - 0.5) * CHUNK_SIZE;
            const y = Math.sin(x * 0.15) * Math.cos(z * 0.15) * HILL_HEIGHT 
                    + Math.sin(x * 0.3) * 1 
                    + Math.cos(z * 0.25) * 1.5;
            
            floorPos[idx++] = x;
            floorPos[idx++] = y;
            floorPos[idx++] = z;
        }
    }

    return { matrices: mats, colors: cols, floorPositions: floorPos };
  }, []);

  const floorGeometry = useMemo(() => {
     const geo = new THREE.PlaneGeometry(CHUNK_SIZE, CHUNK_SIZE, 40, 40);
     geo.setAttribute('position', new THREE.BufferAttribute(floorPositions, 3));
     geo.computeVertexNormals();
     geo.rotateX(-Math.PI / 2); // default plane is XY, our generated positions are mostly correct but plane geometry generator puts them flat.
     // Wait, if we generated x, y, z manually, we shouldn't use PlaneGeometry's array directly if we rotate it after.
     // Let's just create a completely fresh buffer geometry or just map the Y values of standard plane.
     const freshGeo = new THREE.PlaneGeometry(CHUNK_SIZE, CHUNK_SIZE, 40, 40);
     const posArray = freshGeo.attributes.position.array;
     for(let i=0; i<posArray.length; i+=3) {
         const x = posArray[i];
         const y = posArray[i+1]; // Standard plane y corresponds to our Z before rotation, but let's just map strictly.
         const realZ = -y; // Because standard plane faces +Z.
         const hillY = Math.sin(x * 0.15) * Math.cos(realZ * 0.15) * HILL_HEIGHT 
                     + Math.sin(x * 0.3) * 1 
                     + Math.cos(realZ * 0.25) * 1.5;
         posArray[i+2] = hillY; // Z in geometry becomes Y after rotateX(-PI/2).
     }
     freshGeo.computeVertexNormals();
     return freshGeo;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    // Moving the camera forward is equivalent to moving chunks towards +Z
    groupRef.current.position.z += speed * delta;

    // Reset when far behind camera
    if (groupRef.current.position.z > CHUNK_SIZE) {
      groupRef.current.position.z -= CHUNK_SIZE * 3;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, zOffset]}>
      {/* Rolling Hills Ground */}
      <mesh geometry={floorGeometry} rotation={[-Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#0A220A" roughness={1} />
      </mesh>

      {/* Flower Instances */}
      <instancedMesh args={[null, null, FLOWER_COUNT]}>
        {/* We use circle/plane so they look like flat petals, or a sphere. Simple cross planes are great. */}
        <planeGeometry args={[0.5, 0.5]} />
        <meshStandardMaterial 
            roughness={0.5} 
            side={THREE.DoubleSide} 
            alphaTest={0.5} 
        />
        <instancedBufferAttribute attach="instanceMatrix" count={FLOWER_COUNT} array={matrices} itemSize={16} />
        <instancedBufferAttribute attach="instanceColor" count={FLOWER_COUNT} array={colors} itemSize={3} />
      </instancedMesh>
    </group>
  );
}

function FloatingSpores() {
    const meshRef = useRef();
    const count = 500;
    
    const { positions, phases, speeds } = useMemo(() => {
        const pos = new Float32Array(count * 3);
        const pha = new Float32Array(count);
        const spd = new Float32Array(count);
        for(let i=0; i<count; i++) {
            pos[i*3] = (Math.random() - 0.5) * 40;
            pos[i*3+1] = Math.random() * 15;
            pos[i*3+2] = (Math.random() - 0.5) * 40;
            pha[i] = Math.random() * Math.PI * 2;
            spd[i] = Math.random() * 0.5 + 0.2;
        }
        return { positions: pos, phases: pha, speeds: spd };
    }, []);

    useFrame((state, delta) => {
        const time = state.clock.elapsedTime;
        const posArray = meshRef.current.geometry.attributes.position.array;
        
        for(let i=0; i<count; i++) {
            const i3 = i * 3;
            // Wandering motion
            posArray[i3] += Math.sin(time * speeds[i] + phases[i]) * 0.02;
            posArray[i3+1] += Math.cos(time * speeds[i]*0.5 + phases[i]) * 0.01;
            posArray[i3+2] += Math.sin(time * speeds[i]*0.8 + phases[i]) * 0.02;
            
            // Loop bounds
            if(posArray[i3] > 20) posArray[i3] = -20;
            if(posArray[i3] < -20) posArray[i3] = 20;
            if(posArray[i3+2] > 20) posArray[i3+2] = -20;
            if(posArray[i3+2] < -20) posArray[i3+2] = 20;
        }
        meshRef.current.geometry.attributes.position.needsUpdate = true;
    });

    return (
        <points ref={meshRef}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
            </bufferGeometry>
            <pointsMaterial size={0.06} color="#FFF59D" transparent opacity={0.6} depthWrite={false} blending={THREE.AdditiveBlending} />
        </points>
    );
}

function NatureScene({ scrollProgress }) {
  const speed = 4; // Forward speed

  return (
    <group position={[0, -5, 0]}>
      {/* Lighting tailored for bright sunshine over yellow flowers */}
      <ambientLight intensity={0.4} color="#FFFDE7" />
      <directionalLight position={[10, 20, 5]} intensity={1.5} color="#FFF8E1" castShadow />
      <pointLight position={[-5, 5, 0]} intensity={0.8} color="#FFD54F" />

      {/* Infinite Scrolling Flora Chunks */}
      <FlowerChunk zOffset={0} speed={speed} />
      <FlowerChunk zOffset={-CHUNK_SIZE} speed={speed} />
      <FlowerChunk zOffset={-CHUNK_SIZE * 2} speed={speed} />

      {/* Particles to provide depth and magic */}
      <FloatingSpores />

      {/* Sunny Atmosphere Fog */}
      <fog attach="fog" args={['#dcb13a', 10, 45]} />
    </group>
  );
}

export default NatureScene;