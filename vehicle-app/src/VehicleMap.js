import React, {useEffect, useState, useRef} from "react";
import {MapContainer, TileLayer, Marker, Polyline} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import "./fixLeafletIcons";

const vehicleIcon = new L.Icon({
    iconUrl: "https://cdn-icons-png.flagicon.com/512/744/744465.png", iconSize:[40,40],
});

const VehicleMap = () => {
    const [route, setRoute] = useState([]);
    const [index, setIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [path, setPath] = useState([]);
    useEffect(() => {
        fetch("/dummy-route.json")
        .then(res => res.json())
        .then(data => setRoute(data));
    }, []);
    useEffect(() => {
        if (!isPlaying || route.length === 0) return;
        const interval = setInterval(() => {
            setIndex(i => {
                if (i < route.length - 1)
                {
                    setPath(prev => 
                    [
                        ...prev, [route[i].latitude, route[i].longitude]
                    ]
                    );
                    return i+1;
                } else{
                    clearInterval(interval);
                    return i;
                }
            });
        }, 1000);
        return () => clearInterval(interval);
    }, [isPlaying, route]);
    const current = route[index];
    return(
        <div>
            <MapContainer
            center={[17.385044, 78.486671]}
            zoom={16} style={{height: "100vh", width: "100%"}}
            >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
               {
                current && <Marker position={[current.latitude, current.longitude]}
                icon={vehicleIcon} />
               }
               {path.length > 0 && <Polyline positions={path} color="blue" />}
            </MapContainer>
            <div style={{position: "absolute" , top: 10, left:10}}>
           <button onClick={() => setIsPlaying(!isPlaying)}>
            {isPlaying ? "Pause" : "Play"}
           </button>
            </div>
        </div>
    );
};
export default VehicleMap;