import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

// Importando a foto da pasta assets
import fotoHadesh from '../assets/hadesh.jpg'; 

const BiografiaHadesh = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      
      <main className="flex-grow pt-20">
        {/* Seção de Destaque Superior */}
        <section className="bg-gray-50 py-16 border-b">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-12">
              {/* Foto Oficial Atualizada */}
              <div className="w-full md:w-1/3 flex justify-center">
                <div className="relative">
                  <div className="w-72 h-96 bg-gray-200 rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
                    <img 
                      src={fotoHadesh} 
                      alt="Vereador Hadesh" 
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    />
                  </div>
                  <div className="absolute -bottom-4 -right-4 bg-red-700 text-white p-4 rounded-lg shadow-xl">
                    <p className="text-[10px] font-black uppercase tracking-widest">Maricá / RJ</p>
                  </div>
                </div>
              </div>

              {/* Título e Resumo */}
              <div className="w-full md:w-2/3">
                <span className="text-red-700 font-black uppercase tracking-[0.3em] text-xs">Conheça nossa história</span>
                <h1 className="text-6xl font-black text-gray-900 uppercase italic tracking-tighter mt-2 leading-none">
                  Hadesh <br />
                  <span className="text-red-700">Vereador</span>
                </h1>
                <div className="h-2 w-24 bg-red-700 mt-6 mb-8"></div>
                <p className="text-xl text-gray-700 font-medium leading-relaxed italic border-l-4 border-gray-200 pl-6">
                  "Minha trajetória é marcada pela defesa intransigente dos direitos do povo de Maricá e pelo fortalecimento das políticas públicas que transformam vidas."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Conteúdo da Biografia */}
        <section className="py-20">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="prose prose-lg max-w-none text-gray-700 leading-loose">
              <h2 className="text-3xl font-black text-gray-900 uppercase italic mb-8 border-b-2 border-red-700 inline-block">
                Trajetória Política
              </h2>
              <p className="mb-6">
                Hadesh consolidou sua liderança política em Maricá através de anos de atuação direta nas comunidades, ouvindo as demandas da população e transformando necessidades em projetos de lei concretos.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 my-12">
                <div className="bg-gray-50 p-8 rounded-3xl border-l-8 border-red-700">
                  <h4 className="font-black text-gray-900 uppercase text-sm mb-2">Compromisso Social</h4>
                  <p className="text-sm">Focado na redução das desigualdades e no acesso universal à saúde e educação de qualidade para todos os maricaenses.</p>
                </div>
                <div className="bg-gray-50 p-8 rounded-3xl border-l-8 border-blue-700">
                  <h4 className="font-black text-gray-900 uppercase text-sm mb-2">Visão de Futuro</h4>
                  <p className="text-sm">Defensor do desenvolvimento sustentável de Maricá, unindo inovação tecnológica com justiça social.</p>
                </div>
              </div>

              <p className="mb-6">
                Como membro ativo do Partido dos Trabalhadores (PT), Hadesh defende um mandato participativo, onde o gabinete digital serve como uma ponte direta entre o cidadão e o poder legislativo.
              </p>

              <h2 className="text-3xl font-black text-gray-900 uppercase italic mt-16 mb-8 border-b-2 border-blue-700 inline-block">
                Valores e Bandeiras
              </h2>
              <ul className="list-none p-0 space-y-4">
                <li className="flex items-start gap-4">
                  <span className="bg-red-700 text-white font-bold px-2 py-1 rounded">01</span>
                  <span><strong>Defesa do SUS:</strong> Luta constante por mais recursos e melhor infraestrutura para a saúde municipal.</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="bg-red-700 text-white font-bold px-2 py-1 rounded">02</span>
                  <span><strong>Educação Integral:</strong> Apoio aos profissionais da educação e ampliação de vagas em creches e escolas.</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="bg-red-700 text-white font-bold px-2 py-1 rounded">03</span>
                  <span><strong>Transparência:</strong> Gestão aberta com prestação de contas rigorosa de cada ato parlamentar.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default BiografiaHadesh;