import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import * as L from "leaflet";

const homeIcon = new L.DivIcon({
  html: "🏠",
  className: "",
  iconSize: [30, 30],
});

const planeIcon = new L.DivIcon({
  html: "✈️",
  className: "",
  iconSize: [30, 30],
});

export default function LiveMap({ position, aircraft }) {
  if (!position || !aircraft) return null;

  const user = [position.latitude, position.longitude];
  const plane = [aircraft.latitude, aircraft.longitude];

  return (
    <div
      style={{
        marginTop: 25,
        borderRadius: 18,
        overflow: "hidden",
      }}
    >
      <MapContainer
        center={user}
        zoom={10}
        style={{
          height: 260,
          width: "100%",
        }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={user} icon={homeIcon} />
        <Marker position={plane} icon={planeIcon} />

        <Polyline
          positions={[user, plane]}
          pathOptions={{
            color: "#38bdf8",
            weight: 3,
            dashArray: "8,8",
          }}
        />
      </MapContainer>
    </div>
  );
}