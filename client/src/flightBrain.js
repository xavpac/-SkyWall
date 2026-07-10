export function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;

  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) *
      Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) ** 2;

  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

export function getNearestAircraft(position, aircrafts) {
  if (!position || aircrafts.length === 0) return null;

  let nearest = aircrafts[0];
  let minDistance = Infinity;

  aircrafts.forEach((plane) => {
    const distance = calculateDistance(
      position.latitude,
      position.longitude,
      plane.latitude,
      plane.longitude
    );

    if (distance < minDistance) {
      minDistance = distance;
      nearest = {
        ...plane,
        distance: distance.toFixed(1),
      };
    }
  });

  return nearest;
}