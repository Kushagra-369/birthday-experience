
import { useEffect, useState } from "react";

interface FinaleProps {
  name: string;
}

const stars = Array.from({ length: 90 }, (_, i) => ({
  id: i,
  left: `${(i * 37.17) % 100}%`,
  top: `${(i * 61.31) % 100}%`,
  delay: `${(i % 8) * 0.45}s`,
  duration: `${2 + (i % 5)}s`,
  size: `${1 + (i % 3)}px`,
}));

export default function Finale({ name }: FinaleProps) {
  const [wish, setWish] = useState("");
  const [launched, setLaunched] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    if (!launched) return;

    const timer = window.setTimeout(() => {
      setShowMessage(true);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [launched]);

  const sendWish = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!wish.trim() || launched) return;

    setLaunched(true);
  };

  const goBackToIntro = () => {
    window.location.reload();
  };

  return (
    <main className="wish-universe">
      <div className="universe-nebula" />
      <div className="universe-glow" />

      <div className="universe-stars">
        {stars.map((star) => (
          <span
            key={star.id}
            className="universe-star"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ))}
      </div>

      <div className="universe-orbit orbit-one" />
      <div className="universe-orbit orbit-two" />
      <div className="universe-orbit orbit-three" />

      <header className="wish-header">
        <span>✦ A LITTLE SOMETHING FOR YOURSELF ✦</span>
        <h1>
          Make a <em>wish.</em>
        </h1>
        <p>
          Somewhere in this universe, there's a little magic waiting for you.
        </p>
      </header>

      {!launched && (
        <section className="wish-content">
          <div className="wish-instruction">
            <span className="wish-sparkle">✧</span>
            Take a moment. Think of something you truly wish for.
            <span className="wish-sparkle">✧</span>
          </div>

          <form className="wish-form" onSubmit={sendWish}>
            <div className="wish-envelope">
              <div className="envelope-glow" />

              <div className="envelope-flap" />

              <div className="envelope-paper">
                <span className="paper-caption">
                  A SECRET WISH
                </span>

                <textarea
                  value={wish}
                  onChange={(event) => setWish(event.target.value)}
                  placeholder="Dear universe..."
                  maxLength={250}
                  autoFocus
                  aria-label="Write your wish"
                />

                <div className="paper-bottom">
                  <span>Keep it close to your heart ♡</span>
                  <span>{wish.length}/250</span>
                </div>
              </div>

              <div className="envelope-front">
                <div className="envelope-seal">✦</div>
              </div>
            </div>

            <button
              type="submit"
              className="send-wish-button"
              disabled={!wish.trim()}
            >
              Send my wish into the universe
              <span>↗</span>
            </button>

            <p className="wish-hint">
              Press ENTER or send your wish above
            </p>
          </form>
        </section>
      )}

      {launched && (
        <section className="launch-scene">
          <div className={`flying-envelope ${showMessage ? "gone" : ""}`}>
            <div className="flying-envelope-body">
              <div className="flying-envelope-flap" />
              <span>✦</span>
            </div>
            <div className="envelope-trail" />
          </div>

          {!showMessage && (
            <div className="sending-caption">
              Your wish is on its way...
            </div>
          )}

          {showMessage && (
            <div className="wish-success">
              <div className="success-star">✧</div>

              <span className="success-eyebrow">
                A LITTLE MESSAGE FROM THE UNIVERSE
              </span>

              <h2>
                I hope your
                <br />
                <em>wish comes true.</em>
              </h2>

              <p>
                May the universe surprise you with beautiful things,
                <br className="desktop-break" />
                in ways you never expected.
              </p>

              <div className="success-divider">
                <span>✦</span>
              </div>

              <p className="success-name">
                Keep believing, {name}.
              </p>

              <button
                className="back-to-intro"
                onClick={goBackToIntro}
              >
                <span>↶</span>
                Back to the beginning
              </button>
            </div>
          )}
        </section>
      )}

      <footer className="wish-footer">
        MADE OF DREAMS, SEALED WITH HOPE ✦
      </footer>

      <style>{`
        * {
          box-sizing: border-box;
        }

        .wish-universe {
          position: relative;
          width: 100%;
          min-height: 100svh;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 35px 18px 55px;
          color: #fff0ec;
          background:
            radial-gradient(ellipse at 50% 48%, #762044 0%, #39152f 38%, #160e2c 72%, #080b20 100%);
          font-family: "Cormorant Garamond", Georgia, serif;
          isolation: isolate;
        }

        .universe-nebula {
          position: absolute;
          inset: -30%;
          z-index: -2;
          background:
            radial-gradient(ellipse at 25% 35%, rgba(235, 65, 116, .25), transparent 35%),
            radial-gradient(ellipse at 75% 55%, rgba(100, 77, 190, .28), transparent 38%),
            radial-gradient(ellipse at 48% 80%, rgba(255, 114, 139, .15), transparent 35%);
          filter: blur(35px);
          animation: nebulaDrift 18s ease-in-out infinite alternate;
        }

        .universe-glow {
          position: absolute;
          width: min(75vw, 750px);
          height: min(75vw, 750px);
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255, 78, 133, .13), transparent 68%);
          z-index: -1;
          animation: universePulse 5s ease-in-out infinite;
        }

        .universe-stars {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: -1;
        }

        .universe-star {
          position: absolute;
          display: block;
          border-radius: 50%;
          background: #fff7e8;
          box-shadow: 0 0 8px rgba(255, 220, 240, .8);
          animation: starTwinkle 3s ease-in-out infinite alternate;
        }

        .universe-orbit {
          position: absolute;
          width: 85vw;
          height: 85vw;
          max-width: 1000px;
          max-height: 1000px;
          border: 1px solid rgba(255, 190, 220, .07);
          border-radius: 50%;
          pointer-events: none;
          z-index: -1;
        }

        .orbit-one {
          transform: rotateX(68deg) rotate(-20deg);
        }

        .orbit-two {
          transform: rotateX(68deg) rotate(55deg) scale(.78);
        }

        .orbit-three {
          transform: rotateY(65deg) rotate(20deg) scale(.62);
        }

        .wish-header {
          text-align: center;
          position: relative;
          z-index: 2;
          margin-bottom: 35px;
          animation: fadeUp .9s ease both;
        }

        .wish-header > span,
        .success-eyebrow {
          font-family: Arial, sans-serif;
          font-size: 10px;
          letter-spacing: .3em;
          color: #f7b7c8;
        }

        .wish-header h1 {
          font-size: clamp(2.8rem, 7vw, 5rem);
          font-weight: 500;
          margin: 14px 0 8px;
          line-height: 1;
        }

        .wish-header h1 em,
        .wish-success h2 em {
          color: #ffb1c4;
          font-style: italic;
        }

        .wish-header p {
          color: #e7c4d0;
          font-size: 1.05rem;
          margin: 12px 0 0;
        }

        .wish-content {
          width: min(100%, 520px);
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          animation: fadeUp 1s ease .15s both;
        }

        .wish-instruction {
          text-align: center;
          color: #f5d4df;
          font-size: 1.08rem;
          margin-bottom: 30px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .wish-sparkle {
          color: #ffd28e;
        }

        .wish-form {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .wish-envelope {
          width: 100%;
          min-height: 265px;
          position: relative;
          padding: 22px;
          border-radius: 8px;
          background: linear-gradient(145deg, #dca5b3, #a85b78);
          box-shadow:
            0 25px 70px rgba(0, 0, 0, .38),
            0 0 50px rgba(255, 106, 159, .15);
        }

        .envelope-glow {
          position: absolute;
          inset: -15px;
          border-radius: 15px;
          background: rgba(255, 126, 175, .12);
          filter: blur(25px);
          z-index: -1;
        }

        .envelope-paper {
          position: relative;
          z-index: 2;
          min-height: 220px;
          background: linear-gradient(145deg, #fff4e8, #f2dfd1);
          padding: 22px 25px 16px;
          color: #68404b;
          display: flex;
          flex-direction: column;
          box-shadow: inset 0 0 20px rgba(130, 75, 80, .08);
        }

        .paper-caption {
          font-family: Arial, sans-serif;
          font-size: 9px;
          letter-spacing: .28em;
          color: #a9787e;
        }

        .envelope-paper textarea {
          width: 100%;
          flex: 1;
          min-height: 125px;
          resize: none;
          border: none;
          outline: none;
          background: transparent;
          padding: 17px 0;
          font: italic 1.35rem "Cormorant Garamond", Georgia, serif;
          color: #68404b;
        }

        .envelope-paper textarea::placeholder {
          color: #b99b99;
        }

        .paper-bottom {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          font-size: .8rem;
          font-style: italic;
          color: #a47d7c;
        }

        .envelope-front {
          position: absolute;
          inset: auto 0 0;
          height: 48%;
          z-index: 3;
          background: linear-gradient(145deg, #d79aaa, #b86c88);
          clip-path: polygon(0 100%, 50% 0, 100% 100%);
          pointer-events: none;
        }

        .envelope-seal {
          position: absolute;
          left: 50%;
          top: 48%;
          transform: translate(-50%, -50%);
          width: 36px;
          height: 36px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #8d3155;
          color: #ffe3c0;
          box-shadow: 0 3px 12px rgba(70, 20, 40, .3);
        }

        .send-wish-button,
        .back-to-intro {
          border: 1px solid rgba(255, 210, 220, .4);
          border-radius: 999px;
          padding: 14px 25px;
          margin-top: 28px;
          background: linear-gradient(120deg, #e98aa8, #bb527b);
          color: white;
          font: 500 1rem Georgia, serif;
          letter-spacing: .04em;
          cursor: pointer;
          box-shadow: 0 8px 30px rgba(10, 4, 20, .25);
          transition: transform .25s ease, box-shadow .25s ease, opacity .25s ease;
        }

        .send-wish-button span {
          margin-left: 12px;
        }

        .send-wish-button:hover:not(:disabled),
        .back-to-intro:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 35px rgba(255, 111, 160, .25);
        }

        .send-wish-button:disabled {
          opacity: .45;
          cursor: not-allowed;
        }

        .wish-hint {
          color: #cbaab9;
          font-size: .82rem;
          margin-top: 14px;
          letter-spacing: .08em;
        }

        .launch-scene {
          position: relative;
          z-index: 2;
          width: 100%;
          min-height: 360px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .flying-envelope {
          position: absolute;
          width: 95px;
          height: 65px;
          z-index: 5;
          animation: envelopeJourney 3s cubic-bezier(.55, 0, .25, 1) forwards;
        }

        .flying-envelope-body {
          width: 100%;
          height: 100%;
          position: relative;
          display: grid;
          place-items: center;
          background: linear-gradient(145deg, #f4c2cc, #b95c81);
          border: 1px solid rgba(255,255,255,.6);
          border-radius: 5px;
          box-shadow: 0 0 30px rgba(255, 153, 196, .55);
          color: #87334f;
          font-size: 1.4rem;
        }

        .flying-envelope-flap {
          position: absolute;
          inset: 0 0 auto;
          height: 55%;
          background: #e9a7b8;
          clip-path: polygon(0 0, 100% 0, 50% 100%);
          transform-origin: top;
          animation: sealFlap .6s ease forwards;
        }

        .envelope-trail {
          position: absolute;
          width: 180px;
          height: 3px;
          top: 50%;
          right: 65%;
          background: linear-gradient(90deg, transparent, #ffb7d1);
          filter: blur(3px);
          transform: rotate(-25deg);
        }

        .flying-envelope.gone {
          opacity: 0;
          transition: opacity .4s ease;
        }

        .sending-caption {
          position: absolute;
          top: calc(50% + 75px);
          color: #f5cadb;
          font-style: italic;
          font-size: 1.1rem;
          animation: fadeUp .7s ease both;
        }

        .wish-success {
          text-align: center;
          max-width: 620px;
          animation: successReveal 1.3s cubic-bezier(.2,.8,.2,1) both;
        }

        .success-star {
          color: #ffe1a5;
          font-size: 3.5rem;
          margin-bottom: 16px;
          animation: starTwinkle 2s infinite alternate;
        }

        .wish-success h2 {
          font-size: clamp(2.8rem, 7vw, 5rem);
          font-weight: 500;
          line-height: 1.05;
          margin: 20px 0;
        }

        .wish-success > p {
          font-size: 1.12rem;
          line-height: 1.8;
          color: #efd1dc;
        }

        .success-divider {
          color: #ffd28e;
          margin: 25px 0 10px;
        }

        .success-name {
          font-style: italic;
          color: #ffcad8 !important;
        }

        .back-to-intro {
          margin-top: 30px;
          background: rgba(255, 255, 255, .08);
          border-color: rgba(255, 220, 230, .3);
          backdrop-filter: blur(10px);
        }

        .back-to-intro span {
          margin-right: 10px;
        }

        .wish-footer {
          position: absolute;
          bottom: 20px;
          color: rgba(255, 220, 235, .55);
          font: 9px Arial, sans-serif;
          letter-spacing: .3em;
          text-align: center;
        }

        @keyframes starTwinkle {
          from { opacity: .25; transform: scale(.75); }
          to { opacity: 1; transform: scale(1.4); }
        }

        @keyframes nebulaDrift {
          from { transform: translate(-3%, 1%) rotate(-5deg) scale(1); }
          to { transform: translate(3%, -2%) rotate(5deg) scale(1.1); }
        }

        @keyframes universePulse {
          0%, 100% { transform: scale(.85); opacity: .5; }
          50% { transform: scale(1.12); opacity: 1; }
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes envelopeJourney {
          0% {
            transform: translate(0, 100px) scale(1) rotate(0deg);
            opacity: 1;
          }
          25% {
            transform: translate(0, 0) scale(1.1) rotate(-5deg);
          }
          65% {
            transform: translate(20vw, -20vh) scale(.65) rotate(18deg);
            opacity: 1;
          }
          100% {
            transform: translate(5vw, -55vh) scale(.05) rotate(35deg);
            opacity: 0;
          }
        }

        @keyframes sealFlap {
          to { transform: rotateX(180deg); opacity: .5; }
        }

        @keyframes successReveal {
          from { opacity: 0; transform: scale(.82) translateY(25px); filter: blur(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); filter: blur(0); }
        }

        @media (max-width: 600px) {
          .wish-universe {
            padding: 28px 18px 55px;
          }

          .wish-header {
            margin-bottom: 25px;
          }

          .wish-header > span {
            font-size: 8px;
            letter-spacing: .2em;
          }

          .wish-header p {
            max-width: 310px;
            margin-inline: auto;
            line-height: 1.5;
          }

          .wish-instruction {
            font-size: .95rem;
            line-height: 1.5;
          }

          .wish-envelope {
            min-height: 245px;
            padding: 16px;
          }

          .envelope-paper {
            min-height: 210px;
            padding: 18px;
          }

          .wish-success > p {
            font-size: 1rem;
          }

          .desktop-break {
            display: none;
          }

          .wish-footer {
            font-size: 8px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wish-universe *,
          .wish-universe *::before,
          .wish-universe *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>
    </main>
  );
}
