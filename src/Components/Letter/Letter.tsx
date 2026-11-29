
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Sparkles, ArrowRight } from "lucide-react";

interface LetterProps {
  name?: string;
  message?: string;
  onContinue?: () => void;
}

export default function Letter({
  name = "Someone Special",
  message = "Life becomes a little more beautiful with people like you around. I hope this new chapter brings you endless happiness, unforgettable adventures, and countless reasons to smile. Never stop being the wonderful person you are.",
  onContinue,
}: LetterProps) {
  const [opened, setOpened] = useState(false);

  return (
    <section className="letter">

      <div className="letter-glow" />

      {/* Background particles */}
      <div className="letter-particles">
        {Array.from({ length: 25 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 41) % 100}%`,
              top: `${(i * 67) % 100}%`,
              animationDelay: `${(i % 8) * 0.7}s`,
            }}
          />
        ))}
      </div>

      <div className="letter-content">

        <motion.div
          className="letter-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="letter-eyebrow">
            <Sparkles size={14} />
            SOMETHING FROM THE HEART
            <Sparkles size={14} />
          </div>

          <h1>
            A Letter <span>For You.</span>
          </h1>

          <p>
            Some things are better said from the heart.
          </p>
        </motion.div>

        {/* Envelope */}
        <div className="envelope-stage">

          <AnimatePresence mode="wait">

            {!opened ? (
              <motion.div
                key="envelope"
                className="envelope"
                initial={{ opacity: 0, scale: 0.8, y: 40 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                exit={{ opacity: 0, scale: 0.85, y: -30 }}
                transition={{ duration: 0.8 }}
                onClick={() => setOpened(true)}
              >

                <div className="envelope-back" />

                <div className="envelope-paper">
                  <span>To {name}</span>
                  <Heart size={20} fill="#b98a89" color="#b98a89" />
                </div>

                <div className="envelope-body" />

                <div className="envelope-flap" />

                <div className="envelope-seal">
                  <Heart size={19} fill="#f1d6c6" color="#f1d6c6" />
                </div>

                <div className="envelope-label">
                  A LITTLE NOTE FOR YOU
                </div>

              </motion.div>
            ) : (

              <motion.div
                key="letter"
                className="letter-paper"
                initial={{ opacity: 0, y: 70, scale: 0.8, rotateX: 15 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
              >

                <div className="paper-decoration">✦</div>

                <div className="paper-top">
                  <span>A LITTLE SOMETHING</span>
                  <Heart size={18} color="#ad7777" />
                </div>

                <h2>Dear {name},</h2>

                <p className="paper-message">
                  {message}
                </p>

                <p className="paper-wish">
                  Wishing you a lifetime of beautiful moments
                  and happiness.
                </p>

                <div className="paper-signature">
                  With lots of love,
                  <br />
                  <span>Someone who cares ♡</span>
                </div>

                <div className="paper-bottom">
                  WRITTEN WITH LOVE · ALWAYS
                </div>

              </motion.div>

            )}

          </AnimatePresence>

        </div>

        {!opened ? (
          <motion.button
            className="letter-open-button"
            onClick={() => setOpened(true)}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.96 }}
          >
            Open Your Letter
            <Heart size={15} />
          </motion.button>
        ) : (
          <motion.div
            className="letter-opened-message"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Sparkles size={15} />
            A message, straight from the heart.
          </motion.div>
        )}

        <button
          className="letter-next"
          onClick={onContinue}
        >
          One Last Surprise
          <ArrowRight size={16} />
        </button>

      </div>

      <div className="letter-footer">
        SOME WORDS ARE MEANT TO LAST FOREVER
      </div>

      <style>{`
        .letter {
          position: relative;
          min-height: 100svh;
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

        .letter-glow {
          position: absolute;
          z-index: -1;
          width: 650px;
          height: 650px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(145, 82, 112, 0.16),
            rgba(104, 68, 147, 0.06) 50%,
            transparent 70%
          );
        }

        .letter-particles {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .letter-particles span {
          position: absolute;
          width: 3px;
          height: 3px;
          background: #d9b66f;
          border-radius: 50%;
          box-shadow: 0 0 12px #d9b66f;
          animation: letterFloat 7s ease-in-out infinite alternate;
        }

        .letter-content {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 700px;
          text-align: center;
        }

        .letter-eyebrow {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
          color: #d9b66f;
          font: 9px Arial, sans-serif;
          letter-spacing: 3px;
        }

        .letter-heading h1 {
          font-size: clamp(42px, 7vw, 72px);
          font-weight: 400;
          margin: 22px 0 12px;
          letter-spacing: -2px;
        }

        .letter-heading h1 span {
          color: #d9b66f;
          font-style: italic;
        }

        .letter-heading p {
          color: #aaa2bd;
          font: 13px Arial, sans-serif;
        }

        .envelope-stage {
          min-height: 330px;
          display: flex;
          justify-content: center;
          align-items: center;
          perspective: 1000px;
          margin-top: 15px;
        }

        /* Envelope */

        .envelope {
          position: relative;
          width: 290px;
          height: 185px;
          cursor: pointer;
          filter: drop-shadow(0 20px 35px rgba(0,0,0,0.5));
        }

        .envelope-back {
          position: absolute;
          inset: 0;
          background: #b98c78;
          border-radius: 5px;
        }

        .envelope-paper {
          position: absolute;
          width: 85%;
          height: 150px;
          left: 7.5%;
          top: -65px;
          background: #f2e4d2;
          color: #72554a;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          font-style: italic;
          font-size: 17px;
          transition: transform 0.5s ease;
        }

        .envelope:hover .envelope-paper {
          transform: translateY(-15px);
        }

        .envelope-body {
          position: absolute;
          inset: 0;
          background: #d4aa91;
          clip-path: polygon(0 0, 50% 58%, 100% 0, 100% 100%, 0 100%);
          z-index: 2;
        }

        .envelope-flap {
          position: absolute;
          inset: 0;
          background: #e1b99f;
          clip-path: polygon(0 0, 100% 0, 50% 58%);
          transform-origin: top;
          z-index: 3;
        }

        .envelope-seal {
          position: absolute;
          z-index: 4;
          left: 50%;
          top: 53%;
          transform: translate(-50%, -50%);
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          background: #9b686d;
          border-radius: 50%;
          box-shadow: 0 3px 15px rgba(0,0,0,0.2);
        }

        .envelope-label {
          position: absolute;
          bottom: -35px;
          left: 0;
          right: 0;
          color: #d9b66f;
          font: 8px Arial, sans-serif;
          letter-spacing: 3px;
        }

        /* Letter */

        .letter-paper {
          width: min(100%, 440px);
          min-height: 360px;
          padding: 35px 30px;
          background: linear-gradient(145deg, #f6ead8, #e9d5be);
          color: #4d3935;
          text-align: left;
          box-shadow: 0 25px 80px rgba(0,0,0,0.45);
          position: relative;
          overflow: hidden;
        }

        .paper-decoration {
          position: absolute;
          top: 10px;
          right: 18px;
          font-size: 25px;
          color: #c7a66c;
        }

        .paper-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font: 8px Arial, sans-serif;
          letter-spacing: 2px;
          color: #9a7770;
          border-bottom: 1px solid rgba(115,80,70,0.2);
          padding-bottom: 15px;
        }

        .letter-paper h2 {
          margin-top: 25px;
          font-size: 24px;
          font-weight: 400;
          font-style: italic;
        }

        .paper-message,
        .paper-wish {
          font-size: 14px;
          line-height: 1.9;
          margin-top: 18px;
        }

        .paper-signature {
          margin-top: 25px;
          font-size: 13px;
          line-height: 1.8;
          font-style: italic;
        }

        .paper-signature span {
          color: #98666b;
          font-size: 19px;
        }

        .paper-bottom {
          margin-top: 30px;
          padding-top: 15px;
          border-top: 1px solid rgba(115,80,70,0.2);
          text-align: center;
          font: 8px Arial, sans-serif;
          letter-spacing: 2px;
          color: #9a7770;
        }

        .letter-open-button,
        .letter-next {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          margin: 12px 5px;
          padding: 15px 22px;
          border: 1px solid rgba(217,182,111,0.5);
          background: rgba(217,182,111,0.06);
          color: #e9ce96;
          font: 10px Arial, sans-serif;
          letter-spacing: 1.5px;
          cursor: pointer;
          transition: 0.3s ease;
        }

        .letter-open-button:hover,
        .letter-next:hover {
          background: #d9b66f;
          color: #080812;
        }

        .letter-opened-message {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          color: #d9b66f;
          font-size: 12px;
          margin: 15px;
        }

        .letter-next {
          display: flex;
          margin: 20px auto 0;
          color: #c9b5f0;
          border-color: rgba(185,155,233,0.4);
        }

        .letter-footer {
          position: absolute;
          bottom: 22px;
          color: #716981;
          font: 8px Arial, sans-serif;
          letter-spacing: 3px;
          text-align: center;
        }

        @keyframes letterFloat {
          from { opacity: 0.15; transform: translateY(0); }
          to { opacity: 0.8; transform: translateY(-35px); }
        }

        @media(max-width: 600px) {
          .letter-eyebrow {
            font-size: 7px;
            letter-spacing: 2px;
          }

          .letter-heading h1 {
            font-size: 43px;
          }

          .envelope {
            transform: scale(0.85);
          }

          .letter-paper {
            padding: 25px 20px;
          }

          .paper-message,
          .paper-wish {
            font-size: 12px;
          }

          .letter-footer {
            font-size: 7px;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          .letter *,
          .letter *::before,
          .letter *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

    </section>
  );
}
