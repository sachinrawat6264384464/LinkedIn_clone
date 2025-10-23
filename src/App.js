import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Pro from "./components/Profile_view";
import Pro2 from "./components/GG";


function App() {
  const location = useLocation();

  const showNavbar = location.pathname !== "/Pro2";
  const showHome = location.pathname === "/" || location.pathname === "/pro";

  return (
    <>
      {showNavbar && <Navbar />}
      {showHome && <Home />}

      <Routes>
        {/* Overlay profile only for /pro */}
        <Route path="/pro" element={<div className="overlay"><Pro /></div>} />

        {/* Pro2 page without overlay */}
        <Route path="/Pro2" element={<Pro2 />} />

      
      </Routes>
    </>
  );
}

export default App;
