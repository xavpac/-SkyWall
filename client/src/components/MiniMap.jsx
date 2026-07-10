export default function MiniMap() {
  return (
    <div
      style={{
        marginTop: 25,
        height: 180,
        background: "#24324d",
        borderRadius: 20,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: "20%",
          top: "70%",
          fontSize: 30,
        }}
      >
        🏠
      </div>

      <div
        style={{
          position: "absolute",
          right: "18%",
          top: "25%",
          fontSize: 30,
          transform: "rotate(-30deg)",
        }}
      >
        ✈️
      </div>

      <svg
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
        }}
      >
        <line
          x1="25%"
          y1="75%"
          x2="80%"
          y2="30%"
          stroke="#4fc3f7"
          strokeWidth="3"
          strokeDasharray="8 6"
        />
      </svg>
    </div>
  );
}