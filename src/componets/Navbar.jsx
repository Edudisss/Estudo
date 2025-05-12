// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import logo from "../assets/orangeball-logo.png"; // salve o logo aqui

function Navbar() {
  return (
    <div className="relative bg-orange-400 text-black">
      <div className="flex justify-between items-center px-8 py-4">
        <div className="flex space-x-8 font-bold text-lg">
          <Link to="/">INICIO</Link>
          <Link to="/players">JOGADORES</Link>
          <Link to="/teams">TIMES</Link>
        </div>
        <div>
          <img src={logo} alt="OrangeBall Logo" className="h-12" />
        </div>
      </div>
      {/* WAVE */}
      <svg
        className="absolute bottom-0 left-0 w-full"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
      >
        <path
          d="M0,0 C360,100 1080,0 1440,100 L1440,0 L0,0 Z"
          fill="#fbbf24"
        />
      </svg>
    </div>
  );
}

export default Navbar;
