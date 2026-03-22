import React from 'react';
import { Link } from 'react-router-dom';

const CardsDinamicosHome = ({ noticias }) => {
  const agora = new Date();

  // Filtra cards que estão ativos E (não expiraram OU são fixos/sem data de expiração)
  const noticiasAtivas = noticias?.filter(item => {
    const estaAtivo = item.ativo === true;
    
    // Se expiraEm não existir ou for null, ele é considerado FIXO
    if (!item.expiraEm) return estaAtivo;

    // Se existir, converte o Timestamp do Firebase para Date e compara com agora
    const dataExpiracao = item.expiraEm.toDate();
    return estaAtivo && dataExpiracao >= agora;
  }) || [];

  if (noticiasAtivas.length === 0) return null;

  return (
    <section className="py-16 bg-gray-100 min-h-screen">
      <div className="container mx-auto px-4">
        
        {/* Cabeçalho da Seção - Estilo Portal de Notícias */}
        <div className="flex justify-between items-end mb-12 border-l-4 border-red-700 pl-4">
          <div>
            <h2 className="text-4xl font-black italic uppercase text-gray-900 leading-none">
              DESTAQUES DO <span className="text-red-700">MANDATO</span>
            </h2>
            <p className="text-gray-500 mt-2 font-medium uppercase tracking-widest text-xs">
              Acompanhe as últimas notícias de Maricá
            </p>
          </div>
        </div>

        {/* Grid de Notícias */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {noticiasAtivas.map((item) => (
            <Link 
              key={item.id} 
              to={`/noticia/${item.id}`} 
              className="bg-white group cursor-pointer rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all hover:-translate-y-2 border border-gray-200 flex flex-col h-full"
            >
              {/* Container da Imagem */}
              <div className="relative h-56 overflow-hidden bg-gray-200">
                <img 
                  src={item.imagemUrl} 
                  alt={item.titulo} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => { e.target.src = 'https://placehold.co/600x400?text=Imagem+Indisponivel'; }}
                />
                
                {/* Tags Dinâmicas: Prioriza exibir se é FIXO ou o formato */}
                <div className="absolute top-0 left-0 flex flex-col items-start">
                  {!item.expiraEm && (
                    <div className="bg-blue-600 text-white text-[9px] font-black px-3 py-1 uppercase shadow-md mb-1">
                      📌 Destaque Fixo
                    </div>
                  )}
                  <div className="bg-red-700 text-white text-[10px] font-black px-3 py-1 uppercase tracking-tighter shadow-md">
                    {item.formato === 'retrato' ? '📱 Mobile' : '🌅 Notícia'}
                  </div>
                </div>
              </div>
              
              {/* Conteúdo do Card */}
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="font-black text-gray-900 leading-tight mb-2 line-clamp-2 group-hover:text-red-700 transition-colors uppercase italic text-sm">
                  {item.titulo}
                </h3>
                
                {/* Rodapé do Card */}
                <div className="mt-auto pt-4 flex items-center text-red-700 font-black text-[10px] uppercase tracking-widest">
                  Ver matéria completa <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CardsDinamicosHome;