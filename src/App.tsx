
import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import Memories from "./Components/Memories/Memories";
import Intro from "./Components/Intro/Intro";
import Reveal from "./Components/Reveal/Reveal";
import End from "./Components/End/End";
import Celebration from "./Components/Celebration/Celebration";
import Letter from "./Components/Letter/Letter";
import Finale from "./Components/Finale/Finale";
import BirthdayCountdown from "./Components/BirthdayCountdown/BirthdayCountdown";
type PartName = "head" | "ear" | "belly" | "hand" | "foot";

type Page = "intro" | "reveal" | "end" | "celebration" | "memories" | "letter" | "finale";

const dialogues: Record<PartName, string[]> = {
  head: ["Hey! Don't mess up my hair! 😤", "Aww, that tickles! 🥰"],
  ear: ["Hehe! My ears! 😂", "Careful, they're sensitive! 🥺"],
  belly: ["OUCH! My tummy! 😭", "That tickles so much! 😂"],
  hand: ["Heyyy! Give me your hand! 💗", "Come here, hug me! 🧸"],
  foot: ["HEY! My little feet! 😭", "Stop that! Hahaha!"],
};

import type { ReactNode } from "react";

function BirthdayPage({
  name,
  children,
}: {
  name: string;
  children: ReactNode;
}) {
  return (
    <>
      <BirthdayCountdown name={name} />
      {children}
    </>
  );
}
export default function App() {
  const [page, setPage] = useState<Page>("intro");
  const [dialogue, setDialogue] = useState("");
  const [isTalking, setIsTalking] = useState(false);
  const [heartExpanding, setHeartExpanding] = useState(false);

  const controlsRef = useRef<OrbitControlsImpl>(null);

  const dialogueIndexRef = useRef<Record<PartName, number>>({
    head: 0,
    ear: 0,
    belly: 0,
    hand: 0,
    foot: 0,
  });

  // Celebration name from URL
  const birthdayName =
    new URLSearchParams(window.location.search).get("name")?.trim() ||
    "Someone Special";

  // Audio pop effect
  const playPop = () => {
    try {
      const ctx = new AudioContext();
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();

      oscillator.type = "sine";

      oscillator.frequency.setValueAtTime(650, ctx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(
        280,
        ctx.currentTime + 0.13
      );

      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(
        0.13,
        ctx.currentTime + 0.01
      );
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        ctx.currentTime + 0.17
      );

      oscillator.connect(gain);
      gain.connect(ctx.destination);

      oscillator.start();
      oscillator.stop(ctx.currentTime + 0.18);

      oscillator.onended = () => void ctx.close();
    } catch (error) {
      console.warn("Audio unavailable:", error);
    }
  };

  // Listen for Reveal -> Celebration navigation
  useEffect(() => {
    const goToCelebration = () => {
      window.speechSynthesis?.cancel();
      setIsTalking(false);
      setDialogue("");
      setPage("celebration");
    };

    window.addEventListener("birthday:celebrate", goToCelebration);

    return () => {
      window.removeEventListener("birthday:celebrate", goToCelebration);
      window.speechSynthesis?.cancel();
    };
  }, []);

  // Teddy voice
  const speak = (text: string) => {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.15;
    utterance.pitch = 1.55;
    utterance.volume = 1;

    utterance.onstart = () => setIsTalking(true);
    utterance.onend = () => setIsTalking(false);
    utterance.onerror = () => setIsTalking(false);

    window.speechSynthesis.speak(utterance);
  };

  // Teddy interaction
  const handlePartClick = (part: PartName) => {
    if (heartExpanding) return;

    const lines = dialogues[part];
    const index = dialogueIndexRef.current[part];
    const line = lines[index];

    dialogueIndexRef.current[part] = (index + 1) % lines.length;

    setDialogue(line);
    playPop();
    speak(line);
  };

  // Intro -> Reveal
  const handleStart = () => {
    if (heartExpanding) return;

    window.speechSynthesis?.cancel();
    setIsTalking(false);
    setDialogue("");

    controlsRef.current?.reset();
    setHeartExpanding(true);

    window.setTimeout(() => {
      setPage("reveal");
      setHeartExpanding(false);
    }, 1500);
  };

  // Intro -> End
  const handleEnd = () => {
    window.speechSynthesis?.cancel();
    setIsTalking(false);
    setDialogue("");
    setPage("end");
  };

  // End -> Intro
  const handleBack = () => {
    setHeartExpanding(false);
    setDialogue("");
    setPage("intro");
  };

  // Celebration -> Intro
  // Replace this destination with Memories when that page is connected.
  const handleCelebrationContinue = () => {
    setPage("memories");
  };

  // END PAGE
  if (page === "end") {
    return (
      <BirthdayPage name={birthdayName}>
        <End onBack={handleBack} />
      </BirthdayPage>
    );
  }

  // REVEAL PAGE
  if (page === "reveal") {
    return (
      <BirthdayPage name={birthdayName}>
        <Reveal />
      </BirthdayPage>
    );
  }

  // CELEBRATION PAGE
  if (page === "celebration") {
    return (
      <BirthdayPage name={birthdayName}>
        <Celebration
          name={birthdayName}
          onContinue={handleCelebrationContinue}
        />
      </BirthdayPage>
    );
  }
  // MEMORIES PAGE
  if (page === "memories") {
    return (
      <BirthdayPage name={birthdayName}>
        <Memories
          name={birthdayName}
          onContinue={() => setPage("letter")}
        />
      </BirthdayPage>
    );
  }

  if (page === "letter") {
    return (
      <BirthdayPage name={birthdayName}>
        <Letter
          name={birthdayName}
          onContinue={() => setPage("finale")}
        />
      </BirthdayPage>
    );
  }

  if (page === "finale") {
    return (
      <BirthdayPage name={birthdayName}>
        <Finale name={birthdayName} />
      </BirthdayPage>
    );
  }

  // INTRO PAGE
  return (
    <BirthdayPage name={birthdayName}>

      <main
        style={{
          width: "100%",
          height: "100svh",
          position: "relative",
          overflow: "hidden",
          background: "#101B30",
        }}
      >
        <Canvas
          camera={{ position: [0, 0, 8], fov: 45 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: false }}
        >
          <color attach="background" args={["#101B30"]} />

          <ambientLight intensity={1.5} />
          <directionalLight position={[4, 5, 6]} intensity={2} />

          <pointLight
            position={[-4, 2, 3]}
            color="#65DDE0"
            intensity={30}
          />

          <pointLight
            position={[4, -2, 2]}
            color="#FF719A"
            intensity={25}
          />

          <pointLight
            position={[0, 4, 2]}
            color="#FFE477"
            intensity={15}
          />

          <Stars
            radius={70}
            depth={45}
            count={2500}
            factor={4}
            saturation={0.7}
            fade
            speed={0.5}
          />

          <Intro
            onStart={handleStart}
            onEnd={handleEnd}
            onPartClick={handlePartClick}
            isTalking={isTalking}
            heartExpanding={heartExpanding}
          />

          <OrbitControls
            ref={controlsRef}
            makeDefault
            enablePan={false}
            enableZoom={!heartExpanding}
            enableRotate={!heartExpanding}
            enableDamping
            dampingFactor={0.08}
            minDistance={5}
            maxDistance={11}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={(Math.PI * 2) / 3}
            rotateSpeed={0.8}
            zoomSpeed={0.8}
          />
        </Canvas>

        {dialogue && !heartExpanding && (
          <div
            style={{
              position: "absolute",
              top: "8%",
              left: "50%",
              transform: "translateX(-50%)",
              width: "max-content",
              maxWidth: "85%",
              padding: "15px 24px",
              borderRadius: "24px",
              background: "#FFF0F3",
              color: "#9B365A",
              fontSize: "clamp(14px, 2vw, 19px)",
              fontWeight: 700,
              textAlign: "center",
              boxShadow: "0 8px 35px rgba(255, 80, 130, 0.25)",
              zIndex: 5,
              pointerEvents: "none",
            }}
          >
            {dialogue}
          </div>
        )}

        {!heartExpanding && (
          <div
            style={{
              position: "absolute",
              bottom: "26px",
              width: "100%",
              textAlign: "center",
              color: "#DCE7F5",
              fontSize: "12px",
              letterSpacing: "2px",
              fontFamily: "sans-serif",
              pointerEvents: "none",
            }}
          >
            TOUCH THE TEDDY • ROTATE TO FIND THE SECRET
          </div>
        )}

        {heartExpanding && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "#FF174F",
              opacity: 0,
              animation: "heartFade 1.5s ease-in forwards",
              pointerEvents: "none",
              zIndex: 10,
            }}
          />
        )}

        <style>
          {`
          @keyframes heartFade {
            0% { opacity: 0; }
            45% { opacity: 0.35; }
            100% { opacity: 1; }
          }
        `}
        </style>
      </main>
    </BirthdayPage>

  );
}
