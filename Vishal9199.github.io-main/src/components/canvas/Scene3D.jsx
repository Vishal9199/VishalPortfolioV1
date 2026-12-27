import React, { useRef, useState, useEffect, Component } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Icosahedron } from '@react-three/drei';
import * as THREE from 'three';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

const Particles = ({ count = 90, color }) => {
  const [points, setPoints] = useState(null);

  useEffect(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 12;
      p[i * 3 + 1] = (Math.random() - 0.5) * 9;
      p[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    setPoints(p);
  }, [count]);

  if (!points) return null;

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={points} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.032} color={color} transparent opacity={0.45} sizeAttenuation />
    </points>
  );
};

const WireframeCore = ({ accentColor, secondaryColor }) => {
  const meshRef = useRef();
  const ringRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.09;
      meshRef.current.rotation.y = t * 0.13;
      meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, 2.2 + state.pointer.x * 0.35, 0.04);
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, state.pointer.y * 0.25, 0.04);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.1;
      ringRef.current.position.x = THREE.MathUtils.lerp(ringRef.current.position.x, 2.2 + state.pointer.x * 0.2, 0.03);
      ringRef.current.position.y = THREE.MathUtils.lerp(ringRef.current.position.y, state.pointer.y * 0.15, 0.03);
    }
  });

  return (
    <>
      <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.4}>
        <Icosahedron ref={meshRef} args={[1.55, 1]} position={[2.2, 0, -1]}>
          <meshBasicMaterial color={accentColor} wireframe transparent opacity={0.18} />
        </Icosahedron>
      </Float>
      <mesh ref={ringRef} position={[2.2, 0, -1.2]} rotation={[1.2, 0.3, 0]}>
        <torusGeometry args={[2.35, 0.012, 8, 90]} />
        <meshBasicMaterial color={secondaryColor} transparent opacity={0.28} />
      </mesh>
    </>
  );
};

const Scene3D = ({ theme = 'dark' }) => {
  const accentColor = theme === 'dark' ? '#10f5a0' : '#059669';
  const secondaryColor = theme === 'dark' ? '#38bdf8' : '#0284c7';

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        opacity: theme === 'dark' ? 0.78 : 0.42,
      }}
    >
      <WebGLErrorBoundary>
        <Canvas camera={{ position: [0, 0, 6.2], fov: 50 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
          <ambientLight intensity={0.6} />
          <WireframeCore accentColor={accentColor} secondaryColor={secondaryColor} />
          <Particles count={90} color={accentColor} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
};

export default Scene3D;
