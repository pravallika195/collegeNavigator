import { useState } from "react";
import MapView from "../pages/MapView";
import "./Campus.css";

const Campus = () => {
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [showMap, setShowMap] = useState(false);
  const [openCategory, setOpenCategory] = useState("");

  const campusData = {
    "Academic Blocks": [{id:1,
      name:"CSE Block",
      coords: [18.465556663319976, 83.66155048349384]
    },
    {
      id:2,
      name:"IT Block/Admin Block",
      coords:[18.46493662459343, 83.66037644125065]
    },
    { id:3,name:"AIML Block",
      coords:[18.464890383397858, 83.65954767417827]
    },
    {
      id:4,
      name:"AIDS Block",
      coords:[18.46396767895187, 83.65981427288162]
    },
    {
      id:5,
      name:"ECE Block",
      coords:[18.46396767895187, 83.65981427288162]
    },{
      id:6,
      name:"ME Block",
      coords:[18.464871300620477, 83.65950670054582]
    },{
      id:7,
      name:"CE Block",
      coords:[18.46526103717138, 83.65956586478143]
    },{
      id:8,
      name:"EEE Block",
      coords:[18.46484414218982, 83.6595070483414]
    }],
    "Hostels": [{name:"Girls Hostel", id:9},{name:"Boys Hostel", id:10}],
    "Sports & Grounds": [{name:"Sports Arena", id:11},{name:"Cricket Ground", id:12},{name:"Football Ground", id:13},{name:"Basketball Court", id:14}],
    "Other Facilities": [{name:"Library", id:15},{name:"Canteen", id:16},{name:"Auditorium", id:17},{name:"Community Radio", id:18},{name:"Parking Area", id:19}]
  };

  return (
    <div className="campus-container">

      {/* SIDEBAR */}

      <div className="campus-sidebar">
        {Object.keys(campusData).map((category) => (
          <div key={category} className="campus-category">

            {/* Category Title */}
            <div
              className="category-title"
              onClick={() =>
                setOpenCategory(openCategory === category ? "" : category)
              }
            >
              {category}
            </div>

            {/* Dropdown Items */}
            
              <ul className="category-list">
                {campusData[category].map((place) => (
                  <li
                    key={place.id}
                    onClick={() => {setSelectedPlace(place);
                      setShowMap();
                    }}
                  >
                    {place.name}
                  </li>
                ))}
              </ul>
            

          </div>
        ))}
      </div>
       { /* {location && (
        <Marker position={location.coords}>
          <Popup>{location.name}</Popup>
        </Marker>
      )} this is used when we need top-down feature*/ }
      {/* DISPLAY */}
     <div className="campus-display">

  {!selectedPlace && (
    <div className="campus-placeholder">
      <h2>Welcome to the Campus Map</h2>
      <p>Select a location from the sidebar to view details.</p>
    </div>
  )}

  {selectedPlace && !showMap && (
    <div className="place-details">
      <h2>{selectedPlace.name}</h2>

      <p><strong>Location ID:</strong> {selectedPlace.id}</p>

      <button
        className="direction-btn"
        onClick={() => setShowMap(true)}
      >
        Get Directions
      </button>
    </div>
  )}

  {selectedPlace && showMap && (
    <MapView selectedLocation={selectedPlace} />
  )}

</div>


    </div>
  );
};

export default Campus;
