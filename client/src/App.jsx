import { useEffect, useState } from "react";
import FlightCard from "./components/FlightCard";
import { aircrafts } from "./data";
import { getNearestAircraft } from "./flightBrain";

export default function App() {
  const [position, setPosition] = useState(null);
  const [aircraft, setAircraft] = useState(null);

  useEffect(() => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition((pos) => {
      const current = {
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
      };

      setPosition(current);

      const nearest = getNearestAircraft(current, aircrafts);
      setAircraft(nearest);
    });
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
      <FlightCard aircraft={aircraft} position={position} />
    </div>
  );
}