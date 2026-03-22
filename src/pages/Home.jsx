import { useState, useEffect } from 'react'
import { db } from '../config/firebase'
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore'
import { useAuth } from '../context/AuthContext'
import { useNavigate, Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

function Home() {
  const { user, role } = useAuth()
  const navigate = useNavigate()
  
  const [banners, setBanners] = useState([])

  useEffect(() => {
    // Sincronização com a coleção 'cardsDinamicos'
    const q = query(
      collection(db, "cardsDinamicos"), 
      where("ativo", "==", true),
      orderBy("createdAt", "desc")
    )

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const agora = new Date();
      const lista = snapshot.docs
        .map(doc => ({ id: doc.id, ...doc.data() }))
        .filter(item => {
          // LÓGICA DE EXPIRAÇÃO ATUALIZADA:
          // Se não houver data de expiração (item.expiraEm), o card é FIXO (retorna true)
          const dataExp = item.expiraEm || item.expira; 
          if (!dataExp) return true;

          // Se houver data, verifica se ainda é válida
          const dataLimite = dataExp.toDate ? dataExp.toDate() : new Date(dataExp);
          return dataLimite >= agora;
        });
      
      setBanners(lista)
    }, (error) => {
      console.error("Erro ao carregar destaques:", error)
    })

    return () => unsubscribe()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans flex flex-col">
      <Header />

      {/* Barra de Atalho Administrativo */}
      {user && role === 'admin' && (
        <div className="bg-red-800 text-white py-2 px-4 shadow-lg flex justify-between items-center z-50">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            Modo Administrativo Ativo
          </div>
          <button 
            onClick={() => navigate('/admin')}
            className="bg-white text-red-800 text-[10px] font-black px-4 py-1.5 rounded-lg hover:bg-gray-100 transition-all uppercase"
          >
            Acessar Painel
          </button>
        </div>
      )}

      <main className="flex-grow">
        <header id="inicio" className="w-full bg-white border-b shadow-sm">
          <div className="w-full">
            <img src="/banner1.png" alt="Banner Mandato" className="w-full h-auto block" />
          </div>
        </header>

        <section className="container mx-auto px-4 py-16 max-w-7xl">
          <div className="mb-12 text-center md:text-left border-l-4 border-red-700 pl-4">
            <h2 className="text-4xl font-black text-gray-900 uppercase italic tracking-tighter leading-none">
              Destaques do <span className="text-red-700">Mandato</span>
            </h2>
            <p className="text-gray-500 mt-2 font-medium uppercase tracking-widest text-[10px]">
              Acompanhe o trabalho dia a dia em Maricá
            </p>
          </div>

          {banners.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {banners.map(item => {
                const eFixo = !item.expiraEm && !item.expira;
                return (
                  <Link 
                    key={item.id} 
                    to={`/noticia/${item.id}`} 
                    className="bg-white group cursor-pointer rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all border border-gray-100 flex flex-col hover:-translate-y-1"
                  >
                    <div className="relative h-56 overflow-hidden bg-gray-100">
                      <img 
                        src={item.imagemUrl} 
                        alt={item.titulo} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        onError={(e) => { e.target.src = 'https://placehold.co/600x400?text=Imagem+Indisponível'; }}
                      />
                      
                      {/* Tags de Identificação */}
                      <div className="absolute top-0 left-0 flex flex-col items-start">
                        {eFixo && (
                          <div className="bg-blue-600 text-white text-[9px] font-black px-3 py-1 uppercase shadow-md mb-1">
                            📌 Destaque
                          </div>
                        )}
                        <div className="bg-red-700 text-white text-[10px] font-black px-3 py-1 uppercase tracking-tighter shadow-md">
                          {item.formato === 'retrato' ? '📱 Social' : '🌅 Destaque'}
                        </div>
                      </div>
                    </div>

                    <div className="p-5 flex-grow">
                      <h3 className="font-black text-gray-900 leading-tight uppercase italic text-sm line-clamp-2 group-hover:text-red-700 transition-colors">
                        {item.titulo}
                      </h3>
                      <div className="mt-4 flex items-center text-red-700 font-black text-[10px] uppercase tracking-widest">
                        Ver detalhes <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="py-20 text-center bg-white rounded-[40px] border-2 border-dashed border-gray-200">
              <p className="text-gray-400 font-black uppercase italic text-xs tracking-widest">Nenhum destaque ativo no momento.</p>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Home