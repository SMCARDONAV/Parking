import GeofenceStatus from "../features/geolocation/components/GeofenceStatus";

export default function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Parking Geofence System</h1>
      <GeofenceStatus />
    </div>
  );
}