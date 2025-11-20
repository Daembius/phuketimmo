import React, { useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { Icon, LatLngExpression } from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers
delete (Icon.Default.prototype as any)._getIconUrl;
Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

interface MapPickerProps {
  position: [number, number]; // [latitude, longitude]
  onPositionChange: (lat: number, lng: number) => void;
}

// Component to handle map clicks
const MapClickHandler: React.FC<{ onPositionChange: (lat: number, lng: number) => void }> = ({ onPositionChange }) => {
  useMapEvents({
    click: (e) => {
      onPositionChange(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
};

const MapPicker: React.FC<MapPickerProps> = ({ position, onPositionChange }) => {
  const [markerPosition, setMarkerPosition] = useState<LatLngExpression>(position);
  const markerRef = useRef<any>(null);

  const handlePositionChange = (lat: number, lng: number) => {
    const newPosition: LatLngExpression = [lat, lng];
    setMarkerPosition(newPosition);
    onPositionChange(lat, lng);
  };

  // Handle marker drag
  const handleMarkerDrag = () => {
    const marker = markerRef.current;
    if (marker != null) {
      const { lat, lng } = marker.getLatLng();
      handlePositionChange(lat, lng);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '10px', padding: '10px', backgroundColor: '#e3f2fd', borderRadius: '4px' }}>
        <p style={{ margin: 0, fontSize: '0.9rem' }}>
          <strong>💡 Astuce :</strong> Cliquez sur la carte pour placer la punaise, ou déplacez-la en la faisant glisser.
        </p>
      </div>
      
      <MapContainer
        center={position}
        zoom={13}
        style={{ height: '400px', width: '100%', borderRadius: '8px', border: '2px solid #ddd' }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <MapClickHandler onPositionChange={handlePositionChange} />
        
        <Marker
          position={markerPosition}
          draggable={true}
          eventHandlers={{
            dragend: handleMarkerDrag,
          }}
          ref={markerRef}
        />
      </MapContainer>

      <div style={{ 
        marginTop: '10px', 
        padding: '10px', 
        backgroundColor: '#f8f9fa', 
        borderRadius: '4px',
        fontSize: '0.9rem'
      }}>
        <strong>Position sélectionnée :</strong>
        <br />
        Latitude: {position[0].toFixed(6)} | Longitude: {position[1].toFixed(6)}
      </div>
    </div>
  );
};

export default MapPicker;
