import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { datosGeoJSON } from './poligonos';

function App() {
  useEffect(() => {
    const map = L.map('mapa-contenedor').setView([20.5, -98.5], 7);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap'
    }).addTo(map);

    L.geoJSON(datosGeoJSON).addTo(map);

    return () => map.remove();
  }, []);

  return (
    <div>
      <h1>Mapa</h1>
      <div id="mapa-contenedor"></div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);