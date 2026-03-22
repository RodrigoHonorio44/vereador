import { useState, useEffect } from 'react'
import { db } from '../config/firebase'
import { collection, query, where, onSnapshot, orderBy, doc } from 'firebase/firestore'
import { useAuth } from '../context/AuthContext'
import { useNavigate, Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

function Home() {
  const { user, role } = useAuth()
  const navigate = useNavigate()
  
  const [banners, setBanners] = useState([])
  const [videosDinamicos, setVideosDinamicos] = useState([])
  const [videoSelecionado, setVideoSelecionado] = useState(null); 
  const [textosPortal, setTextosPortal] = useState({
    tituloHome: 'Destaques do Mandato',
    subtituloHome: 'Acompanhe o trabalho em Maricá'
  })

  useEffect(() => {
    const agora = new Date();

    // 1. ESCUTA TEXTOS CONFIGURÁVEIS
    const unsubConfig = onSnapshot(doc(db, "configuracoes", "portal"), (doc) => {
      if (doc.exists()) setTextosPortal(doc.data());
    });

    // 2. ESCUTA CARDS DE NOTÍCIAS (Com filtros de expiração)
    const qCards = query(
      collection(db, "cardsDinamicos"), 
      where("ativo", "==", true),
      orderBy("createdAt", "desc")
    )
    const unsubCards = onSnapshot(qCards, (snapshot) => {
      const lista = snapshot.docs
        .map(doc => ({ id: doc.id, ...doc.data() }))
        .filter(item => {
          if (item.fixo) return true;
          const dataExp = item.expiraEm || item.expira; 
          if (!dataExp) return true;
          const dataLimite = dataExp.toDate ? dataExp.toDate() : new Date(`${dataExp}T23:59:59`);
          return dataLimite >= agora;
        });
      setBanners(lista)
    })

    // 3. ESCUTA VÍDEOS DINÂMICOS (Com filtros de expiração)
    const qVideos = query(
      collection(db, "videos_dinamicos"), 
      where("ativo", "==", true),
      orderBy("createdAt", "desc")
    )
    const unsubVideos = onSnapshot(qVideos, (snapshot) => {
      const lista = snapshot.docs
        .map(doc => ({ id: doc.id, ...doc.data() }))
        .filter(item => {
          if (item.fixo) return true;
          const dataExp = item.expiraEm;
          if (!dataExp) return true;
          const dataLimite = new Date(`${dataExp}T23:59:59`);
          return dataLimite >= agora;
        });
      setVideosDinamicos(lista)
    })

    return () => {
      unsubConfig();
      unsubCards();
      unsubVideos();
    }
  }, [])

  const getYouTubeID = (url) => {
    if (!url || typeof url !== 'string') return null;
    const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[7].length === 11) ? match[7] : null;
  };

  const renderMidia = (item, isVideoSection = false) => {
    const url = item.videoUrl || item.imagemUrl;
    const videoId = getYouTubeID(url);

    if (videoId && isVideoSection) {
      return (
        <div className="w-full h-full relative group bg-black">
          {/* Player pequeno no Card */}
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&controls=1`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          
          {/* Botão para Expandir */}
          <button 
            onClick={(e) => {
              e.preventDefault();
              setVideoSelecionado(item);
            }}
            className="absolute bottom-4 right-4 z-30 bg-red-600/90 hover:bg-red-700 text-white px-3 py-2 rounded-xl shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center gap-2 text-[10px] font-black uppercase tracking-tighter border border-white/20"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
            Expandir
          </button>
        </div>
      );
    }

    return (
      <img 
        src={item.imagemUrl} 
        alt={item.titulo} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        onError={(e) => { e.target.src = 'https://placehold.co/600x400?text=Imagem+Indisponível'; }}
      />
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans flex flex-col overflow-x-hidden">
      <Header />

      {/* Barra Admin Persistente */}
      {user && role === 'admin' && (
        <div className="bg-red-800 text-white py-2 px-4 shadow-lg flex justify-between items-center z-50 sticky top-0">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            Modo Administrativo
          </div>
          <button onClick={() => navigate('/admin')} className="bg-white text-red-800 text-[9px] font-black px-4 py-1.5 rounded-lg hover:bg-gray-100 transition-all uppercase">
            Acessar Painel
          </button>
        </div>
      )}

      <main className="flex-grow">
        <header className="w-full bg-white border-b">
          <img src="/banner1.png" alt="Banner Mandato" className="w-full h-auto block" />
        </header>

        {/* SEÇÃO 1: NOTÍCIAS E DESTAQUES */}
        <section className="container mx-auto px-4 py-16 max-w-7xl">
          <div className="mb-12 border-l-4 border-red-700 pl-4">
            <h1 className="text-4xl font-black text-gray-900 uppercase italic tracking-tighter leading-none">
              {textosPortal.tituloHome.split(' ').slice(0, -1).join(' ')} <span className="text-red-700">{textosPortal.tituloHome.split(' ').slice(-1)}</span>
            </h1>
            <p className="text-gray-500 mt-2 font-medium uppercase tracking-[0.2em] text-[10px]">{textosPortal.subtituloHome}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {banners.map(item => (
              <Link key={item.id} to={`/noticia/${item.id}`} className="bg-white group rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all border border-gray-100 flex flex-col hover:-translate-y-1">
                <div className="relative h-56 overflow-hidden bg-gray-100">
                  {renderMidia(item)}
                  <div className="absolute top-2 left-2 flex flex-col gap-1">
                    {item.fixo && <div className="bg-blue-600 text-white text-[8px] font-black px-2 py-0.5 rounded uppercase shadow-md">📌 Fixo</div>}
                    <div className="bg-red-700 text-white text-[8px] font-black px-2 py-0.5 rounded uppercase shadow-md">{item.formato === 'retrato' ? 'Social' : 'Destaque'}</div>
                  </div>
                </div>
                <div className="p-5 flex-grow">
                  <h3 className="font-black text-gray-900 leading-tight uppercase italic text-sm line-clamp-2 group-hover:text-red-700 transition-colors">{item.titulo}</h3>
                  <div className="mt-4 text-red-700 font-black text-[9px] uppercase tracking-widest">Ver detalhes →</div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* SEÇÃO 2: VÍDEOS */}
        {videosDinamicos.length > 0 && (
          <section className="relative bg-[#0B1120] pb-24 pt-32 mt-10">
            <div className="absolute top-0 left-0 w-full overflow-hidden rotate-180 line-height-0">
              <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[80px] fill-gray-50">
                <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V46.29C41.89,65.11,131,82.94,232,73.52,272.23,69.77,298.66,60.66,321.39,56.44Z"></path>
              </svg>
            </div>

            <div className="container mx-auto px-4 max-w-7xl relative z-10">
              <div className="mb-12 border-l-4 border-red-600 pl-4">
                <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter">Mandato em <span className="text-red-600">Vídeo</span></h2>
                <p className="text-gray-400 text-[9px] font-bold uppercase tracking-widest mt-1">Clique no play para assistir ou em expandir para tela cheia</p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {videosDinamicos.map(video => (
                  <div key={video.id} className="group">
                    <div className="relative aspect-video rounded-[32px] overflow-hidden border border-gray-800 bg-black shadow-2xl transition-all duration-500 hover:border-red-600/30">
                      {renderMidia(video, true)}
                      {video.fixo && (
                        <div className="absolute top-4 left-4 bg-red-600 text-white text-[8px] font-black px-3 py-1 rounded-full uppercase tracking-widest z-20 pointer-events-none">Destaque</div>
                      )}
                    </div>
                    <div className="mt-5 px-2 text-center">
                      <h3 className="font-black text-white uppercase text-[11px] tracking-tight group-hover:text-red-500 transition-colors line-clamp-2">{video.titulo}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Modal para expansão */}
      {videoSelecionado && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-md animate-in fade-in" onClick={() => setVideoSelecionado(null)}></div>
          <div className="relative w-full max-w-5xl aspect-video bg-black rounded-[32px] overflow-hidden shadow-2xl border border-white/10 animate-in zoom-in">
            <button 
              onClick={() => setVideoSelecionado(null)}
              className="absolute top-5 right-5 z-20 bg-red-600 p-2 rounded-full text-white hover:scale-110 transition-transform shadow-xl"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${getYouTubeID(videoSelecionado.videoUrl || videoSelecionado.imagemUrl)}?autoplay=1&rel=0`}
              allow="autoplay; encrypted-media"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}

export default Home;