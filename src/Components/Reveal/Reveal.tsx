import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { animate, motion, useMotionValue } from "framer-motion";
import { ArrowRight } from "lucide-react";

type BirthdayPerson = {
  name: string;
  message: string;
  sign: string;
};

const birthdayMessages: Record<string, BirthdayPerson> = {
  "urvish khanchi": {
    name: "Urvish",
    message:
      "You are best bro, you were , you are and you'll always be my best friend, no matter how less we talk, no matter how far we are, you'll always be my favourite person, always on number 1, love you bhai, Be happy",
    sign: "A great person ♡",
  },

  "raghav gupta": {
    name: "Raghav",
    message:
      "Happy bday bruh, tu bhut pyaara hai yrr, really grateful for always talking to me, and listening to my nonsese, I know you don't show much, but likwise miss me a lot, I hope somehow, we meet soon and be together once more, love you",
    sign: " My Cutest friend ♡",
  },

  "prananjay aggarwal": {
    name: "Prananjay",
    message:
      "Kaisa hai bhai, We don't talk much, but i really miss you a lot, the fun, the worry , the friendship, I hope us to be together once more, and i really hope i get a friend like you in all my lives, happy bday, always stay happy",
    sign: "My most pookie friend ♡",
  },

  "vinay dhiman": {
    name: "Vinay Dhiman",
    message:
      "Love you bro, tu awesome hai yrr, the way you talk to me i never felt alone, or being without you, really thnku for many times just listening to me even at 3 am,, and you know what you are the only one jiske saath itni harami baaten krrta hu, even about nudes and, well well, I hope you always shine and do great in life, happy Bday ",
    sign: "Someone really smart ♡",
  },

  "shivam bhatia": {
    name: "Shivam Bhatia",
    message:
      "kya haal chaal meri jaan, Happy Bday , may you get all the happiness you deserve and I really hope you always stay healthy and joyful, I hopw we Really meet soon",
    sign: " My awesome Friend♡",
  },

  "cherag gupta": {
    name: "Cherag",
    message:
      "How are you bro, I hope everything's fine, You know, whenever i say, mere dost bohot achhe hain, kitna pareshan krlu, bolte hain maarenge prr kabhi nhi maara, itna pyaar krte hain, i alwys remember you, Miss you bhai, Happy Bday",
    sign: "Someone worth spending emotion with ♡",
  },

  ansh: {
    name: "Ansh",
    message:
      "Crazy broo , you are really a crazy person, whom i cwith proper right can say, yeah he is my friend, really awesome, never ever change, happy Bday",
    sign: "Real Life Shinchan♡",
  },

  "vinay singh": {
    name: "Vinay Singh",
    message:
      "Happy Bday bro, really thanks for always supporting me, I was really alone, you were the one who supported, i was so scared but really got courage with your help, love you",
    sign: "A proper Hottie ♡",
  },

  "sawan gund": {
    name: "Sawan",
    message:
      "Happy Bday bro, really thanks for always supporting me, I was really alone, you were the one who supported, i was so scared but really got courage with your help, love you",
    sign: " My coolest Friend♡",
  },

  arun: {
    name: "Arun",
    message:
      "You are really a nice person yrr, many fights, still a good friend, a supporting friend, tere maze lene me bhut maza aata hai,, feminist kahin ka, mujhe misoginistic bulana band krr ,  happy bdya",
    sign: " My only Poet Friend ♡",
  },

  shruti: {
    name: "Shruti",
    message:
      "Happy Bday yrr, wanna really say to you, you are one of the few people I loop upto and get inspired, I really like talking to you and being with you,You are really pretty, so never stop smiling and keep shining ",
    sign: "Someone Worth Talking to ♡",
  },

  dhriti: {
    name: "Dhriti",
    message:
      "You are really a great person yrr, Really someone special, Happy bday, I hope you always be happy, Thanks for trusting me, May God bless you with all the happiness in the world",
    sign: " The one liner Girl ♡",
  },
};

const defaultPerson: BirthdayPerson = {
  name: "Someone Special",
  message:
    "Some people deserve a little extra magic. May your life be full of beautiful moments, unexpected happiness and memories that stay forever.",
  sign: "A little wish, just for you ♡",
};

function getPersonFromURL(): BirthdayPerson {
  const params = new URLSearchParams(window.location.search);

  let name = params.get("name") || "";

  if (!name) {
    const path = window.location.pathname
      .replace(/^\/|\/$/g, "")
      .replace(/-/g, " ");

    name = path;
  }

  const key = name.trim().toLowerCase();

  return birthdayMessages[key] || {
    ...defaultPerson,
    name: name
      ? name.replace(/\b\w/g, (letter) => letter.toUpperCase())
      : defaultPerson.name,
  };
}

/* ---------- teddy geometry ---------- */
const TEDDY_W = 90;
const TEDDY_H = 100;
const CORNER_PADDING = 16; // small intentional overflow past the card edge

type CornerName = "top-left" | "top-right" | "bottom-left" | "bottom-right";

function cornerTarget(corner: CornerName, w: number, h: number) {
  switch (corner) {
    case "top-left":
      return { x: -CORNER_PADDING, y: -CORNER_PADDING };
    case "top-right":
      return { x: w - TEDDY_W + CORNER_PADDING, y: -CORNER_PADDING };
    case "bottom-left":
      return { x: -CORNER_PADDING, y: h - TEDDY_H + CORNER_PADDING };
    case "bottom-right":
      return {
        x: w - TEDDY_W + CORNER_PADDING,
        y: h - TEDDY_H + CORNER_PADDING,
      };
  }
}

function nearestCorner(
  cx: number,
  cy: number,
  w: number,
  h: number
): CornerName {
  const corners: { name: CornerName; cx: number; cy: number }[] = [
    { name: "top-left", cx: 0, cy: 0 },
    { name: "top-right", cx: w, cy: 0 },
    { name: "bottom-left", cx: 0, cy: h },
    { name: "bottom-right", cx: w, cy: h },
  ];
  let best = corners[0];
  let bestDist = Infinity;
  for (const c of corners) {
    const d = Math.hypot(cx - c.cx, cy - c.cy);
    if (d < bestDist) {
      bestDist = d;
      best = c;
    }
  }
  return best.name;
}

/* ---------- floating hearts (viewport %) ---------- */
type FloatingHeart = {
  id: number;
  xPct: number;
  yPct: number;
};

const INITIAL_HEART_SLOTS: { xPct: number; yPct: number }[] = [
  { xPct: 12, yPct: 35 },
  { xPct: 88, yPct: 35 },
  { xPct: 18, yPct: 70 },
  { xPct: 82, yPct: 70 },
];

/* ---------- constellation (viewport %) ---------- */
type Star = { id: number; xPct: number; yPct: number };

const CONSTELLATION: Star[] = [
  { id: 0, xPct: 50, yPct: 92 },
  { id: 1, xPct: 10, yPct: 65 },
  { id: 2, xPct: 20, yPct: 22 },
  { id: 3, xPct: 50, yPct: 35 },
  { id: 4, xPct: 80, yPct: 22 },
  { id: 5, xPct: 90, yPct: 65 },
];

/* ---------- teddy reactions ---------- */
type TeddyReaction = "bounce" | "offer" | "collect" | "landing";

const TAP_TEXTS = ["hehe!", "that tickles!", "hiii!", "♡", "eep!"];
const OFFER_TEXTS = ["for you ♡", "♡", "a heart for you"];
const COLLECT_TEXTS = ["got one!", "♡", "yay!"];

const reactionVariants: Record<TeddyReaction, { scale: number[]; y: number[] }> =
  {
    bounce: { scale: [1, 1.18, 0.94, 1.06, 1], y: [0, -6, 0, -2, 0] },
    offer: { scale: [1, 0.9, 1.06, 1], y: [0, -2, -6, 0] },
    collect: { scale: [1, 1.22, 1], y: [0, -8, 0] },
    landing: { scale: [1, 1.12, 0.96, 1.02, 1], y: [0, 3, -2, 0] },
  };

export default function Reveal() {
  const person = useMemo(() => getPersonFromURL(), []);

  const [letterOpen, setLetterOpen] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  /* ---------- viewport (used by constellation / floating hearts) ---------- */
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== "undefined" ? window.innerWidth : 1200,
    h: typeof window !== "undefined" ? window.innerHeight : 800,
  }));

  /* ---------- letter card / scene refs ---------- */
  const letterSceneRef = useRef<HTMLDivElement | null>(null);
  const letterCardRef = useRef<HTMLDivElement | null>(null);
  const constraintWrapperRef = useRef<HTMLDivElement | null>(null);
  const teddyRef = useRef<HTMLDivElement | null>(null);
  const heartElRef = useRef<HTMLSpanElement | null>(null);

  /* ---------- teddy position (scene-local coordinates) ---------- */
  const teddyX = useMotionValue(0);
  const teddyY = useMotionValue(0);
  const xAnimRef = useRef<ReturnType<typeof animate> | null>(null);
  const yAnimRef = useRef<ReturnType<typeof animate> | null>(null);
  const currentCornerRef = useRef<CornerName>("bottom-right");

  /* ---------- teddy visibility / interaction gating ---------- */
  const [teddyVisible, setTeddyVisible] = useState(false);
  const isDraggingRef = useRef(false);
  const lastDragEndRef = useRef(0);

  /* ---------- scene size (via ResizeObserver) ---------- */
  const [sceneSize, setSceneSize] = useState({ w: 0, h: 0 });

  /* ---------- reactions ---------- */
  const [teddyReaction, setTeddyReaction] = useState<TeddyReaction | null>(
    null
  );
  const [reactionText, setReactionText] = useState("");
  const reactionTimeoutRef = useRef<number | null>(null);

  /* ---------- floating hearts ---------- */
  const [floatingHearts, setFloatingHearts] = useState<FloatingHeart[]>([]);
  const floatingHeartsRef = useRef<FloatingHeart[]>([]);
  const heartIdRef = useRef(0);

  /* ---------- collect bursts ---------- */
  const [collectBursts, setCollectBursts] = useState<
    { id: number; xPct: number; yPct: number }[]
  >([]);

  /* ---------- constellation ---------- */
  const [constellationClicked, setConstellationClicked] = useState<number[]>(
    []
  );
  const [showWish, setShowWish] = useState(false);

  /* ---------- reduced motion ---------- */
  const prefersReducedMotion = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  /* =========================================================
     EXISTING letter timeline (unchanged)
     ========================================================= */
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLetterOpen(true);
    }, 700);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!letterOpen) return;

    const timer = window.setTimeout(() => {
      setShowMessage(true);
    }, 1100);

    return () => window.clearTimeout(timer);
  }, [letterOpen]);

  /* =========================================================
     VIEWPORT for constellation + hearts
     ========================================================= */
  useEffect(() => {
    const handleResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* =========================================================
     SCENE SIZE (letter card reference for teddy positioning)
     ========================================================= */
  useEffect(() => {
    const scene = letterSceneRef.current;
    if (!scene) return;

    const updateSize = () => {
      const rect = scene.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setSceneSize({ w: rect.width, h: rect.height });
      }
    };

    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(scene);

    return () => observer.disconnect();
  }, []);

  /* =========================================================
     TEDDY: reposition to current corner whenever scene size changes
     (mount, window resize, orientation change)
     ========================================================= */
  useEffect(() => {
    if (sceneSize.w === 0 || sceneSize.h === 0) return;
    if (isDraggingRef.current) return;

    const corner = currentCornerRef.current;
    const target = cornerTarget(corner, sceneSize.w, sceneSize.h);

    xAnimRef.current?.stop();
    yAnimRef.current?.stop();
    xAnimRef.current = animate(teddyX, target.x, {
      type: "spring",
      stiffness: 200,
      damping: 25,
    });
    yAnimRef.current = animate(teddyY, target.y, {
      type: "spring",
      stiffness: 200,
      damping: 25,
    });
  }, [sceneSize.w, sceneSize.h, teddyX, teddyY]);

  /* =========================================================
     TEDDY visibility gate (matches fade-in delay)
     ========================================================= */
  useEffect(() => {
    const t = window.setTimeout(() => setTeddyVisible(true), 1200);
    return () => window.clearTimeout(t);
  }, []);

  /* =========================================================
     SPAWN FLOATING HEARTS
     ========================================================= */
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const hearts: FloatingHeart[] = INITIAL_HEART_SLOTS.map((slot) => ({
        id: heartIdRef.current++,
        xPct: slot.xPct,
        yPct: slot.yPct,
      }));
      floatingHeartsRef.current = hearts;
      setFloatingHearts(hearts);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, []);

  /* =========================================================
     REACTION TRIGGER
     ========================================================= */
  const triggerReaction = useCallback(
    (type: TeddyReaction, text?: string) => {
      if (prefersReducedMotion) return;
      if (reactionTimeoutRef.current !== null) {
        window.clearTimeout(reactionTimeoutRef.current);
      }
      setTeddyReaction(type);
      setReactionText(text ?? "");
      const duration = type === "landing" ? 700 : 1300;
      reactionTimeoutRef.current = window.setTimeout(() => {
        setTeddyReaction(null);
        setReactionText("");
        reactionTimeoutRef.current = null;
      }, duration);
    },
    [prefersReducedMotion]
  );

  /* =========================================================
     HEART COLLECTION (teddy scene coords → viewport coords)
     ========================================================= */
  useEffect(() => {
    const check = () => {
      const list = floatingHeartsRef.current;
      if (list.length === 0) return;
      const scene = letterSceneRef.current;
      if (!scene) return;

      const sceneRect = scene.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const teddyCX = sceneRect.left + teddyX.get() + TEDDY_W / 2;
      const teddyCY = sceneRect.top + teddyY.get() + TEDDY_H / 2;

      const remaining: FloatingHeart[] = [];
      const collected: FloatingHeart[] = [];

      for (const h of list) {
        const hx = (h.xPct / 100) * vw;
        const hy = (h.yPct / 100) * vh;
        const dist = Math.hypot(hx - teddyCX, hy - teddyCY);
        if (dist < 90) {
          collected.push(h);
        } else {
          remaining.push(h);
        }
      }

      if (collected.length === 0) return;

      floatingHeartsRef.current = remaining;
      setFloatingHearts(remaining);

      setCollectBursts((prev) => [
        ...prev,
        ...collected.map((h) => ({
          id: heartIdRef.current++,
          xPct: h.xPct,
          yPct: h.yPct,
        })),
      ]);

      if (!prefersReducedMotion) {
        const text =
          COLLECT_TEXTS[Math.floor(Math.random() * COLLECT_TEXTS.length)];
        triggerReaction("collect", text);
      }
    };

    const unsubX = teddyX.on("change", check);
    const unsubY = teddyY.on("change", check);
    return () => {
      unsubX();
      unsubY();
    };
  }, [prefersReducedMotion, teddyX, teddyY, triggerReaction]);

  /* =========================================================
     LETTER HEART PROXIMITY GLOW (teddy scene → viewport)
     ========================================================= */
  useEffect(() => {
    const check = () => {
      const card = letterCardRef.current;
      const heart = heartElRef.current;
      const scene = letterSceneRef.current;
      if (!card || !heart || !scene) return;

      const rect = card.getBoundingClientRect();
      const lcx = rect.left + rect.width / 2;
      const lcy = rect.top + rect.height / 2;

      const sceneRect = scene.getBoundingClientRect();
      const teddyCX = sceneRect.left + teddyX.get() + TEDDY_W / 2;
      const teddyCY = sceneRect.top + teddyY.get() + TEDDY_H / 2;

      const dist = Math.hypot(teddyCX - lcx, teddyCY - lcy);
      const maxDist = 420;
      const intensity = Math.max(0, 1 - dist / maxDist);
      heart.style.setProperty("--heart-intensity", String(intensity));
    };

    const unsubX = teddyX.on("change", check);
    const unsubY = teddyY.on("change", check);
    const t = window.setTimeout(check, 50);
    return () => {
      unsubX();
      unsubY();
      window.clearTimeout(t);
    };
  }, [teddyX, teddyY, viewport.w, viewport.h]);

  /* =========================================================
     TEDDY DRAG / TAP
     ========================================================= */
  const handleTeddyDragStart = useCallback(() => {
    isDraggingRef.current = true;
    xAnimRef.current?.stop();
    yAnimRef.current?.stop();
    xAnimRef.current = null;
    yAnimRef.current = null;
    setTeddyReaction(null);
    setReactionText("");
    if (reactionTimeoutRef.current !== null) {
      window.clearTimeout(reactionTimeoutRef.current);
      reactionTimeoutRef.current = null;
    }
  }, []);

  const handleTeddyDragEnd = useCallback(() => {
    isDraggingRef.current = false;
    lastDragEndRef.current = performance.now();

    const card = letterCardRef.current;
    if (!card) return;
    const cardRect = card.getBoundingClientRect();
    const cardW = cardRect.width;
    const cardH = cardRect.height;
    if (cardW === 0 || cardH === 0) return;

    const cx = teddyX.get() + TEDDY_W / 2;
    const cy = teddyY.get() + TEDDY_H / 2;

    const corner = nearestCorner(cx, cy, cardW, cardH);
    const target = cornerTarget(corner, cardW, cardH);

    currentCornerRef.current = corner;

    if (prefersReducedMotion) {
      teddyX.set(target.x);
      teddyY.set(target.y);
      return;
    }

    xAnimRef.current?.stop();
    yAnimRef.current?.stop();
    xAnimRef.current = animate(teddyX, target.x, {
      type: "spring",
      stiffness: 130,
      damping: 18,
    });
    yAnimRef.current = animate(teddyY, target.y, {
      type: "spring",
      stiffness: 130,
      damping: 18,
      onComplete: () => triggerReaction("landing"),
    });
  }, [prefersReducedMotion, teddyX, teddyY, triggerReaction]);

  const handleTeddyTap = useCallback(() => {
    if (isDraggingRef.current) return;
    if (performance.now() - lastDragEndRef.current < 150) return;

    const roll = Math.random();
    if (roll < 0.35) {
      const text = OFFER_TEXTS[Math.floor(Math.random() * OFFER_TEXTS.length)];
      triggerReaction("offer", text);
    } else {
      const text = TAP_TEXTS[Math.floor(Math.random() * TAP_TEXTS.length)];
      triggerReaction("bounce", text);
    }
  }, [triggerReaction]);

  /* =========================================================
     CONSTELLATION
     ========================================================= */
  const handleStarClick = useCallback(
    (index: number) => {
      if (showWish) return;
      if (constellationClicked.includes(index)) return;
      if (index !== constellationClicked.length) return;

      const next = [...constellationClicked, index];
      setConstellationClicked(next);

      if (next.length === CONSTELLATION.length) {
        window.setTimeout(() => setShowWish(true), 500);
      }
    },
    [constellationClicked, showWish]
  );

  /* =========================================================
     CLEANUP
     ========================================================= */
  useEffect(() => {
    return () => {
      if (reactionTimeoutRef.current !== null) {
        window.clearTimeout(reactionTimeoutRef.current);
      }
      xAnimRef.current?.stop();
      yAnimRef.current?.stop();
    };
  }, []);

  /* =========================================================
     DERIVED
     ========================================================= */
  const constellationLines = useMemo(() => {
    if (constellationClicked.length < 2) return [];
    const lines: { x1: number; y1: number; x2: number; y2: number }[] = [];
    for (let i = 1; i < constellationClicked.length; i++) {
      const a = CONSTELLATION[constellationClicked[i - 1]];
      const b = CONSTELLATION[constellationClicked[i]];
      lines.push({
        x1: (a.xPct / 100) * viewport.w,
        y1: (a.yPct / 100) * viewport.h,
        x2: (b.xPct / 100) * viewport.w,
        y2: (b.yPct / 100) * viewport.h,
      });
    }
    if (constellationClicked.length === CONSTELLATION.length) {
      const first = CONSTELLATION[constellationClicked[0]];
      const last =
        CONSTELLATION[constellationClicked[constellationClicked.length - 1]];
      lines.push({
        x1: (last.xPct / 100) * viewport.w,
        y1: (last.yPct / 100) * viewport.h,
        x2: (first.xPct / 100) * viewport.w,
        y2: (first.yPct / 100) * viewport.h,
      });
    }
    return lines;
  }, [constellationClicked, viewport.w, viewport.h]);

  const reactionAnimate = teddyReaction
    ? reactionVariants[teddyReaction]
    : { scale: 1, y: 0 };

  return (
    <main className="reveal-page">
      {/* Background decorations */}
      <div className="reveal-glow glow-one" />
      <div className="reveal-glow glow-two" />

      <div className="floating-decoration decoration-one">♡</div>
      <div className="floating-decoration decoration-two">✧</div>
      <div className="floating-decoration decoration-three">💗</div>
      <div className="floating-decoration decoration-four">✦</div>
      <div className="floating-decoration decoration-five">♡</div>

      {/* ---------- Constellation ---------- */}
      <div className="constellation-layer" aria-hidden={showWish}>
        <svg
          className="constellation-lines"
          width={viewport.w}
          height={viewport.h}
          viewBox={`0 0 ${viewport.w} ${viewport.h}`}
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffd6e7" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#ff9bbd" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          {constellationLines.map((l, i) => (
            <motion.line
              key={i}
              x1={l.x1}
              y1={l.y1}
              x2={l.x2}
              y2={l.y2}
              stroke="url(#lineGrad)"
              strokeWidth="1.6"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              style={{
                filter: "drop-shadow(0 0 6px rgba(255, 192, 211, 0.8))",
              }}
            />
          ))}
        </svg>

        {CONSTELLATION.map((star, i) => {
          const clicked = constellationClicked.includes(i);
          const isNext = constellationClicked.length === i;

          return (
            <motion.button
              key={star.id}
              type="button"
              className={`constellation-star ${clicked ? "is-clicked" : ""} ${
                isNext ? "is-next" : ""
              }`}
              style={{
                left: `${star.xPct}%`,
                top: `${star.yPct}%`,
              }}
              onClick={() => handleStarClick(i)}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{
                opacity: 1,
                scale: clicked ? 1.3 : isNext ? 1.1 : 1,
              }}
              transition={{ delay: 0.4 + i * 0.08, duration: 0.4 }}
              aria-label={`Star ${i + 1}`}
            >
              ✦
            </motion.button>
          );
        })}
      </div>

      {/* Top heading */}
      <header className="reveal-header">
        <span className="tiny-star">✧</span>
        A LITTLE SOMETHING FOR YOU
        <span className="tiny-star">✧</span>
      </header>

      {/* Main content */}
      <section className="letter-scene" ref={letterSceneRef}>
        <div
          ref={letterCardRef}
          className={`letter-card ${letterOpen ? "letter-open" : ""}`}
        >
          <div className="letter-top">
            <span>with love,</span>
            <span className="letter-heart" ref={heartElRef}>
              ♥
            </span>
          </div>

          <div className="letter-content">
            <p className="dear-line">Dear {person.name},</p>

            <h1 className="main-heading">
              A little
              <br />
              <span>birthday</span> magic.
            </h1>

            <div className="handwritten-message">
              {showMessage ? (
                <p className="message-text">{person.message}</p>
              ) : (
                <p className="message-placeholder">
                  Something lovely is being written...
                </p>
              )}
            </div>

            <div className="letter-signature">
              {showMessage && (
                <>
                  <p>{person.sign}</p>
                  <span className="signature-heart">♡</span>
                </>
              )}
            </div>
          </div>

          <div className="letter-bottom">
            <span>MADE WITH A LITTLE MAGIC</span>
            <span>✧ ✧ ✧</span>
          </div>
        </div>

        {/* Invisible wrapper slightly larger than the letter card — used
            as the framer-motion drag constraint boundary for the teddy. */}
        <div
          ref={constraintWrapperRef}
          className="teddy-constraint-wrapper"
          aria-hidden="true"
        />

        {/* ================= Teddy (inside scene, absolute) ================= */}
        <motion.div
          ref={teddyRef}
          className="teddy-layer"
          drag
          dragConstraints={constraintWrapperRef}
          dragMomentum={false}
          dragElastic={0.1}
          style={{
            x: teddyX,
            y: teddyY,
            pointerEvents: teddyVisible ? "auto" : "none",
          }}
          onDragStart={handleTeddyDragStart}
          onDragEnd={handleTeddyDragEnd}
          onTap={handleTeddyTap}
          whileDrag={{ scale: 1.08, cursor: "grabbing" }}
        >
          <motion.div
            className="teddy-emoji-wrap"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: 1.2,
              type: "spring",
              stiffness: 150,
              damping: 16,
            }}
          >
            <motion.div
              className="teddy-emoji-inner"
              animate={reactionAnimate}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <span className="teddy-emoji">🧸</span>
              <span className="teddy-mini-heart">💗</span>
            </motion.div>
          </motion.div>

          {teddyReaction === "offer" && (
            <div className="teddy-offer-anchor">
              <motion.div
                className="teddy-offer-heart"
                initial={{ opacity: 0, y: 0, scale: 0.5 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  y: -80,
                  scale: [0.5, 1, 1, 0.8],
                }}
                transition={{ duration: 1.4 }}
              >
                💗
              </motion.div>
            </div>
          )}

          {reactionText && (
            <motion.div
              key={reactionText + (teddyReaction || "")}
              className="teddy-reaction-text"
              initial={{ opacity: 0, y: 0, scale: 0.7 }}
              animate={{ opacity: [0, 1, 1, 0], y: -26, scale: 1 }}
              transition={{ duration: 1.3, times: [0, 0.15, 0.7, 1] }}
            >
              {reactionText}
            </motion.div>
          )}
        </motion.div>
      </section>

      <footer className="reveal-footer">
        <p>Because today deserves to be a little more magical.</p>
        <span>♡</span>
      </footer>

      <motion.button
        className="reveal-continue"
        initial={{ opacity: 0, y: 20 }}
        animate={{
          opacity: showMessage ? 1 : 0,
          y: showMessage ? 0 : 20,
        }}
        transition={{ duration: 0.7, delay: 0.3 }}
        onClick={() => {
          window.dispatchEvent(new Event("birthday:celebrate"));
        }}
        disabled={!showMessage}
      >
        Let's Celebrate
        <ArrowRight size={17} />
      </motion.button>

      {/* ================= Floating hearts (collectible) ================= */}
      {floatingHearts.map((h) => (
        <div
          key={h.id}
          className="floating-collect-heart"
          style={{
            left: `${h.xPct}%`,
            top: `${h.yPct}%`,
          }}
        >
          💗
        </div>
      ))}

      {/* ================= Collect bursts ================= */}
      {collectBursts.map((b) => (
        <motion.div
          key={b.id}
          className="collect-burst"
          style={{
            left: `${b.xPct}%`,
            top: `${b.yPct}%`,
          }}
          initial={{ scale: 0.4, opacity: 1, y: 0 }}
          animate={{ scale: 1.8, opacity: 0, y: -40 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          onAnimationComplete={() =>
            setCollectBursts((prev) => prev.filter((x) => x.id !== b.id))
          }
        >
          ♡
        </motion.div>
      ))}

      {/* ================= Wish reveal ================= */}
      {showWish && (
        <motion.div
          className="constellation-wish-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowWish(false)}
        >
          <motion.div
            className="constellation-wish-card"
            initial={{ scale: 0.6, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 150, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="wish-sparkles">✦ ✧ ✦</div>
            <p className="wish-text">
              Make a wish, <em>{person.name}</em>
            </p>
            <div className="wish-heart">♡</div>
            <p className="wish-sub">the stars are listening</p>
          </motion.div>
        </motion.div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@400;500;600&display=swap');

        * {
          box-sizing: border-box;
        }

        .reveal-page {
          position: relative;
          min-height: 100svh;
          width: 100%;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 35px 20px;
          background:
            radial-gradient(ellipse at 50% 40%, #61364f 0%, transparent 50%),
            linear-gradient(145deg, #21172f, #351d38 55%, #17172f);
          color: #fff0f3;
        }

        .reveal-glow {
          position: absolute;
          width: 350px;
          height: 350px;
          border-radius: 50%;
          filter: blur(100px);
          pointer-events: none;
          opacity: 0.25;
        }

        .glow-one {
          background: #ff719a;
          top: 10%;
          left: -150px;
        }

        .glow-two {
          background: #b88bff;
          bottom: 0;
          right: -150px;
        }

        .reveal-header {
          z-index: 2;
          font-family: 'DM Sans', sans-serif;
          font-size: 10px;
          letter-spacing: 4px;
          color: #ffc0d3;
          text-align: center;
          display: flex;
          gap: 15px;
          align-items: center;
          margin-bottom: 38px;
        }

        .tiny-star {
          color: #ffe477;
          font-size: 17px;
        }

        .letter-scene {
          position: relative;
          width: min(100%, 560px);
          perspective: 1200px;
          z-index: 2;
        }

        .letter-card {
          position: relative;
          width: 100%;
          min-height: 490px;
          padding: 28px 35px;
          border: 1px solid rgba(255,255,255,0.55);
          border-radius: 5px;
          color: #614453;
          background:
            radial-gradient(ellipse at top left, rgba(255,255,255,0.7), transparent 55%),
            linear-gradient(135deg, #fff9f1, #fce9eb 55%, #f9e4df);
          box-shadow:
            0 30px 80px rgba(0,0,0,0.35),
            inset 0 0 35px rgba(255,255,255,0.55);
          transform: rotateX(7deg) translateY(35px);
          opacity: 0;
          transition:
            transform 1s cubic-bezier(.2,.8,.2,1),
            opacity 1s ease;
        }

        .letter-card.letter-open {
          transform: rotateX(0deg) translateY(0);
          opacity: 1;
        }

        .letter-top,
        .letter-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: 'Caveat', cursive;
        }

        .letter-top {
          font-size: 22px;
          color: #b36b83;
          border-bottom: 1px solid rgba(179,107,131,0.2);
          padding-bottom: 15px;
        }

        .letter-heart {
          --heart-intensity: 0;
          display: inline-block;
          color: #ef668c;
          font-size: 22px;
          transform-origin: center;
          animation: letterHeartBeat 2.2s ease-in-out infinite;
          transition: filter .45s ease, text-shadow .45s ease;
          filter: drop-shadow(
            0 0 calc(3px + var(--heart-intensity) * 18px)
            rgba(239, 102, 140, calc(0.3 + var(--heart-intensity) * 0.65))
          );
          text-shadow:
            0 0 calc(var(--heart-intensity) * 14px)
            rgba(239, 102, 140, calc(var(--heart-intensity) * 0.85));
        }

        @keyframes letterHeartBeat {
          0%, 100% { transform: scale(1); }
          20% { transform: scale(1.12); }
          40% { transform: scale(1); }
          60% { transform: scale(1.06); }
          80% { transform: scale(1); }
        }

        .letter-content {
          padding: 34px 0 20px;
        }

        .dear-line {
          font-family: 'Caveat', cursive;
          font-size: 27px;
          color: #9e6178;
          margin: 0 0 14px;
        }

        .main-heading {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 500;
          font-size: clamp(48px, 9vw, 73px);
          line-height: 0.92;
          color: #543348;
          margin: 0 0 25px;
          letter-spacing: -2px;
        }

        .main-heading span {
          color: #e66f96;
          font-style: italic;
        }

        .handwritten-message {
          min-height: 100px;
          padding-right: 5px;
        }

        .message-text,
        .message-placeholder {
          font-family: 'Caveat', cursive;
          font-size: clamp(20px, 3.8vw, 25px);
          line-height: 1.4;
          color: #785166;
          margin: 0;
          animation: writeIn 1.1s ease both;
        }

        .message-placeholder {
          opacity: 0.55;
        }

        .letter-signature {
          min-height: 65px;
          text-align: right;
          font-family: 'Caveat', cursive;
          font-size: 23px;
          color: #bd6687;
          margin-top: 18px;
        }

        .letter-signature p {
          margin: 0;
        }

        .signature-heart {
          display: inline-block;
          font-size: 35px;
          transform: rotate(-15deg);
        }

        .letter-bottom {
          border-top: 1px solid rgba(179,107,131,0.2);
          padding-top: 14px;
          font-family: 'DM Sans', sans-serif;
          font-size: 8px;
          letter-spacing: 2px;
          color: #ad7890;
        }

        /* Original teddy classes (kept as-is for backwards compatibility) */
        .letter-teddy {
          position: absolute;
          right: -65px;
          bottom: -45px;
          font-size: 85px;
          transform: rotate(-12deg);
          animation: teddyFloat 3s ease-in-out infinite;
          filter: drop-shadow(0 12px 12px rgba(0,0,0,0.2));
        }

        .teddy-heart {
          position: absolute;
          font-size: 26px;
          right: 5px;
          bottom: 9px;
        }

        .floating-decoration {
          position: absolute;
          color: #ffabc5;
          opacity: 0.55;
          font-size: 30px;
          animation: floatAround 6s ease-in-out infinite;
          pointer-events: none;
        }

        .decoration-one {
          top: 20%;
          left: 13%;
        }

        .decoration-two {
          top: 35%;
          right: 12%;
          animation-delay: 1s;
        }

        .decoration-three {
          bottom: 20%;
          left: 13%;
          font-size: 23px;
          animation-delay: 2s;
        }

        .decoration-four {
          top: 12%;
          right: 20%;
          color: #ffe477;
          animation-delay: 0.5s;
        }

        .decoration-five {
          bottom: 12%;
          right: 20%;
          animation-delay: 1.5s;
        }

        .reveal-footer {
          z-index: 2;
          text-align: center;
          margin-top: 48px;
          font-family: 'Caveat', cursive;
          font-size: 22px;
          color: #e7b8cb;
        }

        .reveal-footer span {
          color: #ff719a;
          font-size: 25px;
        }

        @keyframes floatAround {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-18px) rotate(12deg); }
        }

        @keyframes teddyFloat {
          0%, 100% { transform: translateY(0) rotate(-12deg); }
          50% { transform: translateY(-12px) rotate(-5deg); }
        }

        @keyframes writeIn {
          from {
            opacity: 0;
            clip-path: inset(0 100% 0 0);
          }
          to {
            opacity: 1;
            clip-path: inset(0 0 0 0);
          }
        }

        @media (max-width: 600px) {
          .letter-card {
            min-height: 450px;
            padding: 24px 23px;
          }

          .letter-teddy {
            right: -15px;
            bottom: -65px;
            font-size: 65px;
          }

          .reveal-header {
            letter-spacing: 2px;
            font-size: 9px;
          }

          .floating-decoration {
            opacity: 0.3;
          }
        }

        .reveal-continue {
          position: relative;
          z-index: 5;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin: 25px auto 0;
          padding: 15px 27px;
          border: 1px solid #ffc0d3;
          border-radius: 40px;
          background: linear-gradient(110deg, #e77fa2, #b78bcf);
          color: white;
          font: 11px Arial, sans-serif;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          cursor: pointer;
          box-shadow: 0 8px 25px #e77fa244;
          transition: .3s ease;
        }

        .reveal-continue:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 35px #e77fa266;
        }

        /* =========================================================
           NEW: teddy constraint wrapper (drag boundary)
           Slightly larger than the letter scene so the teddy can
           intentionally overflow the letter card edges by ~16px.
           ========================================================= */
        .teddy-constraint-wrapper {
          position: absolute;
          top: -${CORNER_PADDING}px;
          left: -${CORNER_PADDING}px;
          right: -${CORNER_PADDING}px;
          bottom: -${CORNER_PADDING}px;
          pointer-events: none;
        }

        /* =========================================================
           NEW: teddy layer — now positioned relative to the letter scene
           ========================================================= */
        .teddy-layer {
          position: absolute;
          top: 0;
          left: 0;
          width: ${TEDDY_W}px;
          height: ${TEDDY_H}px;
          z-index: 15;
          cursor: grab;
          touch-action: none;
          user-select: none;
          -webkit-user-select: none;
          will-change: transform;
          display: grid;
          place-items: center;
          -webkit-tap-highlight-color: transparent;
        }

        .teddy-emoji-wrap {
          width: 100%;
          height: 100%;
          display: grid;
          place-items: center;
          position: relative;
        }

        .teddy-emoji-inner {
          position: relative;
          display: inline-block;
        }

        .teddy-emoji {
          display: inline-block;
          font-size: 85px;
          line-height: 1;
          animation: teddyFloat 3s ease-in-out infinite;
          filter: drop-shadow(0 12px 12px rgba(0,0,0,0.2));
          pointer-events: none;
        }

        .teddy-mini-heart {
          position: absolute;
          right: 4px;
          bottom: 6px;
          font-size: 26px;
          pointer-events: none;
        }

        .teddy-offer-anchor {
          position: absolute;
          top: 16px;
          left: 50%;
          transform: translateX(-50%);
          pointer-events: none;
          z-index: 2;
        }

        .teddy-offer-heart {
          font-size: 32px;
          filter: drop-shadow(0 0 12px rgba(255, 155, 189, 0.9));
        }

        .teddy-reaction-text {
          position: absolute;
          top: -28px;
          left: 50%;
          transform: translateX(-50%);
          white-space: nowrap;
          font-family: 'Caveat', cursive;
          font-size: 22px;
          color: #ffd6e7;
          text-shadow: 0 0 14px rgba(255, 192, 211, 0.9);
          pointer-events: none;
          z-index: 3;
        }

        /* =========================================================
           NEW: floating collectible hearts
           ========================================================= */
        .floating-collect-heart {
          position: fixed;
          font-size: 26px;
          pointer-events: none;
          z-index: 10;
          filter: drop-shadow(0 0 12px rgba(255, 113, 154, 0.65));
          animation: floatCollectHeart 5s ease-in-out infinite;
        }

        @keyframes floatCollectHeart {
          0%, 100% { transform: translate(0, 0) rotate(-5deg); }
          33% { transform: translate(8px, -22px) rotate(6deg); }
          66% { transform: translate(-6px, -28px) rotate(-4deg); }
        }

        .collect-burst {
          position: fixed;
          font-size: 36px;
          pointer-events: none;
          z-index: 20;
          color: #ff9bbd;
          text-shadow: 0 0 18px rgba(255, 155, 189, 0.9);
          transform-origin: center;
        }

        /* =========================================================
           NEW: constellation
           ========================================================= */
        .constellation-layer {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 12;
        }

        .constellation-lines {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        .constellation-star {
          position: absolute;
          transform: translate(-50%, -50%);
          background: transparent;
          border: 0;
          padding: 6px;
          cursor: pointer;
          pointer-events: auto;
          color: #ffe6f0;
          font-size: 16px;
          line-height: 1;
          text-shadow:
            0 0 10px rgba(255, 200, 220, 0.9),
            0 0 22px rgba(255, 192, 211, 0.5);
          filter: drop-shadow(0 0 6px rgba(255, 200, 220, 0.7));
          transition: filter .3s ease, color .3s ease;
        }

        .constellation-star:hover {
          color: #fff;
          filter: drop-shadow(0 0 12px rgba(255, 210, 230, 1));
        }

        .constellation-star.is-next {
          animation: starHint 1.4s ease-in-out infinite;
        }

        .constellation-star.is-clicked {
          color: #ffb3cd;
          filter:
            drop-shadow(0 0 14px rgba(255, 170, 200, 1))
            drop-shadow(0 0 26px rgba(255, 192, 211, 0.7));
          cursor: default;
        }

        @keyframes starHint {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.85; }
          50% { transform: translate(-50%, -50%) scale(1.25); opacity: 1; }
        }

        /* =========================================================
           NEW: wish reveal
           ========================================================= */
        .constellation-wish-overlay {
          position: fixed;
          inset: 0;
          z-index: 30;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(13, 9, 20, 0.55);
          backdrop-filter: blur(6px);
          cursor: pointer;
        }

        .constellation-wish-card {
          padding: 34px 48px 28px;
          text-align: center;
          color: #ffe6f0;
          background:
            radial-gradient(ellipse at top, rgba(120, 60, 100, 0.9), rgba(53, 29, 56, 0.95) 60%, rgba(33, 23, 47, 0.96));
          border: 1px solid rgba(255, 192, 211, 0.55);
          border-radius: 18px;
          box-shadow:
            0 20px 60px rgba(0, 0, 0, 0.5),
            0 0 60px rgba(255, 192, 211, 0.35);
          cursor: default;
          max-width: min(90vw, 480px);
        }

        .wish-sparkles {
          color: #ffe477;
          font-size: 18px;
          letter-spacing: 8px;
          margin-bottom: 8px;
        }

        .wish-text {
          margin: 0;
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(26px, 4vw, 36px);
          line-height: 1.15;
          color: #fff0f3;
        }

        .wish-text em {
          color: #ffb3cd;
          font-style: italic;
        }

        .wish-heart {
          margin: 14px 0 6px;
          color: #ff9bbd;
          font-size: 34px;
          line-height: 1;
          text-shadow: 0 0 18px rgba(255, 155, 189, 0.8);
        }

        .wish-sub {
          margin: 0;
          font-family: 'Caveat', cursive;
          font-size: 18px;
          color: #e0b4c6;
          letter-spacing: 1px;
        }

        /* =========================================================
           Reduced motion
           ========================================================= */
        @media (prefers-reduced-motion: reduce) {
          .teddy-emoji,
          .floating-collect-heart,
          .floating-decoration,
          .letter-heart,
          .constellation-star.is-next {
            animation: none !important;
          }
          .message-text,
          .message-placeholder {
            animation: none !important;
          }
        }
      `}</style>
    </main>
  );
}