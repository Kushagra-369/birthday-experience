
import { useRef, type ReactNode } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Float, Sparkles, Text, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

const CREAM = "#F8EEDF";

type PartName = "head" | "ear" | "belly" | "hand" | "foot";

function AnimatedPart({
  name,
  children,
  onPartClick,
}: {
  name: PartName;
  children: ReactNode;
  onPartClick: (part: PartName) => void;
}) {
  const ref = useRef<THREE.Group>(null);
  const clickTime = useRef(-10);

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    clickTime.current = e.camera ? performance.now() : performance.now();
    onPartClick(name);
  };

  useFrame(({ clock }) => {
    if (!ref.current) return;

    const elapsed = clock.elapsedTime - clickTime.current / 1000;
    const active = elapsed >= 0 && elapsed < 0.55;

    if (!active) {
      ref.current.rotation.set(0, 0, 0);
      ref.current.scale.setScalar(1);
      return;
    }

    const progress = elapsed / 0.55;
    const strength = Math.sin(progress * Math.PI * 4) * (1 - progress);

    if (name === "head") {
      ref.current.rotation.z = strength * 0.25;
      ref.current.rotation.x = strength * 0.12;
    }

    if (name === "ear") {
      ref.current.rotation.z = strength * 0.55;
    }

    if (name === "belly") {
      ref.current.scale.y = 1 + Math.abs(strength) * 0.2;
    }

    if (name === "hand") {
      ref.current.rotation.z = strength * 0.65;
    }

    if (name === "foot") {
      ref.current.rotation.x = strength * 0.55;
    }
  });

  return (
    <group ref={ref} onClick={handleClick}>
      {children}
    </group>
  );
}

function Ball({
  position,
  scale,
  color = CREAM,
}: {
  position: [number, number, number];
  scale: [number, number, number];
  color?: string;
}) {
  return (
    <mesh position={position} scale={scale}>
      <sphereGeometry args={[1, 40, 40]} />
      <meshStandardMaterial color={color} roughness={0.88} />
    </mesh>
  );
}

function Heart({ heartExpanding }: { heartExpanding: boolean }) {
  const heartRef = useRef<THREE.Group>(null);

  const shape = new THREE.Shape();
  shape.moveTo(0, -0.35);
  shape.bezierCurveTo(-0.1, -0.1, -0.65, 0.2, -0.55, 0.55);
  shape.bezierCurveTo(-0.45, 0.95, -0.05, 0.85, 0, 0.55);
  shape.bezierCurveTo(0.05, 0.85, 0.45, 0.95, 0.55, 0.55);
  shape.bezierCurveTo(0.65, 0.2, 0.1, -0.1, 0, -0.35);

  useFrame(({ clock }, delta) => {
    if (!heartRef.current) return;

    if (heartExpanding) {
      const target = 35;
      heartRef.current.scale.lerp(
        new THREE.Vector3(target, target, target),
        1 - Math.exp(-delta * 3.5)
      );
    } else {
      const pulse = 1 + Math.sin(clock.elapsedTime * 3) * 0.035;
      heartRef.current.scale.setScalar(0.58 * pulse);
    }
  });

  return (
    <group ref={heartRef} position={[0, -0.78, 0.98]}>
      <mesh>
        <extrudeGeometry
          args={[
            shape,
            {
              depth: 0.18,
              bevelEnabled: true,
              bevelSegments: 5,
              steps: 2,
              bevelSize: 0.06,
              bevelThickness: 0.06,
            },
          ]}
        />
        <meshStandardMaterial
          color="#FF668F"
          emissive="#FF174F"
          emissiveIntensity={0.8}
          roughness={0.3}
        />
      </mesh>

      <Text
        position={[0, 0.15, 0.2]}
        fontSize={0.14}
        color="#FFFFFF"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.005}
        outlineColor="#B91F4A"
        letterSpacing={0.12}
      >
        ROTATE
      </Text>
    </group>
  );
}


function BackStartButton({
  onStart,
  onEnd,
}: {
  onStart: () => void;
  onEnd: () => void;
}) {
  return (
    <group position={[0, 0, -0.69]} rotation={[0, Math.PI, 0]}>

      {/* END BUTTON - ABOVE START */}
      <group position={[0, 0.28, 0]}>
        <RoundedBox
          args={[0.68, 0.31, 0.12]}
          radius={0.09}
          smoothness={5}
          onClick={(e) => {
            e.stopPropagation();
            onEnd();
          }}
        >
          <meshStandardMaterial
            color="#A93C69"
            emissive="#6D173D"
            emissiveIntensity={0.4}
          />
        </RoundedBox>

        <Text
          position={[0, 0, 0.07]}
          fontSize={0.15}
          color="white"
          anchorX="center"
          anchorY="middle"
          onClick={(e) => {
            e.stopPropagation();
            onEnd();
          }}
        >
          END
        </Text>
      </group>

      {/* START BUTTON - BELOW END */}
      <group position={[0, -0.25, 0]}>
        <RoundedBox
          args={[0.68, 0.31, 0.12]}
          radius={0.09}
          smoothness={5}
          onClick={(e) => {
            e.stopPropagation();
            onStart();
          }}
        >
          <meshStandardMaterial
            color="#E6294F"
            emissive="#A80028"
            emissiveIntensity={0.55}
          />
        </RoundedBox>

        <Text
          position={[0, 0, 0.07]}
          fontSize={0.15}
          color="white"
          anchorX="center"
          anchorY="middle"
          onClick={(e) => {
            e.stopPropagation();
            onStart();
          }}
        >
          START
        </Text>
      </group>

    </group>
  );
}


function Teddy({
  onStart,
  onEnd,
  onPartClick,
  isTalking,
  heartExpanding,
}: {
  onStart: () => void;
  onEnd: () => void;
  onPartClick: (part: PartName) => void;
  isTalking: boolean;
  heartExpanding: boolean;
}){
  const mouthRef = useRef<THREE.Mesh>(null);
  const headRef = useRef<THREE.Group>(null);

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;

    if (headRef.current) {
      const bounce = isTalking ? Math.abs(Math.sin(t * 18)) * 0.09 : 0;
      headRef.current.position.y = 0.72 + bounce;
    }

    if (mouthRef.current) {
      const mouthOpen = isTalking
        ? 0.035 + Math.abs(Math.sin(t * 18)) * 0.12
        : 0.025;

      mouthRef.current.scale.y = THREE.MathUtils.damp(
        mouthRef.current.scale.y,
        mouthOpen,
        30,
        delta
      );
    }
  });

  return (
    <group position={[0, -0.15, 0]}>

      {/* BODY / BELLY */}
      <AnimatedPart name="belly" onPartClick={onPartClick}>
        <Ball position={[0, -0.55, 0]} scale={[0.78, 0.95, 0.62]} />
      </AnimatedPart>

      {/* FEET */}
      {[-1, 1].map((side) => (
        <AnimatedPart key={side} name="foot" onPartClick={onPartClick}>
          <Ball
            position={[side * 0.48, -1.5, 0.12]}
            scale={[0.4, 0.32, 0.48]}
          />
        </AnimatedPart>
      ))}

      {/* HEAD */}
      <group ref={headRef} position={[0, 0.72, 0.05]}>
        <AnimatedPart name="head" onPartClick={onPartClick}>
          <Ball position={[0, 0, 0]} scale={[0.93, 0.9, 0.76]} />

          {/* EYES */}
          {[-1, 1].map((side) => (
            <group key={side}>
              <Ball
                position={[side * 0.32, 0.1, 0.72]}
                scale={[0.075, 0.095, 0.055]}
                color="#302B35"
              />
              <Ball
                position={[side * 0.32 + 0.022, 0.135, 0.767]}
                scale={[0.023, 0.027, 0.015]}
                color="#FFFFFF"
              />
            </group>
          ))}

          {/* MUZZLE */}
          <Ball
            position={[0, -0.29, 0.67]}
            scale={[0.36, 0.25, 0.19]}
            color="#FFF0F3"
          />

          {/* NOSE */}
          <Ball
            position={[0, -0.24, 0.86]}
            scale={[0.09, 0.065, 0.055]}
            color="#9B5368"
          />

          {/* TALKING MOUTH */}
          <mesh
            ref={mouthRef}
            position={[0, -0.42, 0.855]}
            scale={[0.09, 0.025, 0.025]}
          >
            <sphereGeometry args={[1, 24, 24]} />
            <meshStandardMaterial color="#793447" />
          </mesh>

          {/* CHEEKS */}
          {[-1, 1].map((side) => (
            <Ball
              key={side}
              position={[side * 0.53, -0.35, 0.64]}
              scale={[0.13, 0.065, 0.025]}
              color="#FF91AD"
            />
          ))}
        </AnimatedPart>
      </group>

      {/* EARS */}
      {[-1, 1].map((side) => (
        <AnimatedPart key={side} name="ear" onPartClick={onPartClick}>
          <Ball
            position={[side * 0.72, 1.45, 0]}
            scale={[0.32, 0.36, 0.28]}
          />
          <Ball
            position={[side * 0.72, 1.45, 0.23]}
            scale={[0.19, 0.23, 0.09]}
            color="#F4B6C8"
          />
        </AnimatedPart>
      ))}

      {/* HANDS */}
      {[-1, 1].map((side) => (
        <AnimatedPart key={side} name="hand" onPartClick={onPartClick}>
          <mesh
            position={[side * 0.62, -0.53, 0.65]}
            rotation={[0, 0, side * 0.65]}
            scale={[0.25, 0.63, 0.26]}
          >
            <sphereGeometry args={[1, 40, 40]} />
            <meshStandardMaterial color={CREAM} roughness={0.9} />
          </mesh>
        </AnimatedPart>
      ))}

      <Heart heartExpanding={heartExpanding} />
      <BackStartButton onStart={onStart} onEnd={onEnd} />
    </group>
  );
}

export default function Intro({
  onStart,
  onEnd,
  onPartClick,
  isTalking,
  heartExpanding,
}: {
  onStart: () => void;
  onEnd: () => void;
  onPartClick: (part: PartName) => void;
  isTalking: boolean;
  heartExpanding: boolean;
}) {
  return (
    <>
      <Float speed={1} rotationIntensity={0} floatIntensity={0.12}>
        <Teddy
          onStart={onStart}
          onEnd={onEnd}

          onPartClick={onPartClick}
          isTalking={isTalking}
          heartExpanding={heartExpanding}
        />
      </Float>

      <Sparkles count={100} scale={[9, 8, 5]} size={2} speed={0.35} color="#B9E6C5" />
      <Sparkles count={55} scale={[8, 7, 5]} size={2.5} speed={0.5} color="#65DDE0" />
      <Sparkles count={35} scale={[7, 6, 5]} size={2} speed={0.3} color="#FFE477" />
      <Sparkles count={45} scale={[8, 7, 5]} size={2.5} speed={0.4} color="#FF719A" />
      <Sparkles count={20} scale={[6, 5, 4]} size={2} speed={0.6} color="#FF4D6D" />
    </>
  );
}
