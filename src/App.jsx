// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import PaginaDeLogin from './componets/PaginaDeLogin'
import Home from "./pages/Home";
import Players from "./pages/Players";
import Teams from "./pages/Teams";
import Navbar from "./componets/Navbar";
import PaginaDeCadastro from "./componets/PaginaDeCadastro";
function App() {
  return (
    <Router>
      <div className="font-sans">
        <Navbar /> {}
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/players" element={<Players />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/login" element={<PaginaDeLogin />} />
          <Route path="/register" element={<PaginaDeCadastro />} />
        </Routes>
      </div>
    </Router>
  );
}


export default App;
