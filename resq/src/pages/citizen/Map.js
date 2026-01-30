import TopNav from '../../components/TopNav';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap
} from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine';
import { useState, useEffect } from 'react';

const userIcon = L.divIcon({
  html: '📍',
  className: '',
  iconSize: [35, 35]
});

const shelterIcon = L.divIcon({
  html: '🏠',
  className: '',
  iconSize: [35, 35]
});

function Routing({ from, to, setInfo }) {
  const map = useMap();

  useEffect(() => {
    if (!from || !to) return;

    const control = L.Routing.control({
      waypoints: [L.latLng(from), L.latLng(to)],
      lineOptions: {
        styles: [{ color: '#667eea', weight: 5, opacity: 0.8 }]
      },
      addWaypoints: false,
      draggableWaypoints: false,
      show: false,
      routeWhileDragging: true
    }).addTo(map);

    control.on('routesfound', (e) => {
      const route = e.routes[0];
      const distanceKm = (route.summary.totalDistance / 1000).toFixed(2);
      const timeMin = Math.round(route.summary.totalTime / 60);

      setInfo({
        distance: distanceKm,
        time: timeMin
      });
    });

    return () => {
      try {
        map.removeControl(control);
      } catch (e) {}
    };
  }, [from, to, map, setInfo]);

  return null;
}

export default function Map() {
  const [userLocation, setUserLocation] = useState([13.0827, 80.2707]);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [routeInfo, setRouteInfo] = useState(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((pos) => {
      setUserLocation([
        pos.coords.latitude,
        pos.coords.longitude
      ]);
    });
  }, []);

  const shelters = [
    { id: 1, name: 'Community Center A', pos: [13.09, 80.28], people: '60/120' },
    { id: 2, name: 'High School Gym', pos: [13.07, 80.25], people: '240/300' },
    { id: 3, name: 'Town Hall', pos: [13.085, 80.29], people: '30/80' }
  ];

  return (
    <div style={styles.page}>
      <TopNav title='Live Map' />

      {routeInfo && (
        <div style={styles.infoBox}>
          <div style={styles.infoDot}>📏</div>
          <div>
            <div style={styles.infoDistance}>{routeInfo.distance} km</div>
            <div style={styles.infoTime}>⏱ {routeInfo.time} mins</div>
          </div>
        </div>
      )}

      <MapContainer center={userLocation} zoom={13} style={styles.map}>
        <TileLayer
          attribution='&copy; OpenStreetMap'
          url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
        />

        <Marker position={userLocation} icon={userIcon}>
          <Popup>
            <div style={{ fontSize: 12 }}>
              <strong>Your Location</strong>
              <br />
              You are here
            </div>
          </Popup>
        </Marker>

        {shelters.map((s) => (
          <Marker key={s.id} position={s.pos} icon={shelterIcon}>
            <Popup>
              <div style={styles.popup}>
                <b>{s.name}</b>
                <br />
                <small>Capacity: {s.people}</small>
                <br />
                <button
                  style={styles.popupBtn}
                  onClick={() => setSelectedRoute(s.pos)}
                >
                  📍 Navigate
                </button>
              </div>
            </Popup>
          </Marker>
        ))}

        <Routing from={userLocation} to={selectedRoute} setInfo={setRouteInfo} />
      </MapContainer>

      <div style={styles.legend}>
        <div style={styles.legendItem}>
          <span style={styles.legendMarker}>📍</span> Your Location
        </div>
        <div style={styles.legendItem}>
          <span style={styles.legendMarker}>🏢</span> Shelters
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%)',
    position: 'relative',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  },
  map: {
    height: 'calc(100vh - 60px)',
    margin: 0,
    borderRadius: 0,
    overflow: 'hidden'
  },
  infoBox: {
    position: 'absolute',
    top: 80,
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 1000,
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '14px 24px',
    borderRadius: 12,
    fontSize: 14,
    fontWeight: 'bold',
    boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)',
    display: 'flex',
    gap: 12,
    alignItems: 'center'
  },
  infoDot: {
    fontSize: 24
  },
  infoDistance: {
    fontSize: 13,
    color: 'white',
    fontWeight: 700
  },
  infoTime: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 2
  },
  popup: {
    padding: '4px 0',
    fontSize: 12
  },
  popupBtn: {
    marginTop: 6,
    padding: '6px 10px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: 11,
    width: '100%'
  },
  legend: {
    position: 'fixed',
    bottom: 20,
    right: 20,
    background: 'white',
    padding: '12px 16px',
    borderRadius: 10,
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    zIndex: 999,
    fontSize: 12
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
    fontWeight: 500
  },
  legendMarker: {
    fontSize: 16
  }
};
