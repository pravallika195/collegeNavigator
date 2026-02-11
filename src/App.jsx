import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./Components/Navbar";
import Campus from "./pages/Campus";
import Faculty from "./pages/Faculty";
import Labs from "./pages/Labs";
import NotFound from "./pages/NotFound";
import MapView from "./pages/MapView";
import "./App.css";

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/campus" element={<Campus />} />
        <Route path="/faculty" element={<Faculty />} />
        <Route path="/labs" element={<Labs />} />
        <Route path="/map" element={<MapView />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

export default App;
