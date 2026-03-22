import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import fotoHadesh from '../assets/hadesh2.png'; // Certifique-se de que a foto está nesta pasta

const Contato = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <main className="flex-grow pt-24 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          
          {/* Cartão Estilo Identidade Parlamentar */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 mt-10">
            
            {/* Cabeçalho Azul do Cartão */}
            <div className="bg-[#1e3a5a] p-8 flex flex-col md:flex-row items-center gap-6">
              <div className="w-24 h-24 rounded-full border-4 border-white overflow-hidden shadow-lg bg-gray-200">
                <img 
                  src={fotoHadesh} 
                  alt="Vereador Hadesh" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center md:text-left">
                <h1 className="text-white text-2xl md:text-3xl font-bold leading-tight">
                  Luiz Felipe Santos de Oliveira
                </h1>
                <p className="text-blue-200 text-xs font-black uppercase tracking-[0.2em] mt-2">
                  Partido dos Trabalhadores - PT
                </p>
              </div>
            </div>

            {/* Corpo do Cartão - Informações Conforme Solicitado */}
            <div className="p-8 md:p-12">
              <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-10 border-l-4 border-red-700 pl-6">
                Hadesh começa na política na luta pela Educação, se organizando e ocupando escolas contra seu fechamento. Depois disso, passa a dedicar sua vida a essa luta.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                
                {/* Coluna de Contatos Diretos */}
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <span className="text-2xl">📱</span>
                    <div>
                      <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-1">Contato do Vereador:</p>
                      <p className="font-bold text-gray-900 text-xl">21 97230-23</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="text-2xl">📞</span>
                    <div>
                      <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-1">Assessoria de Gabinete:</p>
                      <p className="font-bold text-gray-900 text-lg">21 2637-2205 (220)</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="text-2xl">✉️</span>
                    <div>
                      <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-1">E-mail institucional:</p>
                      <p className="font-bold text-gray-900 break-all">vereadorhadesh@marica.rj.leg.br</p>
                    </div>
                  </div>
                </div>

                {/* Coluna de Endereço e Redes Sociais */}
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <span className="text-2xl">📍</span>
                    <div>
                      <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-1">Endereço da Câmara Municipal de Maricá:</p>
                      <p className="font-medium text-gray-700 leading-snug">Av. Nossa Sra. do Amparo, Nº 57 - Centro - Maricá - RJ, 24900-830</p>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-100 space-y-4">
                    <a href="https://marica.processolegislativo.com.br/areapublica/?Parlamentar/hadesh" target="_blank" rel="noreferrer" className="flex items-center gap-3 group">
                       <span className="text-blue-600 group-hover:scale-110 transition-transform">👤</span>
                       <span className="text-xs font-bold text-gray-500 uppercase group-hover:text-red-700">Perfil Parlamentar</span>
                    </a>
                    
                    <a href="https://www.facebook.com/Vereadorhadesh" target="_blank" rel="noreferrer" className="flex items-center gap-3 group">
                       <span className="text-blue-800 group-hover:scale-110 transition-transform">🔵</span>
                       <span className="text-xs font-bold text-gray-500 uppercase group-hover:text-red-700">Página do Facebook</span>
                    </a>

                    <a href="https://www.instagram.com/vereadorhadesh" target="_blank" rel="noreferrer" className="flex items-center gap-3 group">
                       <span className="text-pink-600 group-hover:scale-110 transition-transform">📸</span>
                       <span className="text-xs font-bold text-gray-500 uppercase group-hover:text-red-700">Página do Instagram</span>
                    </a>
                  </div>
                </div>

              </div>
              
              {/* QR Code de Compartilhamento */}
              <div className="mt-16 pt-10 border-t border-gray-100 flex flex-col items-center">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-4">Compartilhe usando o qr-code:</p>
                <div className="w-40 h-40 bg-white border-2 border-gray-100 rounded-3xl flex items-center justify-center shadow-inner">
                   <img 
                    src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://marica.processolegislativo.com.br/areapublica/?Parlamentar/hadesh" 
                    alt="QR Code"
                    className="w-[85%] h-[85%] grayscale"
                  />
                </div>
              </div>

            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contato;