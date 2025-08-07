// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import PaginaDeLogin from './componets/PaginaDeLogin'
import Home from "./pages/Home";
import Players from "./pages/Players";
import Teams from "./pages/Teams";
import Navbar from "./componets/Navbar";
function App() {
  return (
    <Router>
      <div className="font-sans">
        <Navbar /> {/* Aqui ela aparece sempre */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/players" element={<Players />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/login" element={<PaginaDeLogin />} />
        </Routes>
      </div>
    </Router>
  );
}


export default App;
