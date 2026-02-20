import { getDistance } from "../../../shared/utils/distance";

export function evaluateGeofences(position, geofences, previousState) {
  const { latitude, longitude } = position;

  let detectedEvent = null;

  geofences.forEach(fence => {
    const distance = getDistance(
      latitude,
      longitude,
      fence.lat,
      fence.lng
    );

    const inside = distance <= fence.radius;

    if (previousState[fence.id] !== inside) {
      detectedEvent = {
        fenceId: fence.id,
        type: inside ? "ENTRADA" : "SALIDA",
        timestamp: new Date()
      };
    }
  });

  return detectedEvent;
}