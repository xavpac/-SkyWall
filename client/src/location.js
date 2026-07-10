export function getCurrentPosition() {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve({
        latitude: 46.307,
        longitude: 4.945,
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      () => {
        resolve({
          latitude: 46.307,
          longitude: 4.945,
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
      }
    );
  });
}