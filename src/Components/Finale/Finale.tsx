
import { motion } from "framer-motion";
import { Heart, Sparkles, RotateCcw, Star } from "lucide-react";

interface FinaleProps {
  name?: string;
  message?: string;
  onReplay?: () => void;
}

export default function Finale({
  name = "Someone Special",
  message = "May your life always be filled with happiness, laughter and beautiful memories. Keep shining, always.",
  onReplay,
}: FinaleProps) {
  return (
    <section className="finale">

      <div className="finale-glow" />

      {/* Stars */}
      <div className="finale-stars">
        {Array.from({ length: 50 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 43) % 100}%`,
              top: `${(i * 61) % 100}%`,
              animationDelay: `${(i % 10) * 0.5}s`,
            }}
          />
        ))}
      </div>

      {/* Fireworks */}
      <div className="fireworks">
        {Array.from({ length: 7 }).map((_, i) => (
          <div
            className="firework"
            key={i}
            style={{
              left: `${12 + ((i * 13) % 78)}%`,
              top: `${15 + ((i * 17) % 45)}%`,
              animationDelay: `${i * 0.8}s`,
            }}
          >
            {Array.from({ length: 12 }).map((_, j) => (
              <span
                key={j}
                style={{
                  transform: `rotate(${j * 30}deg)`,
                }}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="finale-content">

        <motion.div
          className="finale-icon"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <Star size={32} fill="#d9b66f" strokeWidth={1} />
        </motion.div>

        <motion.p
          className="finale-eyebrow"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          AND BEFORE YOU GO...
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 35, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 1.3 }}
        >
          Keep Shining,
          <br />
          <span>{name}.</span>
        </motion.h1>

        <motion.div
          className="finale-divider"
          initial={{ width: 0 }}
          whileInView={{ width: 100 }}
          viewport={{ once: true }}
          transition={{ delay: 1.5, duration: 1 }}
        />

        <motion.p
          className="finale-message"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.8, duration: 1 }}
        >
          {message}
        </motion.p>

        <motion.div
          className="finale-heart"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 2.4, duration: 0.8 }}
        >
          <Heart fill="#d9b66f" color="#d9b66f" size={25} />
        </motion.div>

        <motion.p
          className="finale-closing"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 2.8 }}
        >
          THIS IS YOUR DAY. MAKE IT COUNT.
        </motion.p>

        <motion.button
          className="finale-replay"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 3.2 }}
          onClick={onReplay}
        >
          <RotateCcw size={15} />
          Relive the Magic
        </motion.button>

        <motion.div
          className="finale-thankyou"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 3.7 }}
        >
          <Sparkles size={13} />
          MADE WITH LOVE, JUST FOR YOU
          <Sparkles size={13} />
        </motion.div>

      </div>

      <div className="finale-bottom">
        UNTIL THE NEXT BEAUTIFUL MEMORY
      </div>

      <style>{`
        .finale {
          position: relative;
          min-height: 100svh;
          width: 100%;
          padding: 70px 20px;
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: hidden;
          isolation: isolate;
          background: #080812;
          color: white;
          font-family: Georgia, serif;
        }

        .finale-glow {
          position: absolute;
          z-index: -2;
          width: 700px;
          height: 700px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(119, 76, 178, 0.22),
            rgba(217, 182, 111, 0.08) 40%,
            transparent 70%
          );
          animation: finaleGlow 6s ease-in-out infinite;
        }

        .finale-stars {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .finale-stars span {
          position: absolute;
          width: 2px;
          height: 2px;
          background: #fff1c5;
          border-radius: 50%;
          animation: finaleTwinkle 4s ease-in-out infinite;
        }

        .finale-content {
          position: relative;
          z-index: 3;
          max-width: 850px;
          width: 100%;
          text-align: center;
        }

        .finale-icon {
          color: #d9b66f;
          margin-bottom: 25px;
        }

        .finale-eyebrow {
          color: #d9b66f;
          font: 9px Arial, sans-serif;
          letter-spacing: 5px;
        }

        .finale h1 {
          margin: 30px 0;
          font-size: clamp(48px, 8vw, 95px);
          font-weight: 400;
          line-height: 1.15;
          letter-spacing: -3px;
          color: #f8f2ff;
        }

        .finale h1 span {
          font-style: italic;
          background: linear-gradient(
            100deg,
            #d9b66f,
            #fff0c5,
            #b99be9
          );
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
        }

        .finale-divider {
          height: 1px;
          margin: 0 auto 30px;
          background: linear-gradient(
            90deg,
            transparent,
            #d9b66f,
            transparent
          );
        }

        .finale-message {
          max-width: 450px;
          margin: auto;
          color: #b2a9c5;
          font: 13px/2 Arial, sans-serif;
          letter-spacing: 0.4px;
        }

        .finale-heart {
          margin-top: 35px;
          animation: heartBeat 2s ease-in-out infinite;
        }

        .finale-closing {
          margin-top: 20px;
          color: #d9b66f;
          font: 9px Arial, sans-serif;
          letter-spacing: 4px;
        }

        .finale-replay {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin: 40px auto 25px;
          padding: 15px 23px;
          background: rgba(217,182,111,0.07);
          border: 1px solid rgba(217,182,111,0.5);
          color: #efd79f;
          font: 10px Arial, sans-serif;
          letter-spacing: 2px;
          text-transform: uppercase;
          cursor: pointer;
          transition: 0.3s ease;
        }

        .finale-replay:hover {
          background: #d9b66f;
          color: #080812;
          transform: translateY(-3px);
        }

        .finale-thankyou {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
          color: #81768f;
          font: 8px Arial, sans-serif;
          letter-spacing: 3px;
        }

        .finale-bottom {
          position: absolute;
          bottom: 22px;
          color: #716981;
          font: 8px Arial, sans-serif;
          letter-spacing: 3px;
          text-align: center;
        }

        /* Fireworks */

        .fireworks {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 1;
        }

        .firework {
          position: absolute;
          width: 5px;
          height: 5px;
          animation: fireworkBurst 3.5s ease-out infinite;
        }

        .firework span {
          position: absolute;
          left: 0;
          top: 0;
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: #f5d58c;
          box-shadow: 0 0 8px #d9b66f;
          transform-origin: 0 0;
          animation: fireworkParticle 3.5s ease-out infinite;
        }

        .firework span:nth-child(3n) {
          background: #b99be9;
          box-shadow: 0 0 8px #b99be9;
        }

        .firework span:nth-child(3n + 1) {
          background: #fff0c5;
        }

        @keyframes fireworkBurst {
          0%, 100% { opacity: 0; }
          10% { opacity: 1; }
          45% { opacity: 0; }
        }

        @keyframes fireworkParticle {
          0% {
            transform: rotate(var(--rotation, 0deg)) translateY(0);
            opacity: 1;
          }
          45% {
            transform: translateY(-75px);
            opacity: 0;
          }
          100% { opacity: 0; }
        }

        @keyframes finaleGlow {
          0%, 100% { transform: scale(0.9); opacity: 0.6; }
          50% { transform: scale(1.15); opacity: 1; }
        }

        @keyframes finaleTwinkle {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.9; }
        }

        @keyframes heartBeat {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.15); }
        }

        @media(max-width: 600px) {
          .finale h1 {
            font-size: 48px;
            letter-spacing: -2px;
          }

          .finale-eyebrow {
            font-size: 8px;
            letter-spacing: 3px;
          }

          .finale-message {
            font-size: 11px;
          }

          .finale-closing {
            font-size: 8px;
            letter-spacing: 2px;
          }

          .finale-thankyou {
            font-size: 7px;
            letter-spacing: 2px;
            gap: 7px;
          }

          .finale-bottom {
            font-size: 7px;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          .finale *,
          .finale *::before,
          .finale *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

    </section>
  );
}
