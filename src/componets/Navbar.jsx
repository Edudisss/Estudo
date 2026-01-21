// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import Logo from "../LOGORPGLIFE.png";

export default function Navbar() {
  return (
    <nav className="bg-black border-b border-lime-400/20 fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* LOGO */}
        <div className="flex items-center">
          <img src={Logo} alt="OrangeBall Logo" className="h-10 mr-3" />
          <span className="text-2xl font-bold text-green-400 tracking-wide">
            LIFE RPG
          </span>
        </div>

        {/* LINKS */}
        <div className="flex items-center space-x-6">
          <Link
            to="/home"
            className="text-gray-300 hover:text-lime-400 transition font-medium"
          >
            Home
          </Link>

          <Link
            to="/statistics"
            className="text-gray-300 hover:text-lime-400 transition font-medium"
          >
            Estatísticas
          </Link>

          <Link
            to="/players"
            className="text-gray-300 hover:text-lime-400 transition font-medium"
          >
            Jogadores
          </Link>

          {/* BOTÃO LOGIN */}
          <Link
            to="/login"
            className="border border-lime-400/40 px-4 py-2 rounded-md text-gray-200 hover:text-lime-400 hover:border-lime-400 transition"
          >
            Entrar
          </Link>

          {/* BOTÃO CRIAR CONTA */}
          <Link
            to="/register"
            className="bg-lime-400 text-black px-4 py-2 rounded-md font-semibold hover:bg-lime-300 transition"
          >
            Criar Conta
          </Link>
        </div>
      </div>
    </nav>
  );
}
