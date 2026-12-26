import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function RosePetal({
  position,
  rotation,
  scale,
  color,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  color: string;
}) {
  return (
    <mesh position={position} rotation={rotation} scale={scale} castShadow>
      <sphereGeometry args={[1, 28, 24]} />
      <meshStandardMaterial
        color={color}
        roughness={0.57}
        metalness={0.01}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export function RoseModel() {
  const flower = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (flower.current) {
      flower.current.rotation.y += delta * 0.22;
      flower.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.65) * 0.035;
    }
  });

  const outerPetals = Array.from({ length: 8 }, (_, index) => {
    const angle = (index / 8) * Math.PI * 2;
    return {
      position: [
        Math.cos(angle) * 0.19,
        1.16 + Math.sin(angle) * 0.12,
        Math.sin(angle) * 0.16,
      ] as [number, number, number],
      rotation: [
        0.2 + Math.cos(angle) * 0.35,
        -angle,
        Math.sin(angle) * 0.3,
      ] as [number, number, number],
    };
  });

  const middlePetals = Array.from({ length: 6 }, (_, index) => {
    const angle = (index / 6) * Math.PI * 2 + 0.25;
    return {
      position: [
        Math.cos(angle) * 0.105,
        1.23 + Math.sin(angle) * 0.065,
        Math.sin(angle) * 0.1,
      ] as [number, number, number],
      rotation: [
        0.25 + Math.cos(angle) * 0.25,
        -angle,
        Math.sin(angle) * 0.25,
      ] as [number, number, number],
    };
  });

  return (
    <group ref={flower} position={[0, -0.6, 0]}>
      <mesh position={[0, 0.22, -0.02]} rotation={[0, 0, -0.045]} castShadow>
        <cylinderGeometry args={[0.025, 0.038, 1.35, 12]} />
        <meshStandardMaterial color="#315d35" roughness={0.85} />
      </mesh>

      <RosePetal
        position={[-0.19, 0.15, 0]}
        rotation={[0.2, 0.1, 0.75]}
        scale={[0.2, 0.065, 0.045]}
        color="#426f3c"
      />
      <RosePetal
        position={[0.18, -0.1, 0]}
        rotation={[0.1, 0.1, -0.65]}
        scale={[0.19, 0.06, 0.04]}
        color="#527d40"
      />
      <RosePetal
        position={[-0.11, -0.28, 0]}
        rotation={[0.1, 0.1, 0.65]}
        scale={[0.15, 0.05, 0.035]}
        color="#355f36"
      />

      {Array.from({ length: 5 }).map((_, i) => (
        <mesh
          key={`sepal-${i}`}
          position={[0, 0.88, 0]}
          rotation={[0, 0, (i / 5) * Math.PI * 2]}
        >
          <coneGeometry args={[0.075, 0.34, 5]} />
          <meshStandardMaterial color="#315e35" roughness={0.8} />
        </mesh>
      ))}

      {outerPetals.map((petal, index) => (
        <RosePetal
          key={`outer-${index}`}
          position={petal.position}
          rotation={petal.rotation}
          scale={[0.19, 0.29, 0.075]}
          color={index % 2 === 0 ? "#a80d2d" : "#c31639"}
        />
      ))}

      {middlePetals.map((petal, index) => (
        <RosePetal
          key={`middle-${index}`}
          position={petal.position}
          rotation={petal.rotation}
          scale={[0.135, 0.23, 0.075]}
          color={index % 2 === 0 ? "#d51d42" : "#b90f32"}
        />
      ))}

      {Array.from({ length: 5 }).map((_, index) => {
        const angle = (index / 5) * Math.PI * 2;
        return (
          <RosePetal
            key={`inner-${index}`}
            position={[
              Math.cos(angle) * 0.045,
              1.3 + Math.sin(angle) * 0.035,
              Math.sin(angle) * 0.045,
            ]}
            rotation={[0.35, -angle, 0.1]}
            scale={[0.09, 0.17, 0.065]}
            color={index % 2 === 0 ? "#e52b50" : "#9f0929"}
          />
        );
      })}

      <mesh position={[0, 1.3, 0]} scale={[0.07, 0.09, 0.07]}>
        <sphereGeometry args={[1, 20, 20]} />
        <meshStandardMaterial color="#6d0821" roughness={0.65} />
      </mesh>
    </group>
  );
}

export function RoseCanvas({ large = false }: { large?: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0.35, large ? 3.8 : 4.1], fov: 36 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={1.05} />
      <directionalLight position={[3, 5, 5]} intensity={2.2} castShadow />
      <pointLight position={[-3, 2, 2]} intensity={1.2} color="#ffb5bd" />
      <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.08}>
        <RoseModel />
      </Float>
    </Canvas>
  );
}