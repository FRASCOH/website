import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const FloatingObject = () => {
  const meshRef = useRef();
  const scrollTargetRef = useRef(0);
  const smoothScrollRef = useRef(0);
  const prefersReducedRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    prefersReducedRef.current = mediaQuery.matches;

    const handleMotionChange = (e) => {
      prefersReducedRef.current = e.matches;
    };
    mediaQuery.addEventListener('change', handleMotionChange);

    scrollTargetRef.current = window.scrollY;
    smoothScrollRef.current = window.scrollY;

    const onScroll = () => {
      scrollTargetRef.current = window.scrollY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      mediaQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);
    const prefersReduced = prefersReducedRef.current;

    smoothScrollRef.current +=
      (scrollTargetRef.current - smoothScrollRef.current) * (1 - Math.exp(-7 * dt));

    const scrollRot = prefersReduced ? 0 : smoothScrollRef.current * 0.00045;
    meshRef.current.rotation.x = time * 0.15 + scrollRot * 0.6;
    meshRef.current.rotation.y = time * 0.2 + scrollRot;

    meshRef.current.position.y = Math.sin(time * 0.5) * 0.3 - smoothScrollRef.current * 0.0008;
    meshRef.current.position.x = Math.cos(time * 0.3) * 0.2;
    meshRef.current.position.z = prefersReduced
      ? 0
      : -Math.min(smoothScrollRef.current * 0.0006, 0.9);
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2, 10]} />
        <MeshDistortMaterial
          color="#00e5ff"
          speed={2}
          distort={0.3}
          radius={1}
          wireframe
        />
      </mesh>
    </Float>
  );
};

const WindParticles = ({ count = 1000 }) => {
  const pointsRef = useRef();

  // Genera posizioni casuali per le particelle
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20; // X
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20; // Y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10; // Z
    }
    return pos;
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();
    const posAttr = pointsRef.current.geometry.attributes.position;
    const arr = posAttr.array;
    const len = arr.length;
    const step = Math.min(delta, 0.05) * 1.2;

    // Effetto vento: movimento da sinistra a destra
    for (let i = 0; i < len; i += 3) {
      let x = arr[i] + step;
      if (x > 10) x = -10;
      arr[i] = x;
    }
    posAttr.needsUpdate = true;

    // Leggera oscillazione verticale
    pointsRef.current.rotation.y = time * 0.05;
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#00ff88"
        size={0.05}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
};

const Scene3D = () => {
  return (
    <div className="scene-container">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
        <pointLight position={[-10, -10, -10]} color="#00e5ff" intensity={0.5} />
        
        <FloatingObject />
        <WindParticles count={1500} />
      </Canvas>
    </div>
  );
};

export default Scene3D;
