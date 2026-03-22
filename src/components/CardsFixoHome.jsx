import React from 'react';

// Importe suas imagens ou use os caminhos da pasta public
// Exemplo: import fotoSaude from '../assets/saude.jpg';

const CardsFixoHome = () => {
  const pilares = [
    {
      id: 1,
      titulo: "SAÚDE E BEM-ESTAR",
      descricao: "Fiscalização rigorosa nas unidades de saúde e busca por mais recursos para o atendimento em Maricá.",
      imagem: "https://images.unsplash.com/photo-1584432810601-6c7f27d2362b?q=80&w=400", // Substitua pelas fotos reais
      cor: "border-red-700"
    },
    {
      id: 2,
      titulo: "EDUCAÇÃO INFANTIL",
      descricao: "Compromisso com a valorização dos profissionais da educação e infraestrutura das escolas municipais.",
      imagem: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=400",
      cor: "border-blue-700"
    },
    {
      id: 3,
      titulo: "INFRAESTRUTURA URBANA",
      descricao: "Acompanhamento de obras de pavimentação, saneamento e iluminação pública em todos os bairros.",
      imagem: "https://images.unsplash.com/photo-1590644365607-1c5a519a7a37?q=80&w=400",
      cor: "border-gray-800"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-4xl font-black italic uppercase text-gray-900 leading-none">
            NOSSAS <span className="text-red-700">BANDEIRAS</span>
          </h2>
          <div className="h-2 w-24 bg-red-700 mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pilares.map((pilar) => (
            <div 
              key={pilar.id} 
              className={`bg-gray-50 rounded-2xl overflow-hidden shadow-xl border-t-8 ${pilar.cor} transition-all duration-300 hover:-translate-y-2`}
            >
              <div className="h-56 overflow-hidden">
                <img 
                  src={pilar.imagem} 
                  alt={pilar.titulo} 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold mb-3 uppercase tracking-tight text-gray-800">
                  {pilar.titulo}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {pilar.descricao}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CardsFixoHome;