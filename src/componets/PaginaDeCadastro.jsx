import { Link } from "react-router-dom";
import { useState } from "react";
import Logo from "../LOGORPGLIFE.png";

function PaginaDeCadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleCadastro = (e) => {
    e.preventDefault();
    console.log("Nome:", nome);
    console.log("Email:", email);
    console.log("Senha:", senha);
    alert("Conta criada com sucesso!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-gray-200">
      <div className="bg-zinc-900 p-8 rounded-2xl border border-green-500/30 shadow-[0_0_40px_rgba(34,197,94,0.15)] w-full max-w-md">

        <div className="flex flex-col items-center mb-6">
          <img src={Logo} alt="Life RPG" className="w-20 mb-3" />
          <h2 className="text-2xl font-bold text-green-400">
            Criar conta
          </h2>
        </div>

        <form onSubmit={handleCadastro}>
          <div className="mb-4">
            <label className="block text-sm mb-1 text-gray-400">
              Nome
            </label>
            <input
              type="text"
              className="w-full px-4 py-2 rounded-xl bg-black border border-green-500/30 focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-200"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm mb-1 text-gray-400">
              Email
            </label>
            <input
              type="email"
              className="w-full px-4 py-2 rounded-xl bg-black border border-green-500/30 focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-200"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm mb-1 text-gray-400">
              Senha
            </label>
            <input
              type="password"
              className="w-full px-4 py-2 rounded-xl bg-black border border-green-500/30 focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-200"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-400 text-black font-semibold py-2 rounded-xl transition"
          >
            Criar conta
          </button>
        </form>

        <p className="text-center text-sm text-gray-400 mt-6">
          Já tem conta?{" "}
          <Link to="/login" className="text-green-400 hover:underline">
            Entrar
          </Link>
        </p>
      </div>
    </div>
  );
}

export default PaginaDeCadastro;
