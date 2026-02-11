import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { useEffect, useRef ,useState} from "react";
import L from "leaflet";
import "leaflet-routing-machine";
import "./MapView.css";

const Routing = ({ userCoords, destCoords, setRouteInfo }) => {
  const map = useMap();
  const routingControlRef = useRef(null);

  useEffect(() => {
    if (!map ) return;

    if (routingControlRef.current) {
    map.removeControl(routingControlRef.current);
  }
  
    const control = L.Routing.control({
  waypoints: [],
  routeWhileDragging: false,
  addWaypoints: false,
  draggableWaypoints: false,
  createMarker: () => null
}).addTo(map);


    routingControlRef.current = control;
    control.on("routesfound", function (e) {
  const route = e.routes[0];

  setRouteInfo({
    distance: route.summary.totalDistance,
    time: route.summary.totalTime,
    instructions: route.instructions
  });
});

    return () => {
      map.removeControl(control);
    };
  }, [map]);

  useEffect(() => {
    if (!routingControlRef.current || !userCoords || !destCoords) return;

    routingControlRef.current.setWaypoints([
      L.latLng(userCoords[0], userCoords[1]),
      L.latLng(destCoords[0], destCoords[1]),
    ]);
  }, [userCoords, destCoords]);

  return null;
};

const MapView = ({ selectedLocation }) => {
  const [userLocation, setUserLocation] = useState(null);
  const [routeInfo, setRouteInfo] = useState(null);

  useEffect(() => {
    
  const watchId = navigator.geolocation.watchPosition(
    (position) => {
      setUserLocation([
        position.coords.latitude,
        position.coords.longitude,
      ]);
    },
    (err) => {
      console.log("Location access denied", err);
    },
    {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: 5000,
    }
  );

  return () => {
    navigator.geolocation.clearWatch(watchId);
  };
}, []);

  return (
    <>
    <MapContainer
      center={ selectedLocation
      ? selectedLocation.coords
      :[18.465556663319976, 83.66155048349384]}
      zoom={17}
      style={{ height: "100%", width: "100%" }}
    >

      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {selectedLocation && (
        <Marker position={selectedLocation.coords} draggable={false}>
          <Popup>{selectedLocation.name}</Popup>
        </Marker>
      )}

      {userLocation && (
        <Marker position={userLocation} draggable={false}>
          <Popup>You are here</Popup>
        </Marker>
      )}

      {selectedLocation && userLocation && (
        <Routing
          userCoords={userLocation}
          destCoords={selectedLocation.coords}
          setRouteInfo={setRouteInfo}
        />

      )}
    </MapContainer>
    {routeInfo && (
      <div className="route-info">
        <h3>Route Information</h3>
        <p><strong>Distance:</strong> {routeInfo.distance} meters</p>
        <p><strong>Estimated Time:</strong> {Math.round(routeInfo.time / 60)} minutes</p>
      </div>
    )}
    </>
  );
};

export default MapView;
