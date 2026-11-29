
export default function Reveal() {
  return (
    <main
      style={{
        minHeight: "100svh",
        background:
          "radial-gradient(circle at center, #49304D, #17172F 65%, #101B30)",
        color: "#FFF0F3",
        display: "grid",
        placeItems: "center",
        textAlign: "center",
        padding: "24px",
        fontFamily: "Georgia, serif",
      }}
    >
      <div>
        <div style={{ fontSize: "70px", marginBottom: "20px" }}>
          💗
        </div>

        <p
          style={{
            color: "#FF91AD",
            letterSpacing: "5px",
            fontSize: "12px",
            marginBottom: "20px",
          }}
        >
          THE SECRET UNLOCKED
        </p>

        <h1
          style={{
            fontSize: "clamp(36px, 7vw, 68px)",
            fontWeight: 400,
            marginBottom: "20px",
          }}
        >
          Your Surprise Awaits...
        </h1>

        <p style={{ color: "#D9C9DC", lineHeight: 1.8 }}>
          This is just the beginning of something special. ✨
        </p>
      </div>
    </main>
  );
}
