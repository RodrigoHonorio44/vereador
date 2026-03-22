import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const AtuacaoPt = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      
      <main className="flex-grow pt-20">
        {/* Cabeçalho da Página */}
        <div className="bg-white py-12 border-b">
          <div className="container mx-auto px-4 text-center">
             <span className="bg-blue-600 text-white px-6 py-1.5 rounded-full text-[12px] font-black uppercase tracking-widest">
                Transparência e Trabalho
              </span>
              <h1 className="text-5xl font-black text-gray-900 uppercase italic tracking-tighter mt-6">
                Resumo de <span className="text-blue-600">Atuação</span>
              </h1>
              <p className="text-gray-500 mt-4 max-w-2xl mx-auto font-medium uppercase text-sm tracking-wide">
                Acompanhe em tempo real os indicadores do mandato atual na Câmara Municipal de Maricá.
              </p>
          </div>
        </div>

        {/* SEÇÃO DE MÉTRICAS (A imagem que você enviou) */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            
            {/* Cards Principais */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-xl flex flex-col items-center transition-transform hover:scale-105">
                <div className="text-7xl font-black text-gray-800 tracking-tighter">116</div>
                <div className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mt-4">Processos Protocolados</div>
              </div>

              <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-xl flex flex-col items-center transition-transform hover:scale-105 border-b-8 border-b-green-500">
                <div className="text-7xl font-black text-green-600 tracking-tighter">39</div>
                <div className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mt-4">Leis Aprovadas</div>
              </div>

              <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-xl flex flex-col items-center transition-transform hover:scale-105">
                <div className="text-7xl font-black text-blue-500 tracking-tighter">854</div>
                <div className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mt-4">Presença em Sessões</div>
              </div>
            </div>

            {/* Subtítulo Tipos de Proposição */}
            <div className="text-center mb-12">
              <h3 className="text-blue-600 font-black uppercase italic tracking-tighter text-2xl flex items-center justify-center gap-4">
                <span className="h-px w-12 bg-blue-600"></span>
                Totais por Tipo de Proposição
                <span className="h-px w-12 bg-blue-600"></span>
              </h3>
            </div>
            
            {/* Grid de Proposições */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-md text-center group hover:bg-blue-600 transition-colors">
                <p className="text-[10px] font-black text-gray-500 uppercase mb-4 group-hover:text-white">Projeto de Lei</p>
                <span className="bg-blue-600 text-white px-6 py-2 rounded-full text-lg font-black italic group-hover:bg-white group-hover:text-blue-600">42</span>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-md text-center group hover:bg-yellow-500 transition-colors">
                <p className="text-[10px] font-black text-gray-500 uppercase mb-4 group-hover:text-white">Indicação</p>
                <span className="bg-yellow-500 text-white px-6 py-2 rounded-full text-lg font-black italic group-hover:bg-white group-hover:text-yellow-500">31</span>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-md text-center group hover:bg-green-600 transition-colors">
                <p className="text-[10px] font-black text-gray-500 uppercase mb-4 group-hover:text-white">Requerimento</p>
                <span className="bg-green-600 text-white px-6 py-2 rounded-full text-lg font-black italic group-hover:bg-white group-hover:text-green-600">18</span>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-md text-center group hover:bg-cyan-500 transition-colors">
                <p className="text-[10px] font-black text-gray-500 uppercase mb-4 group-hover:text-white">Moção</p>
                <span className="bg-cyan-500 text-white px-6 py-2 rounded-full text-lg font-black italic group-hover:bg-white group-hover:text-cyan-500">12</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AtuacaoPt;