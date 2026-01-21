// src/pages/Home.jsx
import React from "react";

export default function Home() {
  return (
    <div className="font-sans bg-black text-gray-200 min-h-screen">
      {/* HERO */}
      <section className="relative bg-gradient-to-b from-black via-zinc-900 to-black text-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-10 pt-32 pb-20 text-center">
          <h1 className="text-6xl font-extrabold mb-6 text-green-400 tracking-wide">
            LIFE RPG penis
          </h1>

          <p className="text-2xl text-gray-400 max-w-3xl mx-auto mb-10">
            Transforme sua vida real em um RPG.
            Evolua hábitos, complete missões, ganhe XP e suba de nível todos os dias.
          </p>

          <div className="flex justify-center gap-4">
            <button className="bg-green-500 text-black font-semibold px-8 py-3 rounded-xl hover:bg-green-400 transition">
              Começar agora
            </button>
            <button className="border border-green-500 text-green-400 px-8 py-3 rounded-xl hover:bg-green-500/10 transition">
              Ver como funciona
            </button>
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="bg-black py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-14 text-green-400">
            Como funciona
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              title="Crie hábitos"
              text="Defina hábitos diários como treino, estudo, leitura ou foco. Você escolhe as missões."
              icon="📌"
            />
            <FeatureCard
              title="Ganhe XP e moedas"
              text="Complete hábitos, mantenha streaks e ganhe recompensas dentro do sistema."
              icon="⚡"
            />
            <FeatureCard
              title="Suba de nível"
              text="Evolua seu personagem, acompanhe estatísticas e veja sua progressão ao longo do tempo."
              icon="🏆"
            />
          </div>
        </div>
      </section>

      {/* DIFERENCIAL */}
      <section className="bg-zinc-900 py-20 border-t border-green-500/10">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6 text-green-400">
            Sua vida, como um jogo
          </h2>

          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Nada de motivação vazia.
            Aqui, disciplina vira XP, constância vira streak
            e evolução é visível, mensurável e viciante.
          </p>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-black py-24">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6 text-green-400">
            Pronto para evoluir?
          </h2>

          <p className="text-lg text-gray-400 mb-10">
            Comece hoje e transforme sua rotina em progresso real.
          </p>

          <button className="bg-green-500 text-black font-semibold px-10 py-4 rounded-2xl hover:bg-green-400 transition">
            Criar minha conta
          </button>
        </div>
      </section>
    </div>
  );
}

/* COMPONENTE AUXILIAR */
function FeatureCard({ title, text, icon }) {
  return (
    <div className="bg-zinc-900 border border-green-500/30 rounded-2xl p-8 text-center hover:scale-105 hover:shadow-[0_0_30px_rgba(34,197,94,0.25)] transition">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-2xl font-bold mb-3 text-green-400">
        {title}
      </h3>
      <p className="text-gray-400">
        {text}
      </p>
    </div>
  );
}

