
import { useState } from "react";

interface EndProps {
  onBack: () => void;
}

export default function End({ onBack }: EndProps) {
  const [hugged, setHugged] = useState(false);

  return (
    <main
      style={{
        minHeight: "100svh",
        width: "100%",
        overflow: "hidden",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        padding: "25px",
        textAlign: "center",
        background:
          "radial-gradient(circle at 50% 35%, #513044 0%, #291D35 50%, #15182C 100%)",
        color: "#FFF0F3",
        fontFamily: "Georgia, serif",
      }}
    >
      {/* Floating background hearts */}
      <div className="sad-hearts">
        💗　♡　💞　♡　💗
      </div>

      {/* Little crying teddy */}
      <div
        onClick={() => setHugged(!hugged)}
        style={{
          position: "relative",
          fontSize: "clamp(105px, 18vw, 180px)",
          transform: "rotate(90deg)",
          animation: "sadFloat 2.5s ease-in-out infinite",
          cursor: "pointer",
          filter: "drop-shadow(0 12px 25px rgba(255,120,160,0.2))",
          userSelect: "none",
        }}
      >
        🧸

        {/* Animated tears */}
        <span
          style={{
            position: "absolute",
            top: "27%",
            left: "32%",
            fontSize: "30px",
            transform: "rotate(-90deg)",
            animation: "tearDrop 1.2s ease-in-out infinite",
          }}
        >
          💧
        </span>

        <span
          style={{
            position: "absolute",
            top: "27%",
            right: "25%",
            fontSize: "25px",
            transform: "rotate(-90deg)",
            animation: "tearDrop 1.2s ease-in-out 0.5s infinite",
          }}
        >
          💧
        </span>
      </div>

      <p
        style={{
          marginTop: "25px",
          color: "#FFAAC4",
          fontFamily: "sans-serif",
          letterSpacing: "5px",
          fontSize: "11px",
          fontWeight: 700,
        }}
      >
        WAIT... WHERE ARE YOU GOING?
      </p>

      <h1
        style={{
          fontSize: "clamp(36px, 6vw, 65px)",
          fontWeight: 400,
          lineHeight: 1.2,
          margin: "18px 0",
          color: "#FFE5ED",
          textShadow: "0 4px 25px rgba(255,100,150,0.2)",
        }}
      >
        Why ended
        <br />
        so early? 🥺
      </h1>

      <p
        style={{
          maxWidth: "390px",
          color: "#D9B9C9",
          fontFamily: "sans-serif",
          lineHeight: 1.8,
          fontSize: "14px",
        }}
      >
        I was just getting comfortable...
        <br />
        You can't leave your little teddy alone!
      </p>

      <button
        onClick={() => setHugged(!hugged)}
        style={{
          marginTop: "25px",
          border: "1px solid rgba(255,160,190,0.4)",
          borderRadius: "30px",
          padding: "12px 24px",
          background: "rgba(255,120,160,0.12)",
          color: "#FFD9E5",
          fontSize: "13px",
          cursor: "pointer",
        }}
      >
        {hugged ? "Yayyy! A little hug! 🥹" : "Give teddy a hug 🫂"}
      </button>

      <button
        onClick={onBack}
        style={{
          marginTop: "22px",
          border: "none",
          borderRadius: "30px",
          padding: "15px 34px",
          background: "linear-gradient(135deg, #FF719A, #FF426D)",
          color: "white",
          fontWeight: 700,
          fontSize: "14px",
          letterSpacing: "1px",
          cursor: "pointer",
          boxShadow: "0 8px 30px rgba(255,70,120,0.3)",
        }}
      >
        Take me back ❤️
      </button>

      <style>
        {`
          @keyframes sadFloat {
            0%, 100% { transform: rotate(90deg) translateY(0); }
            50% { transform: rotate(90deg) translateY(-12px); }
          }

          @keyframes tearDrop {
            0% { opacity: 0; transform: rotate(-90deg) translateY(-5px); }
            35% { opacity: 1; }
            100% { opacity: 0; transform: rotate(-90deg) translateY(24px); }
          }

          .sad-hearts {
            position: absolute;
            top: 9%;
            color: #FF91AD;
            opacity: 0.45;
            font-size: 20px;
            letter-spacing: 8px;
            animation: floatHearts 4s ease-in-out infinite;
          }

          @keyframes floatHearts {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-18px); }
          }
        `}
      </style>
    </main>
  );
}
