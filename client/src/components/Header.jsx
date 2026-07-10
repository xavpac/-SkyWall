export default function Header() {
  const time = new Date().toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20,
      }}
    >
      <div>
        <h1
          style={{
            margin: 0,
            color: "white",
            fontSize: 34,
          }}
        >
          ✈️ FlightWall
        </h1>

        <p
          style={{
            margin: 0,
            color: "#9eb4d8",
          }}
        >
          L'avion le plus intéressant autour de vous
        </p>
      </div>

      <div
        style={{
          color: "#58d68d",
          fontSize: 26,
          fontWeight: "bold",
        }}
      >
        {time}
      </div>
    </div>
  );
}