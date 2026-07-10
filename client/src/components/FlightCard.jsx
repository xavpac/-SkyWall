import Header from "./Header";
import MiniMap from "./MiniMap";
import LocationCard from "./LocationCard";

export default function FlightCard() {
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
        Airbus A320
      </h2>

      <p
        style={{
          color: "#8ec5ff",
          textAlign: "center",
          marginTop: 0,
          marginBottom: 20,
        }}
      >
        Air France • AF7362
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
        <div>📍 <b>Distance :</b> 8,4 km</div>
        <div>🧭 <b>Direction :</b> Nord-Ouest</div>
        <div>📈 <b>Altitude :</b> 11 200 m</div>
        <div>🚀 <b>Vitesse :</b> 836 km/h</div>
        <div>🛫 <b>Départ :</b> Lyon</div>
        <div>🛬 <b>Arrivée :</b> Paris</div>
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
        ⏱️ Passage estimé : 2 min 14
      </div>

      <MiniMap />

      <LocationCard />
    </div>
  );
}