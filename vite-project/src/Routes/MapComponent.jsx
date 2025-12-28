
import React, { useState } from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

const MapComponent = () => {
  const [center, setCenter] = useState({
    lat: 28.6139,
    lng: 77.2090
  });
  const [address, setAddress] = useState("");

  const mapContainerStyle = {
    width: '100%',
    height: '500px'
  };

  // ✅ Address se coordinates nikalo
  const searchLocation = async () => {
    const geocoder = new window.google.maps.Geocoder();
    
    geocoder.geocode({ address: address }, (results, status) => {
      if (status === 'OK') {
        const location = {
          lat: results[0].geometry.location.lat(),
          lng: results[0].geometry.location.lng()
        };
        setCenter(location);
        console.log("Found location:", location);
      } else {
        alert('Location not found!');
      }
    });
  };

  return (
    <div>
    
      <LoadScript googleMapsApiKey="AIzaSyDLqd2yxXJGVVD60K8r4hKEJnfmiKcZSD4">
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          center={center}
          zoom={12}
        >
          <Marker position={center} />
        </GoogleMap>
      </LoadScript>
    </div>
  );
};

 export default MapComponent;
