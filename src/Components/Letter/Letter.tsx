import { useEffect, useRef, useState, useCallback } from "react";
import type { RefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { ThreeEvent } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { AnimatePresence, motion, animate, useMotionValue } from "framer-motion";
import * as THREE from "three";
import "./Letter.css";
import HeartShape from "../HeartShape";
import Crack from "../Crack";
import { RoseCanvas } from "../RoseModel";
import { getBirthdayName, getLetterMessage } from "../../data/Letter";

interface LetterProps {
  name?: string;
  onContinue?: () => void;
}

type Stage = "idle" | "flying" | "impact" | "expanding" | "scene";

interface Rect {
  left: number;
  top: number;
  width: number;
  height: number;
}

/* ---------------- archery geometry (viewBox 1000 x 600) ---------------- */
const HEART_TX = 800;
const HEART_TY = 250;
const HEART_SCALE = 0.75;
const ARROW_TIP_LOCAL_X = 240;
const ARROW_HIT_X = 810; // heart's left surface at y = 300
const ARROW_FLIGHT_DX = ARROW_HIT_X - ARROW_TIP_LOCAL_X; // 570

/* =========================================================
   TEDDY (procedural, articulated)
   ========================================================= */

interface TeddyProps {
  fur: string;
  muzzle: string;
  nose: string;
  side: "left" | "right";
  rootRef: RefObject<THREE.Group | null>;
  interactive?: boolean;
  activeDrag?: { current: "left" | "right" | null };
}

function Teddy({
  fur,
  muzzle,
  nose,
  side,
  rootRef,
  interactive = false,
  activeDrag,
}: TeddyProps) {
  const root = rootRef;
  const leftArm = useRef<THREE.Group>(null);
  const rightArm = useRef<THREE.Group>(null);
  const leftLeg = useRef<THREE.Group>(null);
  const rightLeg = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);

  const dragState = useRef<"none" | "dragging" | "returning">("none");
  const dragTarget = useRef(new THREE.Vector3());
  const dragOffset = useRef(new THREE.Vector3());
  const dragPlane = useRef(new THREE.Plane());
  const dragCamera = useRef<THREE.Camera | null>(null);
  const dragCanvas = useRef<HTMLCanvasElement | null>(null);
  const dragBounds = useRef({ x: 3, y: 1.6 });
  const velocity = useRef(new THREE.Vector3());
  const returnTime = useRef(0);
  const cleanupDrag = useRef<(() => void) | null>(null);
  const springTarget = useRef(new THREE.Vector3());

  useEffect(() => {
    return () => {
      cleanupDrag.current?.();
      document.body.style.cursor = "auto";
    };
  }, []);

  const sign = side === "left" ? -1 : 1; // world x sign

  const handlePointerDown = (event: ThreeEvent<PointerEvent>) => {
    if (!interactive) return;
    if (dragState.current !== "none") return;
    if (activeDrag && activeDrag.current && activeDrag.current !== side) return;
    if (!root.current) return;

    event.stopPropagation();
    event.nativeEvent.preventDefault?.();

    const canvas = event.nativeEvent.target as HTMLCanvasElement | null;
    const parent = root.current.parent;
    if (!canvas || !parent) return;

    if (activeDrag) activeDrag.current = side;

    const camera = event.camera;
    const normal = new THREE.Vector3();
    camera.getWorldDirection(normal);
    const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(
      normal,
      event.point
    );

    dragPlane.current = plane;
    dragCamera.current = camera;
    dragCanvas.current = canvas;

    const dist = Math.abs(plane.distanceToPoint(camera.position));
    const persp = camera as THREE.PerspectiveCamera;
    const vFov = THREE.MathUtils.degToRad(persp.fov);
    const height = 2 * Math.tan(vFov / 2) * dist;
    const width = height * (persp.aspect || 1);
    dragBounds.current = {
      x: Math.max(1.5, width / 2 - 0.8),
      y: Math.max(1.0, height / 2 - 1.0),
    };

    const localPoint = parent.worldToLocal(event.point.clone());
    dragOffset.current.copy(root.current.position).sub(localPoint);

    dragState.current = "dragging";
    dragTarget.current.copy(root.current.position);

    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const hit = new THREE.Vector3();

    const onMove = (ev: PointerEvent) => {
      if (!dragCanvas.current || !dragCamera.current) return;
      ev.preventDefault();

      const r = dragCanvas.current.getBoundingClientRect();
      ndc.x = ((ev.clientX - r.left) / r.width) * 2 - 1;
      ndc.y = -((ev.clientY - r.top) / r.height) * 2 + 1;

      raycaster.setFromCamera(ndc, dragCamera.current);

      if (raycaster.ray.intersectPlane(dragPlane.current, hit)) {
        const p = parent.worldToLocal(hit.clone());
        p.add(dragOffset.current);
        p.x = THREE.MathUtils.clamp(
          p.x,
          -dragBounds.current.x,
          dragBounds.current.x
        );
        p.y = THREE.MathUtils.clamp(
          p.y,
          -dragBounds.current.y,
          dragBounds.current.y
        );
        p.z = THREE.MathUtils.clamp(p.z, -0.5, 0.5);
        dragTarget.current.copy(p);
      }
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      cleanupDrag.current = null;

      if (dragState.current === "dragging") {
        dragState.current = "returning";
        velocity.current.set(0, 0, 0);
        returnTime.current = 0;
      }

      if (activeDrag) activeDrag.current = null;
      document.body.style.cursor = "auto";
    };

    window.addEventListener("pointermove", onMove, { passive: false });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    cleanupDrag.current = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };

    document.body.style.cursor = "grabbing";
  };

  const handlePointerOver = (event: ThreeEvent<PointerEvent>) => {
    if (!interactive) return;
    if (dragState.current === "none") {
      event.stopPropagation();
      document.body.style.cursor = "grab";
    }
  };

  const handlePointerOut = (event: ThreeEvent<PointerEvent>) => {
    if (!interactive) return;
    if (dragState.current === "none") {
      event.stopPropagation();
      document.body.style.cursor = "auto";
    }
  };

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const approach = THREE.MathUtils.smoothstep(t, 0.3, 2.3);
    const hug = THREE.MathUtils.smoothstep(t, 2.3, 3.1);
    const breathe = Math.sin(t * 2.2) * 0.014 * hug;

    if (root.current) {
      const homeX = THREE.MathUtils.lerp(sign * 2.3, sign * 0.62, approach);
      const homeY = Math.sin(t * 11) * 0.06 * (1 - hug) + breathe;
      const homeZ = 0;

      if (dragState.current === "dragging") {
        root.current.position.copy(dragTarget.current);
      } else if (dragState.current === "returning") {
        returnTime.current += delta;
        const target = springTarget.current.set(homeX, homeY, homeZ);
        const pos = root.current.position;
        const dt = Math.min(delta, 0.02);
        const stiffness = 260;
        const damping = 18;

        velocity.current.x += (target.x - pos.x) * stiffness * dt;
        velocity.current.y += (target.y - pos.y) * stiffness * dt;
        velocity.current.z += (target.z - pos.z) * stiffness * dt;
        velocity.current.multiplyScalar(Math.max(0, 1 - damping * dt));
        pos.addScaledVector(velocity.current, dt);

        if (
          returnTime.current > 0.8 ||
          (pos.distanceTo(target) < 0.04 && velocity.current.length() < 0.4)
        ) {
          pos.copy(target);
          velocity.current.set(0, 0, 0);
          dragState.current = "none";
        }
      } else {
        root.current.position.x = homeX;
        root.current.position.y = homeY;
        root.current.position.z = homeZ;
      }

      // Run in from the sides, stop close enough for the bodies to press together.
      // Face each other (mostly profile, slightly toward camera).
      root.current.rotation.y = -sign * THREE.MathUtils.lerp(0.45, 0.95, approach);

      // Lean into the partner during the hug.
      root.current.rotation.z = sign * 0.07 * hug;

      const s = 1.18;
      root.current.scale.set(s, s * (1 - 0.03 * hug), s);
    }

    // Arms: pivot moves forward/inward + rotates around the partner.
    if (leftArm.current) {
      leftArm.current.position.set(
        THREE.MathUtils.lerp(-0.37, -0.16, hug),
        THREE.MathUtils.lerp(-0.12, -0.06, hug),
        THREE.MathUtils.lerp(0.08, 0.26, hug)
      );
      leftArm.current.rotation.y = THREE.MathUtils.lerp(0, 1.75, hug);
      leftArm.current.rotation.z = THREE.MathUtils.lerp(-0.12, -0.25, hug);
    }
    if (rightArm.current) {
      rightArm.current.position.set(
        THREE.MathUtils.lerp(0.37, 0.16, hug),
        THREE.MathUtils.lerp(-0.12, -0.06, hug),
        THREE.MathUtils.lerp(0.08, 0.26, hug)
      );
      rightArm.current.rotation.y = THREE.MathUtils.lerp(0, -1.75, hug);
      rightArm.current.rotation.z = THREE.MathUtils.lerp(0.12, 0.25, hug);
    }

    // Running steps settle during the hug.
    const step = Math.sin(t * 11) * 0.5 * (1 - hug);
    if (leftLeg.current) leftLeg.current.rotation.x = step;
    if (rightLeg.current) rightLeg.current.rotation.x = -step;

    // Head nuzzles toward the partner.
    if (head.current) {
      head.current.rotation.x = 0.24 * hug;
      head.current.rotation.z = sign * 0.05 * hug;
      head.current.position.z = 0.03 + 0.05 * hug;
    }
  });

  return (
    <group
      ref={root}
      scale={1.18}
      onPointerDown={handlePointerDown}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {/* Body */}
      <mesh position={[0, -0.43, 0]} scale={[0.48, 0.59, 0.38]} castShadow>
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

      {/* Arms */}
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

function HugScene({
  interactive,
  onSeparation,
}: {
  interactive: boolean;
  onSeparation: (value: number) => void;
}) {
  const scene = useRef<THREE.Group>(null);
  const leftRoot = useRef<THREE.Group | null>(null);
  const rightRoot = useRef<THREE.Group | null>(null);
  const activeDrag = useRef<"left" | "right" | null>(null);
  const lastSep = useRef(0);

  useFrame((state) => {
    if (!scene.current) return;
    const t = state.clock.elapsedTime;
    const hug = THREE.MathUtils.smoothstep(t, 2.3, 3.1);
    scene.current.scale.set(
      1 + Math.sin(t * 3.2) * 0.016 * hug,
      1 + Math.sin(t * 3.2) * 0.01 * hug,
      1
    );

    if (interactive && leftRoot.current && rightRoot.current) {
      const dist = leftRoot.current.position.distanceTo(
        rightRoot.current.position
      );
      const homeDist = 1.24;
      const maxDist = 3.4;
      const sep = THREE.MathUtils.clamp(
        (dist - homeDist) / (maxDist - homeDist),
        0,
        1
      );

      if (
        Math.abs(sep - lastSep.current) > 0.02 ||
        (sep === 0 && lastSep.current !== 0)
      ) {
        lastSep.current = sep;
        onSeparation(sep);
      }
    }
  });

  return (
    <group ref={scene}>
      <Teddy
        fur="#f4eee5"
        muzzle="#fff9f1"
        nose="#33251f"
        side="left"
        rootRef={leftRoot}
        interactive={interactive}
        activeDrag={activeDrag}
      />
      <Teddy
        fur="#a96e49"
        muzzle="#d7a17b"
        nose="#38231c"
        side="right"
        rootRef={rightRoot}
        interactive={interactive}
        activeDrag={activeDrag}
      />
    </group>
  );
}

function TeddyCanvas({
  interactive,
  onSeparation,
}: {
  interactive: boolean;
  onSeparation: (value: number) => void;
}) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0.1, 7.6], fov: 38 }}
    >
      <ambientLight intensity={1.35} />
      <directionalLight position={[-3, 6, 5]} intensity={2.2} castShadow />
      <pointLight position={[0, 1, 4]} intensity={1.1} color="#ffd0d8" />
      <Float speed={0.6} rotationIntensity={0.01} floatIntensity={0.02}>
        <HugScene interactive={interactive} onSeparation={onSeparation} />
      </Float>
    </Canvas>
  );
}

/* =========================================================
   LETTER PAGE
   ========================================================= */

export default function Letter({ name, onContinue }: LetterProps) {
  const birthdayName = getBirthdayName(name);
  const message = getLetterMessage(birthdayName);

  const [roseOpen, setRoseOpen] = useState(false);
  const [stage, setStage] = useState<Stage>("idle");
  const [dragOffset, setDragOffset] = useState(0);
  const [heartRect, setHeartRect] = useState<Rect | null>(null);
  const [hugDone, setHugDone] = useState(false);
  const [viewport, setViewport] = useState({
    w: window.innerWidth,
    h: window.innerHeight,
  });

  const svgRef = useRef<SVGSVGElement>(null);
  const heartRef = useRef<SVGGElement>(null);
  const dragOffsetRef = useRef(0);
  const cleanupDrag = useRef<(() => void) | null>(null);

  const crackOpacity = useMotionValue(1);
  const sepAnim = useRef<ReturnType<typeof animate> | null>(null);
  const hugDoneRef = useRef(false);

  /* ---------- cleanup ---------- */
  useEffect(() => {
    return () => {
      cleanupDrag.current?.();
      sepAnim.current?.stop();
      document.body.style.cursor = "auto";
    };
  }, []);

  /* ---------- viewport tracking (for expansion math) ---------- */
  useEffect(() => {
    const onResize = () =>
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  /* ---------- escape closes rose ---------- */
  useEffect(() => {
    if (!roseOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setRoseOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [roseOpen]);

  /* ---------- stage timeline ---------- */
  useEffect(() => {
    if (stage === "flying") {
      const t = setTimeout(() => setStage("impact"), 850);
      return () => clearTimeout(t);
    }
    if (stage === "impact") {
      const t = setTimeout(() => setStage("expanding"), 450);
      return () => clearTimeout(t);
    }
    if (stage === "expanding") {
      const t = setTimeout(() => setStage("scene"), 1300);
      return () => clearTimeout(t);
    }
    if (stage === "scene") {
      // hug completes at ~3.1s in the Canvas clock; crack fades right then
      const t = setTimeout(() => setHugDone(true), 2900);
      return () => clearTimeout(t);
    }
  }, [stage]);

  /* ---------- crack opacity follows hug state + teddy separation ---------- */
  useEffect(() => {
    hugDoneRef.current = hugDone;

    if (hugDone) {
      sepAnim.current?.stop();
      sepAnim.current = animate(crackOpacity, 0, {
        duration: 0.55,
        ease: "easeOut",
      });
      return () => {
        sepAnim.current?.stop();
      };
    } else {
      crackOpacity.set(1);
    }
  }, [hugDone, crackOpacity]);

  const handleSeparation = useCallback(
    (value: number) => {
      if (!hugDoneRef.current) return;
      sepAnim.current?.stop();
      sepAnim.current = animate(crackOpacity, value, {
        duration: value === 0 ? 0.55 : 0.15,
        ease: "easeOut",
      });
    },
    [crackOpacity]
  );

  /* ---------- measure the heart when the arrow hits ---------- */
  useEffect(() => {
    if (stage === "impact") {
      const r = heartRef.current?.getBoundingClientRect();
      if (r) {
        setHeartRect({
          left: r.left,
          top: r.top,
          width: r.width,
          height: r.height,
        });
      }
    }
  }, [stage]);

  /* ---------- pointer dragging (window listeners, robust) ---------- */
  const handleArrowPointerDown = (e: React.PointerEvent<SVGGElement>) => {
    if (stage !== "idle") return;
    e.preventDefault();

    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const toViewBoxX = (clientX: number) =>
      ((clientX - rect.left) / rect.width) * 1000;

    const startX = toViewBoxX(e.clientX);
    dragOffsetRef.current = 0;

    const onMove = (ev: PointerEvent) => {
      const delta = toViewBoxX(ev.clientX) - startX;
      const clamped = Math.max(-80, Math.min(0, delta));
      dragOffsetRef.current = clamped;
      setDragOffset(clamped);
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      cleanupDrag.current = null;

      if (dragOffsetRef.current < -12) {
        setDragOffset(0);
        dragOffsetRef.current = 0;
        setStage("flying");
      } else {
        setDragOffset(0);
        dragOffsetRef.current = 0;
      }
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    cleanupDrag.current = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  };

  /* ---------- geometry derived values ---------- */
  const cracked = stage === "impact" || stage === "expanding" || stage === "scene";
  const arrowAtHeart = stage !== "idle";

  const stringControlX = 120 + dragOffset * 2;
  const stringPath = `M130 175 Q${stringControlX} 300 130 425`;
  const bowPath = `M130 175 Q${35 + dragOffset * 0.15} 300 130 425`;

  // Giant heart expansion (only after the heart rect is known)
  let giantHeartStyle: React.CSSProperties | null = null;
  let giantHeartAnim: { x: number; y: number; scale: number } | null = null;
  let crackStyle: React.CSSProperties | null = null;
  let crackAnim: { x: number; y: number; scale: number } | null = null;

  if (heartRect && (stage === "expanding" || stage === "scene")) {
    const { w: vw, h: vh } = viewport;

    const scaleToCover = Math.max(
      (3.2 * vh) / heartRect.height,
      (3.2 * vw) / heartRect.width
    );
    giantHeartStyle = {
      left: heartRect.left,
      top: heartRect.top,
      width: heartRect.width,
      height: heartRect.height,
    };
    giantHeartAnim = {
      x: vw / 2 - (heartRect.left + heartRect.width / 2),
      y: vh / 2 - (heartRect.top + heartRect.height / 2),
      scale: scaleToCover,
    };

    // Exact crack region inside the heart's 200x185 viewBox → screen px
    const crackInit = {
      left: heartRect.left + (60 / 200) * heartRect.width,
      top: heartRect.top + (30 / 185) * heartRect.height,
      width: (80 / 200) * heartRect.width,
      height: (140 / 185) * heartRect.height,
    };
    const targetCrackHeight = vh * 0.44;
    crackStyle = {
      left: crackInit.left,
      top: crackInit.top,
      width: crackInit.width,
      height: crackInit.height,
    };
    crackAnim = {
      x: vw / 2 - (crackInit.left + crackInit.width / 2),
      y: vh * 0.46 - (crackInit.top + crackInit.height / 2),
      scale: targetCrackHeight / crackInit.height,
    };
  }

  return (
    <main className="letter-world">
      <div className="old-room" />
      <div className="room-vignette" />
      <div className="room-grain" />

      {/* Letter content — unmounted once the teddy scene takes over */}
      {stage !== "scene" && (
        <>
          <motion.header
            className="letter-heading"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span>✧ &nbsp; A LETTER THAT FOUND ITS WAY TO YOU &nbsp; ✧</span>
            <h1>
              Words kept <em>for you.</em>
            </h1>
            <p>Some feelings are worth putting on paper.</p>
            <div className="stretch-label">
              ✦ &nbsp; STRETCH THE ARROW FOR THE FINAL SURPRISE &nbsp; ✦
            </div>
          </motion.header>

          <section className="letter-stage">
            {/* Parchment + 3D rose anchored to it */}
            <motion.article
              className="paper-wrap"
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <button
                type="button"
                className="paper-rose"
                onClick={() => setRoseOpen(true)}
                aria-label="Open your rose gift"
              >
                <div className="paper-rose-canvas">
                  <RoseCanvas />
                </div>
                <span>A little gift</span>
              </button>

              <div className="paper-roll top" />
              <div className="parchment">
                <div className="paper-meta">
                  <span>A NOTE FROM THE HEART</span>
                  <span>♡</span>
                </div>
                <div className="paper-rule">
                  <span>✦</span>
                </div>

                <div className="letter-copy">
                  <h2>Dear {birthdayName},</h2>
                  {message.paragraphs.map((p, i) => (
                    <p key={`${birthdayName}-p-${i}`}>{p}</p>
                  ))}
                  <p className="letter-closing">{message.closing}</p>
                  <div className="signature">
                    <span>With lots of good wishes,</span>
                    <strong>Someone who wishes you well ♡</strong>
                  </div>
                </div>

                <div className="paper-foot">
                  ✦ &nbsp; WRITTEN WITH LOVE &nbsp; ✦
                </div>
              </div>
              <div className="paper-roll bottom" />
            </motion.article>

            {/* Archery scene */}
            <svg
              ref={svgRef}
              className="archery-svg"
              viewBox="0 0 1000 600"
              preserveAspectRatio="xMidYMid meet"
            >
              {/* Bow */}
              <path
                d={bowPath}
                fill="none"
                stroke="#8f5c32"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <path
                d={bowPath}
                fill="none"
                stroke="#d19a5d"
                strokeWidth="2"
                opacity=".8"
              />

              {/* Bowstring — deforms toward the nock */}
              <path
                d={stringPath}
                fill="none"
                stroke="#e8d0a2"
                strokeWidth="2.4"
                strokeLinecap="round"
              />

              {/* Grip */}
              <path
                d="M120 286 Q130 300 120 314"
                fill="none"
                stroke="#59361f"
                strokeWidth="9"
                strokeLinecap="round"
              />

              {/* Arrow */}
              <motion.g
                className="arrow-group"
                initial={false}
                animate={
                  arrowAtHeart
                    ? { x: ARROW_FLIGHT_DX, y: 0, opacity: 1 }
                    : { x: dragOffset, y: 0, opacity: 1 }
                }
                transition={
                  arrowAtHeart
                    ? { duration: 0.85, ease: [0.2, 0.75, 0.3, 1] }
                    : { type: "spring", stiffness: 240, damping: 24 }
                }
                onPointerDown={handleArrowPointerDown}
                style={{
                  cursor: stage === "idle" ? "grab" : "default",
                  touchAction: "none",
                }}
              >
                <line
                  x1="125"
                  y1="300"
                  x2="232"
                  y2="300"
                  stroke="#754522"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <line
                  x1="125"
                  y1="300"
                  x2="232"
                  y2="300"
                  stroke="#d6a36b"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path d="M240 300 L222 289 L226 300 L222 311 Z" fill="#e8d4a8" />
                <path d="M125 300 L143 288 L138 300 L143 312 Z" fill="#a70d32" />
                <path d="M170 300 L160 286 L180 300 L160 314 Z" fill="#a70d32" />
                <circle cx="125" cy="300" r="7" fill="#d9b27c" />
                {/* generous hit area */}
                <rect
                  x="105"
                  y="270"
                  width="165"
                  height="60"
                  fill="transparent"
                  style={{ pointerEvents: "all" }}
                />
              </motion.g>

              {/* Flight trail */}
              {stage === "flying" && (
                <motion.path
                  d="M240 300 Q525 235 810 300"
                  fill="none"
                  stroke="#f5d5a0"
                  strokeWidth="2"
                  strokeDasharray="8 10"
                  initial={{ pathLength: 0, opacity: 0.8 }}
                  animate={{ pathLength: 1, opacity: 0 }}
                  transition={{ duration: 0.8 }}
                />
              )}

              {/* Impact ring */}
              {cracked && (
                <motion.circle
                  cx={ARROW_HIT_X}
                  cy={300}
                  r={4}
                  fill="none"
                  stroke="#ffe0e6"
                  strokeWidth="4"
                  initial={{ r: 6, opacity: 1 }}
                  animate={{ r: 70, opacity: 0 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                />
              )}

              {/* Heart target */}
              <g
                ref={heartRef}
                transform={`translate(${HEART_TX} ${HEART_TY}) scale(${HEART_SCALE})`}
              >
                <HeartShape
                  cracked={stage === "impact"}
                  width={200}
                  height={185}
                  className="target-heart"
                />
              </g>
            </svg>

            {stage === "idle" && (
              <p className="archery-hint">
                Pull the arrow back and let it fly
              </p>
            )}
            {stage === "flying" && (
              <p className="archery-hint">A little surprise is on its way…</p>
            )}
            {stage === "impact" && <p className="archery-hint">♡</p>}
          </section>

          <footer className="letter-footer">
            ♡ &nbsp; A LITTLE SOMETHING TO KEEP &nbsp; ♡
          </footer>
        </>
      )}

      {/* ---------- Rose modal ---------- */}
      <AnimatePresence>
        {roseOpen && (
          <motion.div
            className="rose-reveal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setRoseOpen(false)}
          >
            <motion.button
              className="rose-close"
              type="button"
              onClick={() => setRoseOpen(false)}
              aria-label="Close rose"
            >
              ✕
            </motion.button>

            <motion.div
              className="rose-3d-stage"
              initial={{ scale: 0.45, y: 70, rotate: -8 }}
              animate={{ scale: 1, y: 0, rotate: 0 }}
              exit={{ scale: 0.45, y: 70, rotate: 8 }}
              transition={{ type: "spring", stiffness: 100, damping: 16 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="large-rose-canvas">
                <RoseCanvas large />
              </div>
              <h2>For you ♡</h2>
              <p>A little something, just for you.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------- THE HEART TAKEOVER (same page, no route change) ---------- */}
      {(stage === "expanding" || stage === "scene") && giantHeartAnim && (
        <div className="finale-layer">
          {/* The same heart grows from its spot on the letter until it fills the screen */}
          <motion.div
            className="giant-heart"
            style={{
              ...(giantHeartStyle ?? {}),
              pointerEvents: "none",
            }}
            initial={{ x: 0, y: 0, scale: 1 }}
            animate={giantHeartAnim}
            transition={{ duration: 1.3, ease: [0.18, 0.75, 0.25, 1] }}
          >
            <HeartShape className="giant-heart-svg" />
          </motion.div>

          {/* The crack: appears on the heart, travels to screen centre, fades after the hug */}
          {crackAnim && (
            <motion.div
              className="crack-overlay"
              style={{
                ...(crackStyle ?? {}),
                opacity: crackOpacity,
                pointerEvents: "none",
              }}
              initial={{ x: 0, y: 0, scale: 1 }}
              animate={{
                x: crackAnim.x,
                y: crackAnim.y,
                scale: crackAnim.scale,
              }}
              transition={{
                x: { duration: 1.0, ease: "easeInOut" },
                y: { duration: 1.0, ease: "easeInOut" },
                scale: { duration: 1.0, ease: "easeInOut" },
              }}
            >
              <Crack className="crack-overlay-svg" stroke="#4a0a1c" />
            </motion.div>
          )}

          {/* Teddy scene */}
          {stage === "scene" && (
            <div
              className="fin-content"
              style={{
                position: "relative",
                zIndex: 100,
                pointerEvents: "none",
              }}
            >
              <motion.header
                className="fin-heading"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.05 }}
              >
                <span>✦ &nbsp; A LITTLE SURPRISE FOR YOU &nbsp; ✦</span>
                <h1>
                  Sending you a <em>big hug.</em>
                </h1>
                <p>Because sometimes, a hug says everything.</p>
              </motion.header>

              <div className="fin-stage">
                <div className="fin-label left">ME</div>
                <div className="fin-label right">YOU</div>
                <div
                  className="fin-canvas"
                  style={{ pointerEvents: "auto", touchAction: "none" }}
                >
                  <TeddyCanvas
                    interactive={hugDone}
                    onSeparation={handleSeparation}
                  />
                </div>
              </div>

              <motion.div
                className="fin-wishes"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <div className="wish-sparkle">✦ ✧ ✦</div>
                <h2>Lots of wishes, {birthdayName}!</h2>
                <h3>Happy Birthday!</h3>
                <p>
                  May your days be filled with laughter, your heart with
                  happiness, and your life with beautiful little surprises.
                </p>
                <div className="wish-bottom">
                  A VIRTUAL HUG, WITH LOTS OF LOVE ♡
                </div>
              </motion.div>

              <AnimatePresence>
                {hugDone && (
                  <motion.button
                    type="button"
                    className="wish-next-button"
                    style={{
                      position: "relative",
                      zIndex: 9999,
                      pointerEvents: "auto",
                      cursor: "pointer",
                    }}
                    initial={{ opacity: 0, y: 25, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    onClick={onContinue}
                  >
                    Make a Wish
                    <span>✦</span>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      )}
    </main>
  );
}