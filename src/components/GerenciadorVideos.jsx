import React, { useState } from 'react';
import { db } from '../config/firebase';
import { collection, addDoc, serverTimestamp, deleteDoc, doc } from 'firebase/firestore';
import { toast } from 'react-hot-toast';
import MediaHandler from './MediaHandler';

const GerenciadorVideos = ({ videos }) => {
  const [novoVideo, setNovoVideo] = useState({
    titulo: '',
    videoUrl: '',
    imagemUrl: '',
    expiraEm: '',
    fixo: true,
    ativo: true
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!novoVideo.videoUrl) return toast.error("Insira a URL do vídeo!");

    let finalImagemUrl = novoVideo.imagemUrl;

    // Se a capa estiver vazia, tenta pegar a do YouTube automaticamente
    if (!finalImagemUrl) {
      const url = novoVideo.videoUrl;
      if (url.includes("youtube.com") || url.includes("youtu.be")) {
        const videoId = url.split('v=')[1]?.split('&')[0] || url.split('/').pop();
        // Usamos hqdefault para garantir que quase todos os vídeos tenham essa versão
        finalImagemUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
      } else {
        return toast.error("Para arquivos MP4, você precisa inserir uma URL de capa manualmente.");
      }
    }

    try {
      await addDoc(collection(db, "videos_dinamicos"), {
        ...novoVideo,
        titulo: novoVideo.titulo.toLowerCase(),
        imagemUrl: finalImagemUrl,
        expiraEm: novoVideo.fixo ? null : novoVideo.expiraEm,
        createdAt: serverTimestamp(),
      });
      
      toast.success("Vídeo publicado!");
      setNovoVideo({ titulo: '', videoUrl: '', imagemUrl: '', expiraEm: '', fixo: true, ativo: true });
    } catch (error) {
      console.error(error);
      toast.error("Erro de permissão no banco de dados");
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-[30px] shadow-xl border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2 flex items-center gap-2 mb-2">
          <span className="w-2 h-2 bg-red-700 rounded-full"></span>
          <h4 className="text-[10px] font-black uppercase text-gray-400 tracking-[0.3em]">Gerador de Conteúdo Audiovisual</h4>
        </div>

        <input 
          type="text" placeholder="TÍTULO DO VÍDEO" required
          className="md:col-span-2 p-4 bg-gray-50 rounded-2xl border-none text-gray-800 text-xs font-bold focus:ring-2 focus:ring-red-700 uppercase"
          value={novoVideo.titulo} onChange={e => setNovoVideo({...novoVideo, titulo: e.target.value})}
        />

        <input 
          type="text" placeholder="URL DO VÍDEO (YOUTUBE OU MP4)" required
          className="p-4 bg-gray-50 rounded-2xl border-none text-gray-800 text-xs focus:ring-2 focus:ring-red-700"
          value={novoVideo.videoUrl} onChange={e => setNovoVideo({...novoVideo, videoUrl: e.target.value})}
        />

        {/* Removido o 'required' para permitir capa automática */}
        <input 
          type="text" placeholder="URL DA CAPA (OPCIONAL PARA YOUTUBE)"
          className="p-4 bg-gray-50 rounded-2xl border-none text-gray-800 text-xs focus:ring-2 focus:ring-red-700"
          value={novoVideo.imagemUrl} onChange={e => setNovoVideo({...novoVideo, imagemUrl: e.target.value})}
        />

        <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl">
          <label className="flex items-center gap-2 cursor-pointer">
            <input 
              type="checkbox" 
              className="w-4 h-4 text-red-700 rounded border-gray-300 focus:ring-red-700"
              checked={novoVideo.fixo}
              onChange={e => setNovoVideo({...novoVideo, fixo: e.target.checked})}
            />
            <span className="text-[10px] font-black uppercase text-gray-600">Fixar no Topo</span>
          </label>

          {!novoVideo.fixo && (
            <input 
              type="date"
              className="flex-grow bg-transparent border-none text-xs text-gray-700 focus:ring-0"
              value={novoVideo.expiraEm} onChange={e => setNovoVideo({...novoVideo, expiraEm: e.target.value})}
            />
          )}
        </div>

        <button type="submit" className="bg-red-700 text-white font-black uppercase py-4 rounded-2xl hover:bg-red-800 transition-all text-[10px] tracking-widest shadow-lg">
          Publicar Vídeo Dinâmico
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {videos.map(video => (
          <div key={video.id} className="bg-white p-2 rounded-3xl shadow-md border border-gray-100 group relative">
             <div className="relative h-32 rounded-2xl overflow-hidden">
                <MediaHandler url={video.imagemUrl} className="w-full h-full" />
                {video.fixo && (
                  <div className="absolute top-2 left-2 bg-red-700 text-white text-[8px] font-black px-2 py-1 rounded-full uppercase tracking-tighter shadow-lg">
                    📌 Fixo
                  </div>
                )}
             </div>
             <div className="p-3">
                <p className="text-[10px] font-black text-gray-900 uppercase truncate">{video.titulo}</p>
                <div className="flex justify-between items-center mt-2">
                   <span className="text-[8px] font-bold text-gray-400 uppercase">
                     {video.fixo ? 'Permanente' : `Até: ${video.expiraEm}`}
                   </span>
                   <button 
                    onClick={() => deleteDoc(doc(db, "videos_dinamicos", video.id))}
                    className="text-gray-300 hover:text-red-700 transition-colors"
                   >
                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                   </button>
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GerenciadorVideos;