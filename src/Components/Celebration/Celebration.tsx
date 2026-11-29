
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";

interface CelebrationProps {
  name?: string;
  onContinue?: () => void;
}

export default function Celebration({
  name = "Someone Special",
  onContinue,
}: CelebrationProps) {
  const [candlesBlown, setCandlesBlown] = useState(false);

  return (
    <section className="celebration">

      <div className="celebration-glow" />

      {/* Confetti */}
      <div className="celebration-confetti">
        {Array.from({ length: 45 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 47) % 100}%`,
              animationDelay: `${(i % 12) * 0.4}s`,
              animationDuration: `${5 + (i % 6)}s`,
            }}
          />
        ))}
      </div>

      <div className="celebration-content">

        <motion.div
          className="celebration-label"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Sparkles size={14} />
          <span>A LITTLE MORE MAGIC FOR YOU</span>
          <Sparkles size={14} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          Let's Make a
          <br />
          <span>Wish Come True.</span>
        </motion.h1>

        <motion.p
          className="celebration-description"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          A special day, a special person, and a thousand
          reasons to smile.
        </motion.p>

        {/* Birthday Cake */}
        <motion.div
          className="cake-container"
          initial={{ opacity: 0, scale: 0.7, y: 50 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, type: "spring" }}
        >

          <div className="cake-glow" />

          <div className="candles">

            {[0, 1, 2].map((candle) => (
              <div className="candle" key={candle}>
                <AnimatePresence>
                  {!candlesBlown && (
                    <motion.div
                      className="flame"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{
                        opacity: 1,
                        scale: [1, 1.15, 0.9, 1],
                        rotate: [-3, 3, -3],
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0,
                        y: -15,
                      }}
                      transition={{
                        duration: 0.7,
                        repeat: Infinity,
                      }}
                    />
                  )}
                </AnimatePresence>
                <div className="candle-stick" />
              </div>
            ))}

          </div>

          <div className="cake-top">
            <div className="cake-icing" />
            <span>✦</span>
          </div>

          <div className="cake-middle">
            <div className="cake-drip" />
          </div>

          <div className="cake-bottom">
            <div className="cake-decoration">✦　✧　✦</div>
          </div>

          <div className="cake-plate" />

        </motion.div>

        {/* Wish Button */}
        <AnimatePresence mode="wait">
          {!candlesBlown ? (
            <motion.button
              key="wish"
              className="wish-button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onClick={() => setCandlesBlown(true)}
            >
              <span>Make a Wish & Blow Candles</span>
              <Sparkles size={16} />
            </motion.button>
          ) : (
            <motion.div
              key="wish-done"
              className="wish-message"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <span>✨</span>
              <p>Your wish is on its way, {name}.</p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          className="celebration-next"
          onClick={onContinue}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
        >
          Continue the Journey
          <ArrowRight size={16} />
        </motion.button>

      </div>

      <div className="celebration-footer">
        THIS MOMENT IS WORTH CELEBRATING
      </div>

      <style>{`
        .celebration {
          position: relative;
          min-height: 100svh;
          width: 100%;
          overflow: hidden;
          isolation: isolate;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #080812;
          color: white;
          font-family: Georgia, serif;
          padding: 70px 15px;
        }

        .celebration-glow {
          position: absolute;
          z-index: -1;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(126, 78, 190, 0.17),
            rgba(217, 182, 111, 0.06) 45%,
            transparent 70%
          );
          animation: celebrationGlow 6s ease-in-out infinite;
        }

        .celebration-content {
          width: 100%;
          max-width: 850px;
          text-align: center;
          z-index: 2;
        }

        .celebration-label {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
          color: #d9b66f;
          font: 9px Arial, sans-serif;
          letter-spacing: 4px;
        }

        .celebration h1 {
          font-size: clamp(42px, 7vw, 76px);
          font-weight: 400;
          line-height: 1.15;
          margin: 30px 0 15px;
          letter-spacing: -2px;
        }

        .celebration h1 span {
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

        .celebration-description {
          font: 13px/1.8 Arial, sans-serif;
          color: #aaa2bd;
          margin: 0 auto;
          max-width: 440px;
        }

        /* Cake */

        .cake-container {
          position: relative;
          width: 260px;
          height: 240px;
          margin: 55px auto 25px;
          display: flex;
          align-items: flex-end;
          flex-direction: column;
          justify-content: flex-end;
        }

        .cake-glow {
          position: absolute;
          width: 250px;
          height: 150px;
          bottom: 25px;
          left: 5px;
          background: radial-gradient(
            ellipse,
            rgba(217, 182, 111, 0.23),
            transparent 70%
          );
          filter: blur(20px);
        }

        .candles {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 23px;
          z-index: 3;
        }

        .candle {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .candle-stick {
          width: 9px;
          height: 43px;
          border-radius: 3px;
          background: repeating-linear-gradient(
            135deg,
            #f1dba5,
            #f1dba5 5px,
            #b99a64 5px,
            #b99a64 9px
          );
        }

        .flame {
          width: 13px;
          height: 20px;
          margin-bottom: 4px;
          border-radius: 50% 50% 40% 40%;
          background: linear-gradient(
            to top,
            #ff9d36,
            #fff1a5
          );
          box-shadow:
            0 0 12px #ffb347,
            0 0 30px rgba(255, 174, 68, 0.6);
          transform-origin: bottom;
        }

        .cake-top {
          position: relative;
          width: 125px;
          height: 45px;
          border-radius: 50% 50% 8px 8px;
          background: linear-gradient(135deg, #e9c98d, #aa7d4b);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 2;
          color: #fff2cc;
        }

        .cake-icing {
          position: absolute;
          top: 8px;
          width: 100%;
          height: 15px;
          background: #f8e4bd;
          border-radius: 50%;
        }

        .cake-top span {
          z-index: 2;
          margin-top: 10px;
          font-size: 20px;
        }

        .cake-middle {
          width: 165px;
          height: 48px;
          margin-top: -3px;
          border-radius: 4px 4px 10px 10px;
          background: linear-gradient(90deg, #754b8b, #c39ad7, #754b8b);
          position: relative;
          z-index: 2;
        }

        .cake-drip {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 12px;
          background: #e7c4e8;
          border-radius: 50%;
        }

        .cake-bottom {
          width: 205px;
          height: 48px;
          margin-top: -3px;
          border-radius: 5px 5px 13px 13px;
          background: linear-gradient(90deg, #8e5b39, #d9a66e, #8e5b39);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          z-index: 2;
        }

        .cake-decoration {
          color: #fff0c5;
          font-size: 13px;
        }

        .cake-plate {
          width: 240px;
          height: 12px;
          border-radius: 50%;
          background: linear-gradient(90deg, #8c759c, #ead9ef, #8c759c);
          margin-top: -2px;
          z-index: 2;
        }

        /* Buttons */

        .wish-button,
        .celebration-next {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          gap: 15px;
          padding: 15px 22px;
          margin: 10px 5px;
          border: 1px solid rgba(217, 182, 111, 0.5);
          background: rgba(217, 182, 111, 0.06);
          color: #f2dba9;
          font: 10px Arial, sans-serif;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          cursor: pointer;
          transition: 0.3s ease;
        }

        .wish-button:hover,
        .celebration-next:hover {
          background: #d9b66f;
          color: #080812;
          transform: translateY(-3px);
        }

        .wish-message {
          color: #e9c77f;
          font-size: 15px;
          margin: 15px 0;
        }

        .wish-message span {
          font-size: 25px;
        }

        .celebration-next {
          display: flex;
          margin: 30px auto 0;
          border-color: rgba(185, 155, 233, 0.4);
          color: #c9b5f0;
        }

        /* Confetti */

        .celebration-confetti {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .celebration-confetti span {
          position: absolute;
          top: -20px;
          width: 4px;
          height: 8px;
          background: #d9b66f;
          border-radius: 2px;
          opacity: 0;
          animation: confettiFall 8s linear infinite;
        }

        .celebration-confetti span:nth-child(3n) {
          background: #b99be9;
        }

        .celebration-confetti span:nth-child(3n + 1) {
          background: #f4dfb2;
        }

        .celebration-footer {
          position: absolute;
          bottom: 22px;
          color: #716981;
          font: 8px Arial, sans-serif;
          letter-spacing: 3px;
          text-align: center;
        }

        @keyframes celebrationGlow {
          0%, 100% { transform: scale(0.9); opacity: 0.6; }
          50% { transform: scale(1.1); opacity: 1; }
        }

        @keyframes confettiFall {
          0% {
            transform: translateY(0) rotate(0);
            opacity: 0;
          }
          15% { opacity: 0.8; }
          85% { opacity: 0.7; }
          100% {
            transform: translateY(110vh) rotate(600deg);
            opacity: 0;
          }
        }

        @media(max-width: 600px) {
          .celebration h1 {
            font-size: 43px;
          }

          .celebration-label {
            font-size: 7px;
            letter-spacing: 2px;
            gap: 7px;
          }

          .celebration-description {
            font-size: 11px;
          }

          .cake-container {
            transform: scale(0.85);
            margin: 30px auto 15px;
          }

          .wish-button,
          .celebration-next {
            font-size: 8px;
            padding: 14px 15px;
          }

          .celebration-footer {
            font-size: 7px;
            letter-spacing: 2px;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          .celebration *,
          .celebration *::before,
          .celebration *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
          }
        }
      `}</style>

    </section>
  );
}
