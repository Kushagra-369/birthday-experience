
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Camera, Sparkles } from "lucide-react";

interface Memory {
  image: string;
  caption: string;
  date?: string;
}

interface MemoriesProps {
  memories?: Memory[];
  onContinue?: () => void;
}

const defaultMemories: Memory[] = [
  {
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1000",
    caption: "The moments that became our favourite stories.",
    date: "A beautiful memory",
  },
  {
    image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=1000",
    caption: "Laughing without needing a reason.",
    date: "Unforgettable times",
  },
  {
    image: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=1000",
    caption: "Some people make ordinary days extraordinary.",
    date: "Forever remembered",
  },
];

export default function Memories({
  memories = defaultMemories,
  onContinue,
}: MemoriesProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const currentMemory = memories[activeIndex];

  const nextMemory = () => {
    setActiveIndex((prev) => (prev + 1) % memories.length);
  };

  const previousMemory = () => {
    setActiveIndex((prev) =>
      (prev - 1 + memories.length) % memories.length
    );
  };

  if (!memories.length) return null;

  return (
    <section className="memories">

      <div className="memories-glow" />

      {/* Header */}
      <motion.div
        className="memories-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <div className="memories-eyebrow">
          <Sparkles size={14} />
          A COLLECTION OF LITTLE MOMENTS
        </div>

        <h1>
          Remember <span>When?</span>
        </h1>

        <p>
          Some moments pass, but the memories stay forever.
          Here's a little journey through them.
        </p>
      </motion.div>

      {/* Memory Display */}
      <div className="memory-stage">

        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            className="memory-card"
            initial={{ opacity: 0, scale: 0.9, rotate: -4, y: 30 }}
            animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, rotate: 4, y: -20 }}
            transition={{ duration: 0.6 }}
          >
            <div className="memory-photo">
              <img
                src={currentMemory.image}
                alt={`Memory ${activeIndex + 1}`}
              />
              <div className="memory-photo-overlay" />
              <span className="memory-photo-icon">
                <Camera size={17} />
              </span>
            </div>

            <div className="memory-caption">
              <span className="memory-date">
                {currentMemory.date}
              </span>

              <h2>{currentMemory.caption}</h2>

              <span className="memory-number">
                MEMORY {String(activeIndex + 1).padStart(2, "0")}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Decorative polaroids */}
        <motion.div
          className="memory-polaroid memory-polaroid-left"
          animate={{ y: [0, -12, 0], rotate: [-9, -7, -9] }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          <img src={memories[(activeIndex + 1) % memories.length].image} alt="Another memory" />
        </motion.div>

        <motion.div
          className="memory-polaroid memory-polaroid-right"
          animate={{ y: [0, 10, 0], rotate: [8, 10, 8] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          <img src={memories[(activeIndex + 2) % memories.length].image} alt="Another memory" />
        </motion.div>

      </div>

      {/* Navigation */}
      <div className="memory-controls">

        <button onClick={previousMemory} aria-label="Previous memory">
          <ArrowLeft size={18} />
        </button>

        <div className="memory-progress">
          {memories.map((_, index) => (
            <button
              key={index}
              className={index === activeIndex ? "active" : ""}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show memory ${index + 1}`}
            />
          ))}
        </div>

        <button onClick={nextMemory} aria-label="Next memory">
          <ArrowRight size={18} />
        </button>

      </div>

      <div className="memory-counter">
        {String(activeIndex + 1).padStart(2, "0")}
        <span> / </span>
        {String(memories.length).padStart(2, "0")}
      </div>

      <button className="memories-next" onClick={onContinue}>
        There's More to This Story
        <ArrowRight size={16} />
      </button>

      <div className="memories-footer">
        EVERY PICTURE HAS A STORY
      </div>

      <style>{`
        .memories {
          position: relative;
          min-height: 100svh;
          padding: 80px 20px 65px;
          background: #080812;
          color: #fff;
          display: flex;
          align-items: center;
          flex-direction: column;
          justify-content: center;
          overflow: hidden;
          isolation: isolate;
          font-family: Georgia, serif;
        }

        .memories-glow {
          position: absolute;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(113, 72, 165, 0.15),
            transparent 70%
          );
          z-index: -1;
        }

        .memories-header {
          text-align: center;
          max-width: 600px;
          margin-bottom: 30px;
        }

        .memories-eyebrow {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          color: #d9b66f;
          font: 9px Arial, sans-serif;
          letter-spacing: 3px;
        }

        .memories-header h1 {
          font-size: clamp(42px, 6vw, 70px);
          font-weight: 400;
          margin: 20px 0;
          letter-spacing: -2px;
        }

        .memories-header h1 span {
          font-style: italic;
          color: #d9b66f;
        }

        .memories-header p {
          color: #aaa2bd;
          font: 13px/1.8 Arial, sans-serif;
          max-width: 450px;
          margin: auto;
        }

        .memory-stage {
          position: relative;
          width: 100%;
          max-width: 530px;
          height: 390px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .memory-card {
          position: relative;
          z-index: 3;
          width: 310px;
          background: #f4eee5;
          padding: 12px 12px 20px;
          color: #29202a;
          box-shadow: 0 25px 80px rgba(0,0,0,0.5);
        }

        .memory-photo {
          position: relative;
          height: 235px;
          overflow: hidden;
          background: #211a2e;
        }

        .memory-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .memory-photo-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            transparent 60%,
            rgba(0,0,0,0.2)
          );
        }

        .memory-photo-icon {
          position: absolute;
          bottom: 10px;
          right: 10px;
          color: white;
        }

        .memory-caption {
          padding: 14px 5px 0;
          text-align: center;
        }

        .memory-date {
          font: italic 11px Georgia, serif;
          color: #92774c;
        }

        .memory-caption h2 {
          font-size: 17px;
          font-weight: 400;
          line-height: 1.5;
          margin: 8px 0;
        }

        .memory-number {
          font: 8px Arial, sans-serif;
          letter-spacing: 3px;
          color: #9d8e81;
        }

        .memory-polaroid {
          position: absolute;
          width: 175px;
          height: 200px;
          padding: 9px 9px 25px;
          background: #e9e1d8;
          box-shadow: 0 15px 50px rgba(0,0,0,0.4);
          z-index: 1;
          opacity: 0.65;
        }

        .memory-polaroid img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .memory-polaroid-left {
          left: 0;
          top: 75px;
        }

        .memory-polaroid-right {
          right: 0;
          bottom: 55px;
        }

        .memory-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 25px;
          margin-top: 5px;
        }

        .memory-controls > button {
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          background: transparent;
          border: 1px solid rgba(217,182,111,0.4);
          color: #d9b66f;
          border-radius: 50%;
          cursor: pointer;
          transition: 0.3s;
        }

        .memory-controls > button:hover {
          background: #d9b66f;
          color: #080812;
        }

        .memory-progress {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .memory-progress button {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          border: 0;
          background: #554c65;
          cursor: pointer;
          transition: 0.3s;
        }

        .memory-progress button.active {
          width: 25px;
          border-radius: 10px;
          background: #d9b66f;
        }

        .memory-counter {
          margin-top: 15px;
          color: #d9b66f;
          font: 10px Arial, sans-serif;
          letter-spacing: 3px;
        }

        .memory-counter span {
          color: #716981;
        }

        .memories-next {
          margin-top: 25px;
          padding: 15px 22px;
          display: flex;
          align-items: center;
          gap: 15px;
          border: 1px solid rgba(185,155,233,0.4);
          background: transparent;
          color: #c9b5f0;
          font: 10px Arial, sans-serif;
          letter-spacing: 1px;
          cursor: pointer;
          transition: 0.3s;
        }

        .memories-next:hover {
          background: #d9b66f;
          color: #080812;
          border-color: #d9b66f;
        }

        .memories-footer {
          position: absolute;
          bottom: 20px;
          color: #716981;
          font: 8px Arial, sans-serif;
          letter-spacing: 3px;
        }

        @media(max-width: 600px) {
          .memories {
            padding: 65px 12px 60px;
          }

          .memories-eyebrow {
            font-size: 7px;
            letter-spacing: 2px;
          }

          .memories-header h1 {
            font-size: 43px;
          }

          .memories-header p {
            font-size: 11px;
          }

          .memory-stage {
            height: 340px;
          }

          .memory-card {
            width: 245px;
          }

          .memory-photo {
            height: 190px;
          }

          .memory-caption h2 {
            font-size: 14px;
          }

          .memory-polaroid {
            width: 115px;
            height: 140px;
            padding: 6px 6px 18px;
            opacity: 0.45;
          }

          .memory-polaroid-left {
            left: 0;
            top: 90px;
          }

          .memory-polaroid-right {
            right: 0;
            bottom: 55px;
          }

          .memory-controls {
            gap: 15px;
          }

          .memories-footer {
            font-size: 7px;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          .memories *,
          .memories *::before,
          .memories *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

    </section>
  );
}
