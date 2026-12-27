import { useEffect, useMemo, useRef, useState } from "react";
import type { RefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CakeSlice as CakeSliceIcon,
  Heart,
  Sparkles as SparkleIcon,
  Volume2,
  VolumeX,
  RotateCcw,
} from "lucide-react";

interface CelebrationProps {
  name?: string;
  onContinue?: () => void;
}

type Stage = "intro" | "cake" | "cut" | "teddy" | "candles" | "fireworks";

export default function Celebration({
  name = "Someone Special",
  onContinue,
}: CelebrationProps) {
  const [stage, setStage] = useState<Stage>("intro");
  const [sound, setSound] = useState(true);
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [cakeBites, setCakeBites] = useState(0);
  const timers = useRef<number[]>([]);

  const later = (callback: () => void, delay: number) => {
    const id = window.setTimeout(callback, delay);
    timers.current.push(id);
  };

  useEffect(() => {
    return () => {
      timers.current.forEach(window.clearTimeout);
      window.speechSynthesis?.cancel();
    };
  }, []);

  const speak = (message: string) => {
    if (!sound || !("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = "hi-IN";
    utterance.rate = 0.88;
    utterance.pitch = 1.12;

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const cutCake = () => {
    setStage("cut");

    later(() => {
      setStage("teddy");
      later(() => speak("Ye wala aapke liye."), 4400);
    }, 3500);
  };

  const showCandles = () => {
    window.speechSynthesis?.cancel();
    setStage("candles");
  };

  const blowCandles = () => {
    setCandlesBlown(true);
    later(() => setStage("fireworks"), 1800);
  };

  const takeCakeBite = () => {
    setCakeBites((value) => Math.min(3, value + 1));
  };

  const restart = () => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
    window.speechSynthesis?.cancel();
    setCandlesBlown(false);
    setSpeaking(false);
    setCakeBites(0);
    setStage("intro");
  };

  return (
    <section className="birthday-celebration">
      <div className="scene">
        <Canvas
          shadows
          dpr={[1, 1.7]}
          camera={{ position: [0, 2.1, 9], fov: 42 }}
          gl={{ antialias: true, alpha: true }}
        >
          <color attach="background" args={["#21192b"]} />
          <fog attach="fog" args={["#21192b", 15, 30]} />

          <ambientLight intensity={1.35} />

          <directionalLight
            position={[5, 8, 5]}
            intensity={2.8}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />

          <pointLight position={[-5, 3, 2]} intensity={30} color="#d99bbd" />
          <pointLight position={[4, 4, -4]} intensity={25} color="#e8bb86" />

          <Sparkles
            count={110}
            scale={[15, 9, 10]}
            size={2}
            speed={0.25}
            color="#f5d6ad"
          />

          <Scene
            stage={stage}
            candlesBlown={candlesBlown}
            cakeBites={cakeBites}
            onCakeBite={takeCakeBite}
          />
        </Canvas>
      </div>

      <div className="scene-vignette" />

      <button
        className="sound-toggle"
        onClick={() => {
          setSound((value) => !value);
          if (sound) window.speechSynthesis?.cancel();
        }}
      >
        {sound ? <Volume2 size={16} /> : <VolumeX size={16} />}
        {sound ? "Sound on" : "Sound off"}
      </button>

      <main className={`celebration-ui stage-${stage}`}>
        <AnimatePresence mode="wait">
          {stage === "intro" && (
            <motion.div
              key="intro"
              className="stage-copy intro-copy"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="eyebrow">
                <SparkleIcon size={15} /> A LITTLE MAGIC IS WAITING
              </div>

              <h1>
                It's time to
                <br />
                <em>celebrate you.</em>
              </h1>

              <p>
                Some days deserve more than just a wish.
                <br />
                This one deserves a little celebration.
              </p>

              <button className="main-button" onClick={() => setStage("cake")}>
                Begin the Party <SparkleIcon size={17} />
              </button>
            </motion.div>
          )}

          {stage === "cake" && (
            <motion.div
              key="cake"
              className="stage-copy cake-copy"
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className="eyebrow">
                <Heart size={14} /> MADE WITH LOVE
              </div>

              <h1>
                A cake, just
                <br />
                <em>for you.</em>
              </h1>

              <p>Every celebration needs something sweet.</p>

              <button className="main-button" onClick={cutCake}>
                Cut the Cake <CakeSliceIcon size={17} />
              </button>
            </motion.div>
          )}

          {stage === "cut" && (
            <motion.div
              key="cut"
              className="stage-copy cake-copy"
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className="eyebrow">
                <SparkleIcon size={14} /> A SWEET LITTLE MOMENT
              </div>

              <h1>
                The first
                <br />
                <em>slice is yours.</em>
              </h1>

              <p>Freshly cut, specially for you.</p>
            </motion.div>
          )}

          {stage === "teddy" && (
            <motion.div
              key="teddy"
              className="stage-copy teddy-copy"
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className="eyebrow">
                <Heart size={14} /> PERSONALLY SERVED
              </div>

              <h1>
                This one's
                <br />
                <em>for you.</em>
              </h1>

              <p>Your little friend has something for you...</p>

              <motion.div
                className="speech-bubble"
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 4.1 }}
              >
                Ye wala aapke liye. 💗
                {speaking && <span className="speaking-dot"> ●</span>}
              </motion.div>

              <button className="main-button" onClick={showCandles}>
                One More Surprise <SparkleIcon size={17} />
              </button>
            </motion.div>
          )}

          {stage === "candles" && (
            <motion.div
              key="candles"
              className="stage-copy cake-copy"
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className="eyebrow">
                <SparkleIcon size={14} /> YOUR SPECIAL MOMENT
              </div>

              <h1>
                Close your eyes.
                <br />
                <em>Make a wish.</em>
              </h1>

              <p>Think of something your heart truly wishes for.</p>

              {!candlesBlown ? (
                <button className="main-button" onClick={blowCandles}>
                  Blow the Candles <Heart size={17} />
                </button>
              ) : (
                <p className="wish-message">
                  May your wish find its way to you. ✨
                </p>
              )}
            </motion.div>
          )}

          {stage === "fireworks" && (
            <motion.div
              key="fireworks"
              className="stage-copy finale-copy"
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="eyebrow">
                <SparkleIcon size={15} /> A DAY MADE FOR YOU
              </div>

              <h1>
                Happy Birthday,
                <br />
                <em>{name}!</em>
              </h1>

              <p>
                May life keep surprising you with beautiful moments.
                <br />
                You deserve every bit of happiness.
              </p>

              <div className="final-heart">♡</div>

              <button className="main-button" onClick={onContinue}>
                Continue <ArrowRight size={17} />
              </button>

              <button className="relive-button" onClick={restart}>
                <RotateCcw size={14} />
                Relive this moment
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <div className="celebration-footer">
        MADE WITH A LITTLE EXTRA LOVE
      </div>

      <style>{`
        .birthday-celebration {
          position: relative;
          isolation: isolate;
          width: 100%;
          min-height: 100vh;
          min-height: 100svh;
          overflow: hidden;
          background: #21192b;
          color: #fff0e9;
          font-family: Georgia, 'Times New Roman', serif;
        }

        .scene {
          position: absolute;
          inset: 0;
          z-index: 0;
        }

        .scene canvas {
          display: block;
          width: 100% !important;
          height: 100% !important;
        }

        .scene-vignette {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background:
            linear-gradient(180deg, rgba(23,17,31,.25), transparent 48%, rgba(23,17,31,.22)),
            radial-gradient(ellipse at center, transparent 30%, rgba(17,12,25,.28) 100%);
        }

        .celebration-ui {
          position: relative;
          z-index: 2;
          width: 100%;
          min-height: 100vh;
          min-height: 100svh;
          display: flex;
          justify-content: center;
          text-align: center;
          pointer-events: none;
        }

        .stage-copy {
          width: min(760px, 92vw);
          padding: 90px 18px 100px;
          pointer-events: none;
        }

        .stage-copy > * {
          pointer-events: auto;
        }

        .intro-copy,
        .finale-copy {
          align-self: center;
          padding-top: 0;
          transform: translateY(-20px);
        }

        .cake-copy,
        .teddy-copy {
          padding-top: clamp(42px, 5.5vh, 68px);
        }

        .eyebrow {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          color: #e7c9a6;
          font: 10px Arial, sans-serif;
          letter-spacing: 3px;
          margin-bottom: 18px;
        }

        .stage-copy h1 {
          color: #fff0e9;
          font-size: clamp(44px, 5.5vw, 72px);
          font-weight: 400;
          line-height: .98;
          letter-spacing: -2.5px;
          margin: 0;
          text-shadow: 0 5px 30px #160f1c66;
        }

        .stage-copy h1 em {
          color: #e9bfc0;
          font-weight: 400;
        }

        .stage-copy p {
          color: #c8b8c8;
          font: 13px/1.7 Arial, sans-serif;
          margin: 14px 0 18px;
        }

        .main-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 13px 24px;
          border: 1px solid #f4d4d055;
          border-radius: 40px;
          background: linear-gradient(120deg, #c17f91, #9475a8);
          color: #fff7f1;
          font: 10px Arial, sans-serif;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          cursor: pointer;
          box-shadow: 0 10px 35px #120d1b66, inset 0 1px #ffffff44;
          transition: transform .25s ease, filter .25s ease;
        }

        .main-button:hover {
          transform: translateY(-3px);
          filter: brightness(1.12);
        }

        .sound-toggle {
          position: absolute;
          z-index: 5;
          top: 22px;
          right: 22px;
          display: flex;
          align-items: center;
          gap: 8px;
          border: 1px solid #ffffff25;
          border-radius: 30px;
          background: #ffffff0c;
          color: #e8d7df;
          padding: 10px 14px;
          font: 10px Arial, sans-serif;
          cursor: pointer;
          backdrop-filter: blur(10px);
        }

        .speech-bubble {
          display: table;
          margin: 16px auto 18px;
          padding: 12px 22px;
          border-radius: 30px;
          color: #76506b;
          background: #fff2eb;
          box-shadow: 0 8px 30px #0003;
          font-size: 15px;
        }

        .speaking-dot {
          color: #d47f9c;
          font-size: 9px;
        }

        .wish-message {
          color: #f3d6b7 !important;
          font-family: Georgia, serif !important;
          font-size: 20px !important;
        }

        .final-heart {
          color: #f0b4ca;
          font-size: 70px;
          line-height: 1;
          margin: 12px 0 20px;
          text-shadow: 0 0 35px #f0a9c888;
        }

        .relive-button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin: 20px auto 0;
          padding: 10px 15px;
          border: 1px solid #ffffff25;
          border-radius: 30px;
          background: #ffffff0a;
          color: #d7c2d5;
          font: 11px Arial, sans-serif;
          letter-spacing: .7px;
          cursor: pointer;
          transition: background .2s ease, color .2s ease;
        }

        .relive-button:hover {
          background: #ffffff18;
          color: #fff0e9;
        }

        .celebration-footer {
          position: absolute;
          z-index: 3;
          bottom: 18px;
          left: 0;
          width: 100%;
          text-align: center;
          color: #96879d;
          font: 8px Arial, sans-serif;
          letter-spacing: 3px;
          pointer-events: none;
        }

        @media (max-width: 650px) {
          .stage-copy {
            padding-top: 95px;
          }

          .intro-copy,
          .finale-copy {
            padding-top: 0;
          }

          .cake-copy,
          .teddy-copy {
            padding-top: 72px;
          }

          .stage-copy h1 {
            font-size: clamp(40px, 11vw, 58px);
          }

          .stage-copy p {
            font-size: 11px;
          }

          .sound-toggle {
            top: 13px;
            right: 12px;
          }

          .celebration-footer {
            bottom: 12px;
            font-size: 7px;
          }
        }

        @media (max-height: 700px) and (min-width: 651px) {
          .cake-copy,
          .teddy-copy {
            padding-top: 32px;
          }

          .stage-copy h1 {
            font-size: 52px;
          }

          .stage-copy p {
            margin: 9px 0 12px;
          }
        }
      `}</style>
    </section>
  );
}

/* ================= 3D SCENE ================= */

function Scene({
  stage,
  candlesBlown,
  cakeBites,
  onCakeBite,
}: {
  stage: Stage;
  candlesBlown: boolean;
  cakeBites: number;
  onCakeBite: () => void;
}) {
  useFrame(({ camera }) => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, 0, 0.035);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 2.1, 0.035);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 9, 0.035);
    camera.lookAt(0, 1, 0);
  });

  return (
    <>
      <Ground />

      {(stage === "cake" || stage === "cut") && (
        <CakeScene cutting={stage === "cut"} />
      )}

      {stage === "teddy" && (
        <ServingScene cakeBites={cakeBites} onCakeBite={onCakeBite} />
      )}

      {stage === "candles" && (
        <CakeScene candlesBlown={candlesBlown} />
      )}

      {stage === "fireworks" && (
        <>
          <CakeScene candlesBlown />
          <FireworkParticles />
        </>
      )}
    </>
  );
}

function Ground() {
  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -1.55, 0]}
      receiveShadow
    >
      <planeGeometry args={[200, 200]} />
      <meshStandardMaterial color="#21192b" roughness={0.85} />
    </mesh>
  );
}

/* ================= CAKE ================= */

function CakeScene({
  cutting = false,
  candlesBlown = false,
}: {
  cutting?: boolean;
  candlesBlown?: boolean;
}) {
  return (
    <group position={[0, -1.35, 0]}>
      <Float speed={0.8} rotationIntensity={0.01} floatIntensity={0.04}>
        <CakeBody />

        {cutting && <CuttingAction />}

        {!cutting && (
          <group position={[0, 1.52, 0]}>
            {[-0.48, 0, 0.48].map((x, i) => (
              <Candle
                key={i}
                position={[x, 0, i === 1 ? 0.08 : -0.08]}
                blown={candlesBlown}
              />
            ))}
          </group>
        )}
      </Float>
    </group>
  );
}

function CakeBody() {
  return (
    <group>
      <mesh position={[0, 0.43, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.65, 1.65, 0.68, 96]} />
        <meshStandardMaterial color="#bd765e" roughness={0.72} />
      </mesh>

      <mesh position={[0, 0.82, 0]} castShadow>
        <cylinderGeometry args={[1.67, 1.67, 0.2, 96]} />
        <meshStandardMaterial color="#fff0d9" roughness={0.48} />
      </mesh>

      <mesh position={[0, 1.1, 0]} castShadow>
        <cylinderGeometry args={[1.65, 1.65, 0.42, 96]} />
        <meshStandardMaterial color="#d99a78" roughness={0.68} />
      </mesh>

      <mesh position={[0, 1.34, 0]} castShadow>
        <cylinderGeometry args={[1.67, 1.67, 0.12, 96]} />
        <meshStandardMaterial color="#f9dfd0" roughness={0.3} />
      </mesh>

      {Array.from({ length: 22 }).map((_, i) => {
        const angle = (i / 22) * Math.PI * 2;
        const radius = 1.61;
        const height = 0.17 + (i % 3) * 0.07;

        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * radius,
              1.25 - height / 2,
              Math.sin(angle) * radius,
            ]}
          >
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color="#f9dfd0" roughness={0.3} />
          </mesh>
        );
      })}

      <mesh position={[0, 0.04, 0]} castShadow>
        <cylinderGeometry args={[1.95, 1.85, 0.12, 96]} />
        <meshStandardMaterial
          color="#d8c4dc"
          metalness={0.35}
          roughness={0.24}
        />
      </mesh>

      <mesh position={[0, -0.04, 0]}>
        <cylinderGeometry args={[1.6, 1.6, 0.08, 96]} />
        <meshStandardMaterial color="#947d9f" metalness={0.35} />
      </mesh>

      {Array.from({ length: 9 }).map((_, i) => {
        const angle = (i / 9) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * 1.2,
              1.43,
              Math.sin(angle) * 1.2,
            ]}
          >
            <sphereGeometry args={[0.12, 24, 24]} />
            <meshStandardMaterial
              color={i % 2 ? "#b94f67" : "#e8b77d"}
              roughness={0.3}
            />
          </mesh>
        );
      })}
    </group>
  );
}

/* ================= CAKE CUTTING ================= */

function CuttingAction() {
  const knife = useRef<THREE.Group>(null);
  const slice = useRef<THREE.Group>(null);
  const time = useRef(0);

  const wedge = useMemo(() => {
    const shape = new THREE.Shape();
    const r = 1.62;
    const a = -0.2;
    const b = 0.58;

    shape.moveTo(0, 0);
    shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    shape.absarc(0, 0, r, a, b, false);
    shape.lineTo(0, 0);

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.48,
      bevelEnabled: false,
      curveSegments: 40,
    });
  }, []);

  useFrame((_, delta) => {
    time.current += delta;
    const t = time.current;

    if (knife.current) {
      const down = THREE.MathUtils.clamp(t / 1.5, 0, 1);
      knife.current.position.y = THREE.MathUtils.lerp(3.3, 1.35, down);
      knife.current.rotation.z = THREE.MathUtils.lerp(-0.5, 0.04, down);
    }

    if (slice.current) {
      const progress = THREE.MathUtils.clamp((t - 1.5) / 1.35, 0, 1);
      const eased = progress * progress * (3 - 2 * progress);

      slice.current.position.x = THREE.MathUtils.lerp(0, 1.5, eased);
      slice.current.position.z = THREE.MathUtils.lerp(0, 0.7, eased);
      slice.current.position.y = THREE.MathUtils.lerp(1.42, 1.5, eased);
      slice.current.rotation.y = THREE.MathUtils.lerp(0, -0.18, eased);
    }
  });

  return (
    <>
      <mesh position={[0.4, 1.415, 0.2]} rotation={[0, 0, -0.3]}>
        <boxGeometry args={[0.035, 0.012, 2.3]} />
        <meshStandardMaterial color="#a45e50" />
      </mesh>

      <group
        ref={slice}
        position={[0, 1.42, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <mesh geometry={wedge} castShadow receiveShadow>
          <meshStandardMaterial
            color="#f4d4bf"
            roughness={0.48}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      <group
        ref={knife}
        position={[0.7, 3.3, 0.2]}
        rotation={[0, 0, -0.5]}
      >
        <mesh position={[0, -0.47, 0]} castShadow>
          <boxGeometry args={[0.13, 1.05, 0.045]} />
          <meshStandardMaterial
            color="#dfe6ed"
            metalness={0.9}
            roughness={0.18}
          />
        </mesh>

        <mesh position={[0, 0.28, 0]} castShadow>
          <capsuleGeometry args={[0.09, 0.55, 6, 12]} />
          <meshStandardMaterial color="#4c2e35" roughness={0.35} />
        </mesh>
      </group>
    </>
  );
}

/* ================= CANDLES ================= */

function Candle({
  position,
  blown,
}: {
  position: [number, number, number];
  blown: boolean;
}) {
  return (
    <group position={position}>
      <mesh castShadow>
        <cylinderGeometry args={[0.055, 0.055, 0.48, 16]} />
        <meshStandardMaterial color="#f7d9e4" roughness={0.4} />
      </mesh>

      {!blown && <Flame position={[0, 0.34, 0]} />}
    </group>
  );
}

function Flame({ position }: { position: [number, number, number] }) {
  const flame = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!flame.current) return;
    const t = clock.elapsedTime;
    flame.current.scale.y = 1 + Math.sin(t * 12) * 0.12;
    flame.current.rotation.z = Math.sin(t * 8) * 0.12;
  });

  return (
    <group position={position}>
      <mesh ref={flame} position={[0, 0.12, 0]}>
        <sphereGeometry args={[0.085, 16, 16]} />
        <meshBasicMaterial color="#ffbd68" />
      </mesh>
      <pointLight color="#ffb65c" intensity={1.4} distance={2.2} />
    </group>
  );
}

/* ================= TEDDY SERVING ANIMATION ================= */

function ServingScene({
  cakeBites,
  onCakeBite,
}: {
  cakeBites: number;
  onCakeBite: () => void;
}) {
  const teddy = useRef<THREE.Group>(null);
  const servingArm = useRef<THREE.Group>(null);
  const time = useRef(0);

  useFrame((_, delta) => {
    time.current += delta;
    const t = time.current;

    // PHASE 1: Teddy AND the attached cake approach the camera.
    const approach = THREE.MathUtils.clamp(t / 3.3, 0, 1);
    const approachEase = 1 - Math.pow(1 - approach, 3);

    if (teddy.current) {
      teddy.current.position.z = THREE.MathUtils.lerp(
        -3.2,
        -0.65,
        approachEase
      );

      teddy.current.position.y = THREE.MathUtils.lerp(
        -1.05,
        -0.82,
        approachEase
      );

      // Teddy genuinely grows as it approaches.
      teddy.current.scale.setScalar(
        THREE.MathUtils.lerp(0.72, 1.02, approachEase)
      );
    }

    // PHASE 2: Only the cake-carrying arm reaches further forward.
    const extend = THREE.MathUtils.clamp((t - 3.3) / 1.8, 0, 1);
    const extendEase = extend * extend * (3 - 2 * extend);

    if (servingArm.current) {
      servingArm.current.position.x = THREE.MathUtils.lerp(
        0.78,
        0.58,
        extendEase
      );

      servingArm.current.position.y = THREE.MathUtils.lerp(
        1.18,
        1.43,
        extendEase
      );

      servingArm.current.position.z = THREE.MathUtils.lerp(
        0.35,
        2.45,
        extendEase
      );

      servingArm.current.rotation.x = THREE.MathUtils.lerp(
        0,
        -0.12,
        extendEase
      );

      servingArm.current.rotation.z = THREE.MathUtils.lerp(
        -0.22,
        -0.08,
        extendEase
      );
    }
  });

  return (
    <group>
      <group
        ref={teddy}
        position={[-0.85, -1.05, -3.2]}
        scale={0.72}
      >
        <TeddyModel
          servingArm={servingArm}
          cakeBites={cakeBites}
          onCakeBite={onCakeBite}
        />
      </group>
    </group>
  );
}

function TeddyModel({
  servingArm,
  cakeBites,
  onCakeBite,
}: {
  servingArm: RefObject<THREE.Group | null>;
  cakeBites: number;
  onCakeBite: () => void;
}) {
  return (
    <group>
      {/* Feet */}
      {[-0.5, 0.5].map((x) => (
        <mesh key={x} position={[x, 0.25, 0]} castShadow>
          <sphereGeometry args={[0.43, 32, 32]} />
          <meshStandardMaterial color="#b87c4e" roughness={0.9} />
        </mesh>
      ))}

      {/* Body */}
      <mesh position={[0, 0.95, 0]} castShadow>
        <sphereGeometry args={[0.8, 40, 40]} />
        <meshStandardMaterial color="#c58b5d" roughness={0.9} />
      </mesh>

      <mesh position={[0, 0.9, 0.68]}>
        <sphereGeometry args={[0.46, 32, 32]} />
        <meshStandardMaterial color="#f0d3ae" roughness={0.95} />
      </mesh>

      {/* Head */}
      <mesh position={[0, 2.05, 0.04]} castShadow>
        <sphereGeometry args={[0.9, 48, 48]} />
        <meshStandardMaterial color="#c58b5d" roughness={0.9} />
      </mesh>

      {/* Ears */}
      {[-0.68, 0.68].map((x) => (
        <group key={x} position={[x, 2.73, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.29, 28, 28]} />
            <meshStandardMaterial color="#b87c4e" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0, 0.2]}>
            <sphereGeometry args={[0.17, 20, 20]} />
            <meshStandardMaterial color="#e8a6a3" roughness={0.9} />
          </mesh>
        </group>
      ))}

      {/* Muzzle */}
      <mesh position={[0, 1.82, 0.8]}>
        <sphereGeometry args={[0.48, 32, 32]} />
        <meshStandardMaterial color="#f0d7b7" roughness={0.95} />
      </mesh>

      {/* Nose */}
      <mesh position={[0, 1.92, 1.2]}>
        <sphereGeometry args={[0.19, 32, 32]} />
        <meshStandardMaterial color="#593c39" roughness={0.45} />
      </mesh>

      {/* Eyes */}
      {[-0.37, 0.37].map((x) => (
        <group key={x} position={[x, 2.2, 0.82]}>
          <mesh>
            <sphereGeometry args={[0.085, 24, 24]} />
            <meshStandardMaterial color="#21171a" />
          </mesh>
          <mesh position={[0.02, 0.03, 0.07]}>
            <sphereGeometry args={[0.028, 16, 16]} />
            <meshBasicMaterial color="white" />
          </mesh>
        </group>
      ))}

      {/* Cheeks */}
      {[-0.62, 0.62].map((x) => (
        <mesh key={x} position={[x, 1.75, 0.72]}>
          <sphereGeometry args={[0.16, 24, 24]} />
          <meshStandardMaterial
            color="#e7a0a0"
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}

      {/* Left arm */}
      <mesh position={[-0.83, 1.2, 0.12]} rotation={[0, 0, 0.5]}>
        <capsuleGeometry args={[0.21, 0.6, 8, 16]} />
        <meshStandardMaterial color="#c58b5d" roughness={0.9} />
      </mesh>

      {/* RIGHT ARM + PAW + CAKE: ONE CONNECTED GROUP */}
      <group
        ref={servingArm}
        position={[0.78, 1.18, 0.35]}
        rotation={[0, 0, -0.22]}
      >
        {/* Upper arm */}
        <mesh
          position={[0.25, -0.02, 0.12]}
          rotation={[0, 0, -0.65]}
          castShadow
        >
          <capsuleGeometry args={[0.23, 0.72, 8, 16]} />
          <meshStandardMaterial color="#c58b5d" roughness={0.9} />
        </mesh>

        {/* Paw */}
        <mesh position={[0.65, -0.12, 0.34]} castShadow>
          <sphereGeometry args={[0.3, 28, 28]} />
          <meshStandardMaterial color="#c58b5d" roughness={0.9} />
        </mesh>

        {/* Actual cake piece held on top of the paw */}
        <HeldCakePiece
          position={[0.85, 0.1, 0.7]}
          bites={cakeBites}
          onBite={onCakeBite}
        />
      </group>
    </group>
  );
}

/* ================= INTERACTIVE HELD CAKE PIECE ================= */

const CAKE_SEGMENT_CENTERS = [-0.4, 0, 0.4] as const;

function createCakeLayerGeometry({
  width,
  height,
  depth,
  notch,
}: {
  width: number;
  height: number;
  depth: number;
  notch?: { y: number; radius: number };
}) {
  const shape = new THREE.Shape();
  const w = width / 2;
  const h = height / 2;

  shape.moveTo(-w, -h);
  shape.lineTo(w, -h);

  if (notch) {
    const radius = Math.min(notch.radius, h * 0.9);
    const notchY = THREE.MathUtils.clamp(notch.y, -h + radius, h - radius);

    shape.lineTo(w, notchY - radius);
    shape.absarc(w, notchY, radius, -Math.PI / 2, Math.PI / 2, true);
    shape.lineTo(w, h);
  } else {
    shape.lineTo(w, h);
  }

  shape.lineTo(-w, h);
  shape.closePath();

  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: false,
    curveSegments: 24,
  });
}

function CakeLayer({
  width,
  height,
  depth,
  y,
  color,
  roughness,
  notchY,
  notchRadius,
}: {
  width: number;
  height: number;
  depth: number;
  y: number;
  color: string;
  roughness: number;
  notchY?: number;
  notchRadius?: number;
}) {
  const geometry = useMemo(() => {
    const hasNotch =
      typeof notchRadius === "number" && notchRadius > 0;

    return createCakeLayerGeometry({
      width,
      height,
      depth,
      notch: hasNotch
        ? { y: notchY ?? 0, radius: notchRadius }
        : undefined,
    });
  }, [width, height, depth, notchY, notchRadius]);

  return (
    <mesh
      geometry={geometry}
      position={[0, y, -depth / 2]}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial color={color} roughness={roughness} />
    </mesh>
  );
}

/* The cake is a child of the serving arm.
   It moves and grows with the teddy, then with the extended hand. */
function HeldCakePiece({
  position,
  bites,
  onBite,
}: {
  position: [number, number, number];
  bites: number;
  onBite: () => void;
}) {
  const segmentRefs = useRef<Array<THREE.Group | null>>([
    null,
    null,
    null,
  ]);

  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  useFrame((_, delta) => {
    segmentRefs.current.forEach((segment, index) => {
      if (!segment) return;

      // Rightmost segment is eaten first, then middle, then left.
      const target = bites > 2 - index ? 0 : 1;
      const next = THREE.MathUtils.damp(
        segment.scale.x,
        target,
        7,
        delta
      );

      segment.scale.set(next, next, next);
      segment.visible = target === 1 || next > 0.01;
    });
  });

  return (
    <group
      position={position}
      rotation={[0.05, -0.2, -0.08]}
      scale={1.45}
      onClick={(event) => {
        event.stopPropagation();

        if (bites >= 3) return;

        onBite();

        if (bites === 2) {
          document.body.style.cursor = "auto";
        }
      }}
      onPointerOver={(event) => {
        event.stopPropagation();

        if (bites < 3) {
          document.body.style.cursor = "pointer";
        }
      }}
      onPointerOut={(event) => {
        event.stopPropagation();
        document.body.style.cursor = "auto";
      }}
    >
      {CAKE_SEGMENT_CENTERS.map((center, index) => {
        const hasNotch =
          (bites === 1 && index === 1) ||
          (bites === 2 && index === 0);

        return (
          <group
            key={index}
            ref={(segment) => {
              segmentRefs.current[index] = segment;
            }}
            position={[center, 0, 0]}
          >
            {/* Sponge */}
            <CakeLayer
              width={0.4}
              height={0.38}
              depth={0.95}
              y={0}
              color="#c98569"
              roughness={0.55}
              notchY={0}
              notchRadius={hasNotch ? 0.09 : undefined}
            />

            {/* Cream layer */}
            <CakeLayer
              width={0.4}
              height={0.12}
              depth={0.97}
              y={0.21}
              color="#fff0df"
              roughness={0.4}
              notchY={0}
              notchRadius={hasNotch ? 0.09 : undefined}
            />

            {/* Frosting */}
            <CakeLayer
              width={0.4}
              height={0.14}
              depth={1}
              y={0.34}
              color="#f9dfd0"
              roughness={0.35}
              notchY={0}
              notchRadius={hasNotch ? 0.09 : undefined}
            />

            {/* Cherry on the middle segment */}
            {index === 1 && (
              <mesh position={[0.1, 0.53, 0]}>
                <sphereGeometry args={[0.18, 28, 28]} />
                <meshStandardMaterial color="#bd536a" roughness={0.3} />
              </mesh>
            )}

            {/* Cream decoration on the left segment */}
            {index === 0 && (
              <mesh position={[0.02, 0.45, 0.12]}>
                <sphereGeometry args={[0.09, 20, 20]} />
                <meshStandardMaterial color="#fff4e9" />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

/* ================= FIREWORKS ================= */

function FireworkParticles() {
  const points = useMemo(() => {
    const result: THREE.Vector3[] = [];

    for (let burst = 0; burst < 7; burst++) {
      const center = new THREE.Vector3(
        (Math.random() - 0.5) * 9,
        2 + Math.random() * 4,
        -3 - Math.random() * 3
      );

      for (let i = 0; i < 45; i++) {
        const direction = new THREE.Vector3(
          Math.random() - 0.5,
          Math.random() - 0.5,
          Math.random() - 0.5
        ).normalize();

        result.push(
          center.clone().add(direction.multiplyScalar(0.8 + Math.random() * 1.2))
        );
      }
    }

    return result;
  }, []);

  return (
    <group>
      {points.map((point, index) => (
        <mesh key={index} position={point}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial
            color={["#f5c6d5", "#f5d8a9", "#cbb8eb", "#fff0d5"][index % 4]}
          />
        </mesh>
      ))}

      <Sparkles
        count={180}
        scale={[12, 8, 8]}
        size={4}
        speed={1.4}
        color="#f6c8d6"
      />
    </group>
  );
}