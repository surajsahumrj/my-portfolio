import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Stars, Sparkles, OrbitControls, useTexture } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { useRef, useEffect, useMemo } from 'react';
import * as THREE from 'three';

function HolographicRings() {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.x = state.clock.elapsedTime * 0.15;
    group.current.rotation.y = state.clock.elapsedTime * 0.2;
    group.current.rotation.z = state.clock.elapsedTime * 0.1;
  });

  return (
    <group ref={group}>
      {[2.2, 2.8, 3.4].map((radius, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, i * Math.PI / 4]}>
          <ringGeometry args={[radius, radius + 0.02, 64]} />
          <meshBasicMaterial 
            color={i % 2 === 0 ? "#5eead4" : "#d946ef"} 
            transparent 
            opacity={0.4 - i * 0.1} 
            side={THREE.DoubleSide} 
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function ParticleGalaxy() {
  const points = useRef<THREE.Points>(null);
  
  const particlesCount = 1000;
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(particlesCount * 3);
    const col = new Float32Array(particlesCount * 3);
    const colorA = new THREE.Color('#5eead4');
    const colorB = new THREE.Color('#d946ef');
    
    for (let i = 0; i < particlesCount; i++) {
      // Galaxy swirl math
      const radius = Math.random() * 15;
      const spinAngle = radius * 0.5;
      const branchAngle = ((i % 3) * Math.PI * 2) / 3;
      
      const x = Math.cos(branchAngle + spinAngle) * radius + (Math.random() - 0.5) * (radius * 0.2);
      const y = (Math.random() - 0.5) * 2;
      const z = Math.sin(branchAngle + spinAngle) * radius + (Math.random() - 0.5) * (radius * 0.2);
      
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      
      const mixedColor = colorA.clone().lerp(colorB, Math.random());
      col[i * 3] = mixedColor.r;
      col[i * 3 + 1] = mixedColor.g;
      col[i * 3 + 2] = mixedColor.b;
    }
    return [pos, col];
  }, []);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.03;
    }
  });

  return (
    <points ref={points} position={[0, -4, -5]} rotation={[-0.2, 0, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={particlesCount} array={positions} itemSize={3} args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" count={particlesCount} array={colors} itemSize={3} args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} vertexColors transparent blending={THREE.AdditiveBlending} depthWrite={false} sizeAttenuation={true} opacity={0.6} />
    </points>
  );
}

function Orb() {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, state.pointer.y * 0.35, 0.08);
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, state.pointer.x * 0.5 + state.clock.elapsedTime * 0.12, 0.06);
  });

  return (
    <group ref={group}>
      <Float speed={1.5} rotationIntensity={0.8} floatIntensity={1.5}>
        <mesh position={[-1.4, 0.4, 0]}>
          <icosahedronGeometry args={[0.85, 2]} />
          <meshStandardMaterial color="#5eead4" emissive="#145a53" emissiveIntensity={0.8} metalness={0.7} roughness={0.15} wireframe={false} />
        </mesh>
        {/* Wireframe overlay */}
        <mesh position={[-1.4, 0.4, 0]} scale={1.01}>
          <icosahedronGeometry args={[0.85, 2]} />
          <meshBasicMaterial color="#5eead4" wireframe transparent opacity={0.3} blending={THREE.AdditiveBlending} />
        </mesh>
        {/* soft glow duplicate for bloom-like effect */}
        <mesh position={[-1.4, 0.4, 0]} scale={1.08} renderOrder={-1}>
          <icosahedronGeometry args={[0.85, 2]} />
          <meshBasicMaterial color="#5eead4" transparent opacity={0.12} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      </Float>
      <Float speed={1.1} rotationIntensity={1.2} floatIntensity={2}>
        <mesh position={[1.2, -0.4, -0.2]}>
          <torusKnotGeometry args={[0.7, 0.18, 180, 24]} />
          <meshStandardMaterial color="#8b5cf6" emissive="#2b124c" emissiveIntensity={0.85} metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[1.2, -0.4, -0.2]} scale={1.06} renderOrder={-1}>
          <torusKnotGeometry args={[0.7, 0.18, 180, 24]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.08} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      </Float>
      <Float speed={1.8} rotationIntensity={0.6} floatIntensity={2.2}>
        <mesh position={[0.2, 1.2, -0.9]}>
          <dodecahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial color="#60a5fa" emissive="#163d66" emissiveIntensity={0.8} metalness={0.4} roughness={0.1} />
        </mesh>
      </Float>
      <HolographicRings />
    </group>
  );
}

function Grid() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.position.x = THREE.MathUtils.lerp(mesh.current.position.x, state.pointer.x * 0.28, 0.06);
    mesh.current.position.y = THREE.MathUtils.lerp(mesh.current.position.y, state.pointer.y * 0.16, 0.06);
    mesh.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.02) * 0.02;
    // Animate grid moving forward
    const offset = (state.clock.elapsedTime * 0.5) % 1;
    mesh.current.position.z = offset;
  });

  return (
    <mesh ref={mesh} rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.2, 0]}>
      <planeGeometry args={[40, 40, 64, 64]} />
      <meshStandardMaterial color="#0a0a0a" emissive="#050505" wireframe={true} transparent opacity={0.15} />
    </mesh>
  );
}

function CameraRig({ intro = false }: { intro?: boolean }) {
  const { camera } = useThree();
  const rig = useRef({ x: 0, y: 0, z: 6 });
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const targetZ = 5.6 + Math.sin(t * 0.08) * 0.18 + (intro ? Math.max(0, 1 - Math.exp(-t * 0.6)) * -0.5 : 0);
    rig.current.z = THREE.MathUtils.lerp(rig.current.z, targetZ, 0.04);
    const targetX = state.pointer.x * 0.8;
    const targetY = state.pointer.y * 0.45;
    rig.current.x = THREE.MathUtils.lerp(rig.current.x, targetX, 0.06);
    rig.current.y = THREE.MathUtils.lerp(rig.current.y, -targetY, 0.06);

    camera.position.x = rig.current.x;
    camera.position.y = rig.current.y;
    camera.position.z = rig.current.z;
    camera.lookAt(0, 0.2, 0);
    if ("fov" in camera) { (camera as THREE.PerspectiveCamera).fov = 42 + Math.sin(t * 0.03) * 0.4; }
    camera.updateProjectionMatrix();
  });
  return null;
}

export function HeroScene({ intro = false }: { intro?: boolean }) {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.2]} gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}>
        <color attach="background" args={['#020202']} />
        <fog attach="fog" args={["#020202", 5, 25]} />
        <ambientLight intensity={0.2} />
        <directionalLight position={[4, 5, 4]} intensity={2.5} color="#5eead4" />
        <pointLight position={[-5, -2, 4]} intensity={20} color="#8b5cf6" />
        <pointLight position={[0, 4, 3]} intensity={10} color="#60a5fa" />

        <CameraRig intro={intro} />

        <Orb />
        <Grid />
        <ParticleGalaxy />

        <Stars radius={60} depth={40} count={1500} factor={8} fade speed={0.5} saturation={0} />
        <Sparkles count={50} scale={[20, 12, 12]} size={1.8} speed={0.2} color="#67e8f9" opacity={0.4} />

        <EffectComposer multisampling={0}>
          <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} intensity={1.5} blendFunction={BlendFunction.SCREEN} resolutionScale={0.5} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
