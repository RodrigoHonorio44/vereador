import { useState, useEffect } from 'react' 
import { db } from '../config/firebase'
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

function Home() {
  const { user, role } = useAuth()
  const navigate = useNavigate()
  
  // Estado apenas para os banners dinâmicos (notícias)
  const [banners, setBanners] = useState([])

  // Busca banners que ainda não expiraram e estão ativos
  useEffect(() => {
    const q = query(
      collection(db, "banners"),
      where("ativo", "==", true),
      orderBy("createdAt", "desc")
    )

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const agora = new Date()
      const lista = snapshot.docs
        .map(doc => ({ id: doc.id, ...doc.data() }))
        .filter(b => b.expiraEm.toDate() >= agora)
      
      setBanners(lista)
    })

    return () => unsubscribe()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans flex flex-col">
      <Header />

      {/* Alerta de Modo Administrativo */}
      {user && role === 'admin' && (
        <div className="bg-red-800 text-white py-2 px-4 shadow-lg flex justify-between items-center animate-in fade-in slide-in-from-top duration-500">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            Modo Administrativo Ativo
          </div>
          <button 
            onClick={() => navigate('/admin')}
            className="bg-white text-red-800 text-[10px] font-black px-4 py-1.5 rounded-lg hover:bg-gray-100 transition-all uppercase tracking-tighter"
          >
            Acessar Painel de Demandas
          </button>
        </div>
      )}

      <main className="flex-grow">
        {/* BANNER PRINCIPAL FIXO */}
        <header id="inicio" className="w-full bg-white border-b">
          <div className="w-full">
            <img 
              src="/banner.png" 
              alt="Banner Vereador Hadesh" 
              className="w-full h-auto object-cover block"
            />
          </div>
        </header>

        {/* SEÇÃO: RESUMO DO MANDATO ATUAL */}
        <section className="bg-white py-12 px-4 border-b">
          <div className="container mx-auto max-w-5xl">
            <div className="text-center mb-10">
              <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter">
                Mandato Atual
              </span>
              <h2 className="text-4xl font-black text-gray-800 uppercase italic tracking-tighter mt-4">
                Resumo de Atuação
              </h2>
            </div>

            {/* Cards de Métricas Principais baseados nos seus dados oficiais */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center">
                <div className="text-5xl font-black text-gray-800 tracking-tighter">116</div>
                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-2">Processos Protocolados</div>
              </div>
              <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center">
                <div className="text-5xl font-black text-green-600 tracking-tighter">39</div>
                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-2">Leis Aprovadas</div>
              </div>
              <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center">
                <div className="text-5xl font-black text-blue-500 tracking-tighter">854</div>
                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-2">Presença em Sessões</div>
              </div>
            </div>

            <div className="text-center mb-8">
              <h3 className="text-blue-600 font-black uppercase italic tracking-tighter text-xl">
                Totais por Tipo de Proposição
              </h3>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
                <p className="text-[9px] font-black text-gray-500 uppercase mb-3">Projeto de Lei</p>
                <span className="bg-blue-600 text-white px-5 py-1.5 rounded-full text-sm font-black italic">42</span>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
                <p className="text-[9px] font-black text-gray-500 uppercase mb-3">Indicação</p>
                <span className="bg-yellow-500 text-white px-5 py-1.5 rounded-full text-sm font-black italic">31</span>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
                <p className="text-[9px] font-black text-gray-500 uppercase mb-3">Requerimento</p>
                <span className="bg-green-600 text-white px-5 py-1.5 rounded-full text-sm font-black italic">18</span>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
                <p className="text-[9px] font-black text-gray-500 uppercase mb-3">Moção</p>
                <span className="bg-cyan-500 text-white px-5 py-1.5 rounded-full text-sm font-black italic">12</span>
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO DINÂMICA DE BANNERS / NOTÍCIAS */}
        {banners.length > 0 && (
          <section className="container mx-auto px-4 py-8 max-w-5xl">
            {banners.map(banner => (
              <div key={banner.id} className="relative mb-8 rounded-3xl overflow-hidden shadow-2xl border-4 border-red-700 aspect-video md:aspect-[21/9] animate-in zoom-in duration-500 group">
                <img 
                  src={banner.imagemUrl} 
                  alt={banner.titulo} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-12 text-white">
                  <h2 className="text-2xl md:text-5xl font-black uppercase italic tracking-tighter leading-none mb-3 drop-shadow-2xl">
                    {banner.titulo}
                  </h2>
                  <p className="text-sm md:text-lg font-bold max-w-3xl line-clamp-3 drop-shadow-lg text-gray-100 uppercase italic">
                    {banner.conteudo}
                  </p>
                </div>
              </div>
            ))}
          </section>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default Home