import Header from "./Header";
import LiveMap from "./LiveMap";
import LocationCard from "./LocationCard";

export default function FlightCard({ aircraft, position }) {
  if (!aircraft) {
    return (
      <div
        style={{
          background: "#182338",
          borderRadius: 25,
          padding: 40,
          color: "white",
          width: 520,
          textAlign: "center",
        }}
      >
        Recherche des avions...
      </div>
    );
  }

  return (
    <div
      style={{
        background: "#182338",
        borderRadius: 25,
        padding: 30,
        color: "white",
        width: 520,
        boxShadow: "0 20px 40px rgba(0,0,0,.35)",
      }}
    >
      <Header />

      <div
        style={{
          height: 220,
          background: "#24324d",
          borderRadius: 20,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: 70,
          marginBottom: 25,
        }}
      >
        ✈️
      </div>

      <h2
        style={{
          textAlign: "center",
          marginBottom: 5,
        }}
      >
        {aircraft.model}
      </h2>

      <p
        style={{
          color: "#8ec5ff",
          textAlign: "center",
          marginTop: 0,
          marginBottom: 20,
        }}
      >
        {aircraft.airline} • {aircraft.flight}
      </p>

      <hr
        style={{
          border: "1px solid #3b4f72",
          marginBottom: 20,
        }}
      />

      <div
        style={{
          lineHeight: 1.8,
          fontSize: 18,
        }}
      >
        <div>📍 <b>Distance :</b> {aircraft.distance} km</div>
        <div>🧭 <b>Direction :</b> {aircraft.direction}</div>
        <div>📈 <b>Altitude :</b> {aircraft.altitude} m</div>
        <div>🚀 <b>Vitesse :</b> {aircraft.speed} km/h</div>
        <div>🛫 <b>Départ :</b> {aircraft.departure || "-"}</div>
        <div>🛬 <b>Arrivée :</b> {aircraft.arrival || "-"}</div>
      </div>

      <div
        style={{
          marginTop: 25,
          textAlign: "center",
          color: "#00e676",
          fontWeight: "bold",
          fontSize: 22,
        }}
      >
        ⏱️ Passage estimé : {aircraft.eta}
      </div>

      <LiveMap
        aircraft={aircraft}
        position={position}
      />

      <LocationCard
        position={position}
      />
    </div>
  );
}