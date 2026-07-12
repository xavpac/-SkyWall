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

function headingToDirection(heading) {
  if (heading >= 337.5 || heading < 22.5) return "Nord";
  if (heading < 67.5) return "Nord-Est";
  if (heading < 112.5) return "Est";
  if (heading < 157.5) return "Sud-Est";
  if (heading < 202.5) return "Sud";
  if (heading < 247.5) return "Sud-Ouest";
  if (heading < 292.5) return "Ouest";
  return "Nord-Ouest";
}

function calculateETA(distanceKm, speedKmh) {
  const minutes = (distanceKm / speedKmh) * 60;

  if (!isFinite(minutes) || minutes <= 0) return "--";

  const min = Math.floor(minutes);
  const sec = Math.round((minutes - min) * 60);

  return `${min} min ${sec} s`;
}

export function getNearestAircraft(position, aircrafts) {
  if (!position || aircrafts.length === 0) return null;

  let nearest = null;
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
        direction: headingToDirection(plane.heading),
        eta: calculateETA(distance, plane.speed),
      };
    }
  });

  return nearest;
}