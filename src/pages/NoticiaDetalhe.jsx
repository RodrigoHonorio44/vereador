import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { db } from '../config/firebase';
import { doc, getDoc } from 'firebase/firestore';
import Header from '../components/Header';
import Footer from '../components/Footer';

const NoticiaDetalhe = () => {
  const { id } = useParams();
  const [noticia, setNoticia] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const buscarNoticia = async () => {
      setLoading(true);
      try {
        const docRef = doc(db, "cardsDinamicos", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setNoticia({ id: docSnap.id, ...docSnap.data() });
        }
      } catch (error) {
        console.error("Erro ao carregar matéria:", error);
      } finally {
        setLoading(false);
      }
    };

    buscarNoticia();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <Header />
        <div className="flex-grow flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-4 border-red-700 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Carregando...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!noticia) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <Header />
        <div className="flex-grow flex items-center justify-center p-6">
          <div className="text-center">
            <h2 className="text-4xl mb-4">⚠️</h2>
            <p className="text-lg font-black uppercase italic text-gray-800">Matéria não encontrada</p>
            <Link to="/" className="mt-6 inline-block bg-red-700 text-white px-8 py-3 rounded-full font-black uppercase text-[10px] tracking-widest hover:bg-gray-900 transition-all">
              Voltar ao Início
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      
      <main className="flex-grow pt-24 pb-20"> {/* pt-24 para compensar o header fixo */}
        <div className="max-w-4xl mx-auto px-6">
          {/* Navegação Interna */}
          <nav className="mb-12">
            <Link to="/" className="group inline-flex items-center text-red-700 font-black text-[10px] uppercase tracking-widest hover:text-black transition-colors">
              <span className="mr-2 group-hover:-translate-x-2 transition-transform">←</span> Voltar aos Destaques
            </Link>
          </nav>

          {/* Cabeçalho da Notícia */}
          <header className="mb-12">
            <h1 className="text-3xl md:text-5xl font-black text-gray-900 leading-[1.1] uppercase italic">
              {noticia.titulo}
            </h1>
            <div className="h-1.5 w-20 bg-red-700 mt-8 mb-4"></div>
            
            <div className="flex items-center gap-4 text-[9px] font-black uppercase tracking-widest text-gray-400">
              <span>📅 {noticia.createdAt?.toDate().toLocaleDateString('pt-BR')}</span>
              <span>•</span>
              <span>📍 MARICÁ / RJ</span>
              {!noticia.expiraEm && (
                <>
                  <span>•</span>
                  <span className="text-blue-600">📌 DESTAQUE FIXO</span>
                </>
              )}
            </div>
          </header>

          {/* Imagem Principal */}
          <figure className="mb-12 shadow-2xl rounded-[32px] overflow-hidden border border-gray-100 bg-gray-50">
            <img 
              src={noticia.imagemUrl} 
              alt={noticia.titulo} 
              className="w-full h-auto object-cover block"
              onError={(e) => { e.target.src = 'https://placehold.co/800x500?text=Imagem+Indisponivel'; }}
            />
          </figure>

          {/* Corpo do Texto */}
          <article className="max-w-none">
            <p className="text-lg md:text-xl text-gray-800 leading-relaxed whitespace-pre-line font-medium text-justify">
              {noticia.conteudo}
            </p>
          </article>

          {/* Rodapé da Matéria */}
          <footer className="mt-20 pt-10 border-t border-gray-100 flex flex-col items-center">
            <Link 
              to="/" 
              className="bg-gray-900 text-white font-black uppercase text-[10px] px-12 py-4 rounded-full hover:bg-red-700 transition-all shadow-xl active:scale-95 tracking-widest"
            >
              Voltar ao Início
            </Link>
          </footer>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NoticiaDetalhe;