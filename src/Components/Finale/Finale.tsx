import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";
import "./Finale.css";
import Crack from "../../Components/Crack";

interface FinaleProps {
  name?: string;
}

/* =========================================================
   Procedural articulated teddy
   ========================================================= */

interface TeddyProps {
  fur: string;
  muzzle: string;
  nose: string;
  side: "left" | "right";
}

function Teddy({ fur, muzzle, nose, side }: TeddyProps) {
  const root = useRef<THREE.Group>(null);
  const leftArm = useRef<THREE.Group>(null);
  const rightArm = useRef<THREE.Group>(null);
  const leftLeg = useRef<THREE.Group>(null);
  const rightLeg = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const body = useRef<THREE.Mesh>(null);

  const direction = side === "left" ? 1 : -1; // mirrors rotations
  const sideSign = side === "left" ? -1 : 1; // world x sign

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    // Stage timings
    const approach = THREE.MathUtils.smoothstep(t, 0.55, 2.55);
    const hug = THREE.MathUtils.smoothstep(t, 2.35, 3.35);
    const breathe = Math.sin(t * 2.4) * 0.015 * hug;

    if (root.current) {
      const startX = sideSign * 2.4;
      const endX = sideSign * 0.68; // no body intersection

      root.current.position.x = THREE.MathUtils.lerp(startX, endX, approach);
      root.current.position.y =
        Math.sin(t * 11) * 0.065 * (1 - hug) + breathe;

      // Face each other: rotate inward around Y
      const startFacing = sideSign * 0.08; // tiny angle while apart
      const endFacing = sideSign * 0.5;    // angled toward each other during hug
      root.current.rotation.y = THREE.MathUtils.lerp(
        startFacing,
        endFacing,
        approach
      );

      // Slight lean toward partner during hug
      root.current.rotation.z =
        -sideSign * 0.06 * hug + Math.sin(t * 1.8) * 0.008 * hug;

      // Gentle compress on impact
      const squash = 1 - 0.03 * hug;
      root.current.scale.set(1.28, 1.28 * squash, 1.28);
    }

    // ---- Arms ----
    // Left arm pivot is at local x = -0.37
    // Right arm pivot is at local x = +0.37
    // We rotate both forward (+Z) and inward so they wrap.
    if (leftArm.current) {
      // left arm: extends -X from pivot
      const idleZ = 0.28 * direction;
      const hugZ = -0.35 * direction;
      leftArm.current.rotation.z = THREE.MathUtils.lerp(idleZ, hugZ, hug);

      const hugY = 0.95 * direction; // swing forward/inward
      leftArm.current.rotation.y = THREE.MathUtils.lerp(0, hugY, hug);

      const hugX = -0.35;
      leftArm.current.rotation.x = THREE.MathUtils.lerp(0, hugX, hug);
    }
    if (rightArm.current) {
      const idleZ = -0.28 * direction;
      const hugZ = 0.35 * direction;
      rightArm.current.rotation.z = THREE.MathUtils.lerp(idleZ, hugZ, hug);

      const hugY = -0.95 * direction;
      rightArm.current.rotation.y = THREE.MathUtils.lerp(0, hugY, hug);

      const hugX = -0.35;
      rightArm.current.rotation.x = THREE.MathUtils.lerp(0, hugX, hug);
    }

    // ---- Legs ----
    const step = Math.sin(t * 11) * (1 - hug) * 0.42;
    if (leftLeg.current) leftLeg.current.rotation.x = step;
    if (rightLeg.current) rightLeg.current.rotation.x = -step;

    // ---- Head ----
    if (head.current) {
      const tiltBase = sideSign * 0.02;
      const tiltHug = -sideSign * 0.18; // tilt toward partner
      head.current.rotation.z = THREE.MathUtils.lerp(tiltBase, tiltHug, hug);
      // small nod
      head.current.rotation.x = Math.sin(t * 2) * 0.02 * (1 - hug);
    }
  });

  return (
    <group ref={root} scale={1.28}>
      {/* Body */}
      <mesh
        ref={body}
        position={[0, -0.43, 0]}
        scale={[0.48, 0.59, 0.38]}
        castShadow
      >
        <sphereGeometry args={[1, 40, 32]} />
        <meshStandardMaterial color={fur} roughness={0.94} />
      </mesh>

      {/* Belly */}
      <mesh position={[0, -0.48, 0.31]} scale={[0.31, 0.37, 0.095]}>
        <sphereGeometry args={[1, 32, 28]} />
        <meshStandardMaterial color={muzzle} roughness={0.98} />
      </mesh>

      {/* Head */}
      <group ref={head} position={[0, 0.37, 0.03]}>
        <mesh scale={[0.46, 0.43, 0.4]} castShadow>
          <sphereGeometry args={[1, 40, 32]} />
          <meshStandardMaterial color={fur} roughness={0.94} />
        </mesh>

        {[-1, 1].map((x) => (
          <group key={x} position={[x * 0.34, 0.31, 0]}>
            <mesh scale={[0.16, 0.17, 0.13]} castShadow>
              <sphereGeometry args={[1, 28, 24]} />
              <meshStandardMaterial color={fur} roughness={0.94} />
            </mesh>
            <mesh position={[0, 0, 0.095]} scale={[0.085, 0.095, 0.035]}>
              <sphereGeometry args={[1, 20, 20]} />
              <meshStandardMaterial color={muzzle} roughness={0.95} />
            </mesh>
          </group>
        ))}

        <mesh position={[0, -0.11, 0.34]} scale={[0.23, 0.16, 0.13]}>
          <sphereGeometry args={[1, 28, 24]} />
          <meshStandardMaterial color={muzzle} roughness={0.96} />
        </mesh>

        <mesh position={[0, -0.045, 0.455]} scale={[0.064, 0.048, 0.035]}>
          <sphereGeometry args={[1, 20, 20]} />
          <meshStandardMaterial color={nose} roughness={0.45} />
        </mesh>

        {[-1, 1].map((x) => (
          <mesh
            key={x}
            position={[x * 0.16, 0.055, 0.36]}
            scale={[0.034, 0.043, 0.025]}
          >
            <sphereGeometry args={[1, 18, 18]} />
            <meshStandardMaterial color="#261914" roughness={0.35} />
          </mesh>
        ))}

        <mesh
          position={[0, -0.17, 0.455]}
          rotation={[0, 0, Math.PI]}
          scale={[0.07, 0.018, 0.012]}
        >
          <torusGeometry args={[1, 0.18, 8, 20, Math.PI]} />
          <meshStandardMaterial color="#704638" />
        </mesh>
      </group>

      {/* Arms (pivot at shoulder) */}
      <group ref={leftArm} position={[-0.37, -0.12, 0.08]}>
        <mesh position={[-0.2, -0.035, 0.03]} scale={[0.26, 0.17, 0.19]} castShadow>
          <sphereGeometry args={[1, 28, 24]} />
          <meshStandardMaterial color={fur} roughness={0.94} />
        </mesh>
        <mesh position={[-0.37, -0.045, 0.045]} scale={[0.13, 0.13, 0.14]}>
          <sphereGeometry args={[1, 24, 20]} />
          <meshStandardMaterial color={muzzle} roughness={0.96} />
        </mesh>
      </group>

      <group ref={rightArm} position={[0.37, -0.12, 0.08]}>
        <mesh position={[0.2, -0.035, 0.03]} scale={[0.26, 0.17, 0.19]} castShadow>
          <sphereGeometry args={[1, 28, 24]} />
          <meshStandardMaterial color={fur} roughness={0.94} />
        </mesh>
        <mesh position={[0.37, -0.045, 0.045]} scale={[0.13, 0.13, 0.14]}>
          <sphereGeometry args={[1, 24, 20]} />
          <meshStandardMaterial color={muzzle} roughness={0.96} />
        </mesh>
      </group>

      {/* Feet */}
      <group ref={leftLeg} position={[-0.24, -0.84, 0.05]}>
        <mesh scale={[0.24, 0.25, 0.31]} castShadow>
          <sphereGeometry args={[1, 28, 24]} />
          <meshStandardMaterial color={fur} roughness={0.94} />
        </mesh>
        <mesh position={[0, -0.035, 0.22]} scale={[0.14, 0.12, 0.045]}>
          <sphereGeometry args={[1, 20, 20]} />
          <meshStandardMaterial color={muzzle} roughness={0.95} />
        </mesh>
      </group>

      <group ref={rightLeg} position={[0.24, -0.84, 0.05]}>
        <mesh scale={[0.24, 0.25, 0.31]} castShadow>
          <sphereGeometry args={[1, 28, 24]} />
          <meshStandardMaterial color={fur} roughness={0.94} />
        </mesh>
        <mesh position={[0, -0.035, 0.22]} scale={[0.14, 0.12, 0.045]}>
          <sphereGeometry args={[1, 20, 20]} />
          <meshStandardMaterial color={muzzle} roughness={0.95} />
        </mesh>
      </group>
    </group>
  );
}

/* =========================================================
   Hug scene — subtle squeeze after hug completes
   ========================================================= */

function HugScene() {
  const scene = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!scene.current) return;
    const t = state.clock.elapsedTime;
    const hug = THREE.MathUtils.smoothstep(t, 2.35, 3.35);

    scene.current.scale.set(
      1 + Math.sin(t * 3.2) * 0.018 * hug,
      1 + Math.sin(t * 3.2) * 0.012 * hug,
      1
    );
  });

  return (
    <group ref={scene}>
      <Teddy
        fur="#f4eee5"
        muzzle="#fff9f1"
        nose="#33251f"
        side="left"
      />
      <Teddy
        fur="#a96e49"
        muzzle="#d7a17b"
        nose="#38231c"
        side="right"
      />
    </group>
  );
}

function TeddyCanvas() {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0.15, 7.3], fov: 38 }}
    >
      <ambientLight intensity={1.35} />
      <directionalLight position={[-3, 6, 5]} intensity={2.2} castShadow />
      <pointLight position={[0, 1, 4]} intensity={1.1} color="#ffd0d8" />
      <Float speed={0.65} rotationIntensity={0.012} floatIntensity={0.025}>
        <HugScene />
      </Float>
    </Canvas>
  );
}

/* =========================================================
   Finale page
   ========================================================= */

export default function Finale({ name }: FinaleProps) {
  const personName =
    name ||
    new URLSearchParams(window.location.search).get("name") ||
    "you";

  return (
    <main className="finale-page">
      <div className="finale-glow" />
      <div className="finale-grain" />

      {/* Crack — same CRACK_PATHS as the heart on the Letter page.
          Visible initially, shrinks from huge → normal, fades after hug. */}
      <motion.div
        className="final-crack-layer"
        initial={{ opacity: 1, scale: 11 }}
        animate={{
          opacity: [1, 1, 1, 0],
          scale: [11, 1, 1, 1],
        }}
        transition={{
          duration: 5.2,
          times: [0, 0.42, 0.72, 1],
          ease: "easeInOut",
        }}
      >
        <Crack className="final-crack-svg" stroke="#3d0813" />
      </motion.div>

      <motion.header
        className="finale-heading"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.25 }}
      >
        <span>✦ &nbsp; A LITTLE SURPRISE FOR YOU &nbsp; ✦</span>
        <h1>
          Sending you a <em>big hug.</em>
        </h1>
        <p>Because sometimes, a hug says everything.</p>
      </motion.header>

      <section className="hug-stage">
        <motion.div
          className="teddy-label left-label"
          initial={{ opacity: 0, x: -25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          ME
        </motion.div>

        <motion.div
          className="teddy-label right-label"
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          YOU
        </motion.div>

        <motion.div
          className="teddy-canvas"
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.35 }}
        >
          <TeddyCanvas />
        </motion.div>

        <motion.div
          className="hug-caption"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.4, duration: 0.8 }}
        >
          ♡ &nbsp; A hug, right from here to there. &nbsp; ♡
        </motion.div>
      </section>

      <motion.div
        className="final-wishes"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85, duration: 0.9 }}
      >
        <div className="wish-sparkle">✦ ✧ ✦</div>
        <h2>Lots of wishes, {personName}!</h2>
        <h3>Happy Birthday!</h3>
        <p>
          May your days be filled with laughter, your heart with happiness,
          and your life with beautiful little surprises.
        </p>
        <div className="wish-bottom">
          A VIRTUAL HUG, WITH LOTS OF LOVE ♡
        </div>
      </motion.div>

      <div className="finale-confetti" aria-hidden="true">
        {Array.from({ length: 28 }).map((_, index) => (
          <span
            key={index}
            style={{
              left: `${(index * 37) % 100}%`,
              animationDelay: `${(index % 8) * 0.35}s`,
            }}
          >
            {index % 3 === 0 ? "♥" : index % 3 === 1 ? "✦" : "·"}
          </span>
        ))}
      </div>
    </main>
  );
}