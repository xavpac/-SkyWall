import { useEffect, useState } from "react";
import FlightCard from "./components/FlightCard";
import { getNearestAircraft } from "./flightBrain";

export default function App() {
  const [position, setPosition] = useState(null);
  const [aircraft, setAircraft] = useState(null);

  useEffect(() => {

    async function refreshAircraft() {

      if (!navigator.geolocation) return;

      navigator.geolocation.getCurrentPosition(async (pos) => {

        const current = {
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        };

        setPosition(current);

        try {

          const response = await fetch("http://localhost:3001/api/flights");
          const data = await response.json();

          const aircrafts = data.states
            .filter(
              (a) =>
                a[5] &&
                a[6] &&
                a[9] &&
                a[13]
            )
            .map((a) => ({
              flight: a[1]?.trim() || "Inconnu",
              airline: a[2] || "Inconnue",
              model: "Avion",
              latitude: a[6],
              longitude: a[5],
              altitude: Math.round(a[13]),
              speed: Math.round((a[9] || 0) * 3.6),
              heading: a[10] || 0,
              departure: "-",
              arrival: "-",
            }));

          const nearest = getNearestAircraft(current, aircrafts);

          setAircraft({
            ...nearest,
            lastUpdate: new Date().toLocaleTimeString("fr-FR"),
          });

        } catch (e) {
          console.error(e);
        }

      });

    }

    refreshAircraft();

    const timer = setInterval(refreshAircraft, 5000);

    return () => clearInterval(timer);

  }, []);

  return (
    <div
      style={{
        background: "linear-gradient(180deg,#08111f,#14243d)",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 30,
      }}
    >
      <FlightCard
        aircraft={aircraft}
        position={position}
      />
    </div>
  );
}