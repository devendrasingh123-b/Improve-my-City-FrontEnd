import {
  MapContainer,
  TileLayer,
  Marker,
  GeoJSON,
  useMapEvents,
  useMap,
} from "react-leaflet";
import { useEffect } from "react";
import L from "leaflet";
import { cityBoundaries } from "../utils/cityBoundaries";

/* =========================
   USER CURRENT LOCATION
   ========================= */
const LocateUser = () => {
  const map = useMap();

  useEffect(() => {
    map.locate({ setView: true, maxZoom: 14 });

    map.on("locationerror", () => {
      console.log("User denied location access");
    });
  }, [map]);

  return null;
};

/* =========================
   MAIN MAP COMPONENT
   ========================= */
const IssueMap = ({ marker, setMarker }) => {
  const CITY = "Delhi"; // 🔴 CHANGE CITY HERE ONLY
  const boundary = cityBoundaries[CITY];

  console.log(marker)

  // 🔒 CHECK LOCATION INSIDE DELHI
  const isInsideCity = (latlng) => {
    const layer = L.geoJSON(boundary);
    return layer.getBounds().contains(latlng);
  };

  /* =========================
     MAP CLICK HANDLER
     ========================= */
  const MapClickHandler = () => {
    useMapEvents({
      click(e) {
        if (!isInsideCity(e.latlng)) {
          alert("❌ Please select location inside Delhi only");
          return;
        }

        setMarker({
          lat: e.latlng.lat,
          lng: e.latlng.lng,
        });
      },
    });
    return null;
  };

  return (
    <MapContainer
      center={[28.6139, 77.209]} // Delhi center
      zoom={12}
      style={{ height: "400px", width: "100%", borderRadius: "10px" }}
    >
      {/* 🧭 Auto locate user */}
      <LocateUser />

      {/* 🌍 OpenStreetMap tiles */}
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {/* 🔴 Delhi Boundary */}
      <GeoJSON
        data={boundary}
        style={{
          color: "red",
          weight: 2,
          fillOpacity: 0.1,
        }}
      />

      <MapClickHandler />

      {/* 📍 Marker */}
      {marker && <Marker position={[marker.lat, marker.lng]} />}
    </MapContainer>
  );
};

export default IssueMap;
