import { useEffect, useState } from "react";

export default function LocationCard() {
  const [location, setLocation] = useState("Recherche de votre position...");

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocation("Géolocalisation non disponible");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation(
          `${position.coords.latitude.toFixed(5)}, ${position.coords.longitude.toFixed(5)}`
        );
      },
      () => {
        setLocation("Position non autorisée");
      }
    );
  }, []);

  return (
    <div
      style={{
        marginTop: 20,
        padding: 15,
        background: "#24324d",
        borderRadius: 15,
      }}
    >
      <strong>📍 Votre position</strong>
      <div style={{ marginTop: 10 }}>{location}</div>
    </div>
  );
}