import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { useRef } from 'react';

function Sculpture() {
  const group = useRef(null);
  const inner = useRef(null);

  useFrame((state, delta) => {
    if (!group.current || !inner.current) return;
    const scroll = Math.min(window.scrollY / window.innerHeight, 1);
    group.current.rotation.y += delta * 0.12;
    group.current.rotation.x += (state.pointer.y * 0.18 - group.current.rotation.x) * 0.035;
    group.current.rotation.z += (state.pointer.x * 0.15 - group.current.rotation.z) * 0.035;
    group.current.position.y = -scroll * 0.16;
    inner.current.rotation.y -= delta * 0.22;
    inner.current.rotation.x += delta * 0.1;
  });

  return (
    <Float speed={0.8} rotationIntensity={0.12} floatIntensity={0.16}>
      <group ref={group}>
        <mesh>
          <icosahedronGeometry args={[1.08, 1]} />
          <meshPhysicalMaterial
            color="#9bb8dc"
            metalness={0.86}
            roughness={0.2}
            clearcoat={0.9}
            clearcoatRoughness={0.12}
            flatShading
          />
        </mesh>
        <mesh scale={0.68}>
          <icosahedronGeometry args={[1, 1]} />
          <meshPhysicalMaterial
            color="#10223c"
            metalness={0.72}
            roughness={0.15}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>
        <group ref={inner}>
          <mesh scale={0.44}>
            <icosahedronGeometry args={[1, 1]} />
            <meshPhysicalMaterial
              color="#56b7f8"
              metalness={0.7}
              roughness={0.18}
              emissive="#0b4a76"
              emissiveIntensity={0.4}
            />
          </mesh>
          <mesh rotation={[0.8, 0.25, 0.2]}>
            <torusGeometry args={[0.77, 0.012, 8, 100]} />
            <meshStandardMaterial color="#d5eaff" metalness={0.9} roughness={0.23} />
          </mesh>
        </group>
        <mesh rotation={[1.15, 0.2, -0.5]}>
          <torusGeometry args={[1.34, 0.009, 6, 120]} />
          <meshStandardMaterial color="#6d9de4" metalness={0.85} roughness={0.3} />
        </mesh>
        <mesh rotation={[0.2, 1.05, 0.45]}>
          <torusGeometry args={[1.46, 0.006, 6, 120]} />
          <meshStandardMaterial color="#83a9e0" metalness={0.8} roughness={0.3} />
        </mesh>
      </group>
    </Float>
  );
}

function Scene3D() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 4.9], fov: 42 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      aria-label="Interactive 3D geometric PondyByte sculpture"
    >
      <ambientLight intensity={1.1} color="#f2f7ff" />
      <directionalLight position={[4, 4, 3]} intensity={3.2} color="#ffffff" />
      <pointLight position={[-3, 1, 2]} intensity={28} color="#78c8ff" />
      <pointLight position={[2, -2, -2]} intensity={18} color="#3b82f6" />
      <Sculpture />
    </Canvas>
  );
}

export default Scene3D;
