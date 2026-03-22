import React from 'react';
import { Link } from 'react-router-dom';
import MediaHandler from './MediaHandler';

const CardVideo = ({ noticia }) => {
  return (
    <Link 
      to={`/noticia/${noticia.id}`} 
      className="bg-white group rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all border border-gray-100 flex flex-col h-full"
    >
      <div className="relative h-48 overflow-hidden bg-black">
        <MediaHandler 
          url={noticia.videoUrl || noticia.imagemUrl} 
          titulo={noticia.titulo}
          className="w-full h-full opacity-80 group-hover:opacity-100 transition-opacity"
          autoPlay={true} 
        />
        
        {/* Ícone de Play centralizado */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-red-700/90 text-white p-3 rounded-full shadow-xl transform group-hover:scale-110 transition-transform">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168l6 3.5a1 1 0 010 1.704l-6 3.5A1 1 0 018 15V8a1 1 0 011.555-.832z" />
            </svg>
          </div>
        </div>

        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white text-[9px] font-black px-2 py-1 rounded uppercase tracking-widest">
          Vídeo
        </div>
      </div>

      <div className="p-4 flex-grow">
        <h3 className="font-bold text-gray-900 leading-tight uppercase text-xs line-clamp-2 group-hover:text-red-700 transition-colors">
          {noticia.titulo}
        </h3>
      </div>
    </Link>
  );
};

export default CardVideo;