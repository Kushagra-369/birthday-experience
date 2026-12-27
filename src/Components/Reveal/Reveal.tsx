
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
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

  // Supports ?name=Urvish Khanchi
  let name = params.get("name") || "";

  // Also supports /urvish-khanchi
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

export default function Reveal() {
  const person = useMemo(() => getPersonFromURL(), []);

  const [letterOpen, setLetterOpen] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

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

      {/* Top heading */}
      <header className="reveal-header">
        <span className="tiny-star">✧</span>
        A LITTLE SOMETHING FOR YOU
        <span className="tiny-star">✧</span>
      </header>

      {/* Main content */}
      <section className="letter-scene">

        <div className={`letter-card ${letterOpen ? "letter-open" : ""}`}>

          <div className="letter-top">
            <span>with love,</span>
            <span className="letter-heart">♥</span>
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
                <p className="message-placeholder">Something lovely is being written...</p>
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

        {/* Decorative teddy */}
        <div className="letter-teddy">
          🧸
          <span className="teddy-heart">💗</span>
        </div>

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
          color: #ef668c;
          font-size: 22px;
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
      `}</style>
    </main>
  );
}
