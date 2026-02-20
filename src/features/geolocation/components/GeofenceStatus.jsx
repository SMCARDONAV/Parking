import { useEffect, useState } from "react";
import { useGeolocation } from "../hooks/useGeolocation";
import { evaluateGeofences } from "../services/geofenceService";
import { geofences } from "../../../config/geofences";

export default function GeofenceStatus() {
  const { position, error } = useGeolocation();
  const [previousState, setPreviousState] = useState({});
  const [lastEvent, setLastEvent] = useState(null);

  useEffect(() => {
    if (!position) return;

    const event = evaluateGeofences(
      position,
      geofences,
      previousState
    );

    if (event) {
      setLastEvent(event);
      setPreviousState(prev => ({
        ...prev,
        [event.fenceId]: event.type === "ENTRADA"
      }));
    }
  }, [position]);

  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Estado Geocerca</h2>
      {position && (
        <p>
          Lat: {position.latitude.toFixed(5)} | Lng: {position.longitude.toFixed(5)}
        </p>
      )}
      {lastEvent && (
        <p>
          Último evento: {lastEvent.type} en {lastEvent.fenceId}
        </p>
      )}
    </div>
  );
}