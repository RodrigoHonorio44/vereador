import { useEffect, useState } from 'react'
import { db } from '../../config/firebase'
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore'
import { Toaster } from 'react-hot-toast'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import GerenciadorBanners from '../../components/GerenciadorBanners'

function AdminPanel() {
  const [demandas, setDemandas] = useState([])
  const [banners, setBanners] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Escuta em tempo real as solicitações dos moradores
    const qDemandas = query(collection(db, "solicitacoes"), orderBy("data", "desc"))
    const unsubDemandas = onSnapshot(qDemandas, (snapshot) => {
      const lista = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      setDemandas(lista)
      setLoading(false)
    })

    // Escuta em tempo real os banners para passar para o Gerenciador
    const qBanners = query(collection(db, "banners"), orderBy("createdAt", "desc"))
    const unsubBanners = onSnapshot(qBanners, (snapshot) => {
      const lista = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      setBanners(lista)
    })

    return () => {
      unsubDemandas()
      unsubBanners()
    }
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col font-sans">
      <Toaster position="top-right" reverseOrder={false} />
      <Header />
      
      <main className="flex-grow container mx-auto p-4 md:p-8">
        {/* CABEÇALHO E ESTATÍSTICAS */}
        <div className="flex justify-between items-center mb-8 border-b-2 border-red-700 pb-4">
          <div>
            <h2 className="text-3xl font-black text-red-700 uppercase italic tracking-tighter">Painel de Gestão</h2>
            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Gabinete Digital • Vereador Hadesh</p>
          </div>
          <div className="flex gap-2">
            <span className="bg-red-700 text-white px-4 py-1 rounded-full text-xs font-bold uppercase">
              {demandas.length} Demandas
            </span>
            <span className="bg-gray-800 text-white px-4 py-1 rounded-full text-xs font-bold uppercase">
              {banners.length} Notícias
            </span>
          </div>
        </div>

        {/* ÁREA DE GESTÃO DE NOTÍCIAS (COMPONENTE REFATORADO) */}
        <section className="mb-12">
          <GerenciadorBanners banners={banners} />
        </section>

        {/* TABELA DE DEMANDAS DOS MORADORES */}
        <div className="mt-10">
          <h3 className="text-[10px] font-black text-gray-400 uppercase mb-3 tracking-widest italic">📋 Solicitações Recebidas</h3>
          
          {loading ? (
            <div className="text-center py-20 animate-pulse text-red-700 font-bold uppercase text-xs">Carregando dados...</div>
          ) : (
            <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-gray-50 border-b-2 border-gray-100">
                    <tr>
                      <th className="p-4 text-[10px] font-black uppercase text-gray-400">Data</th>
                      <th className="p-4 text-[10px] font-black uppercase text-gray-400">Morador</th>
                      <th className="p-4 text-[10px] font-black uppercase text-gray-400">Assunto</th>
                      <th className="p-4 text-[10px] font-black uppercase text-gray-400">Bairro</th>
                      <th className="p-4 text-[10px] font-black uppercase text-gray-400">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {demandas.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="p-10 text-center text-gray-400 italic text-xs uppercase">Nenhuma demanda encontrada.</td>
                      </tr>
                    ) : (
                      demandas.map((item) => (
                        <tr key={item.id} className="hover:bg-red-50 transition-colors group">
                          <td className="p-4 text-[10px] font-bold text-gray-500">
                            {item.data?.toDate().toLocaleDateString('pt-BR')}
                          </td>
                          <td className="p-4">
                            <p className="text-xs font-black text-gray-800 uppercase tracking-tighter">{item.nome}</p>
                            <p className="text-[10px] text-gray-400">{item.email}</p>
                          </td>
                          <td className="p-4">
                            <p className="text-xs text-gray-700 font-medium line-clamp-1 italic">"{item.mensagem}"</p>
                          </td>
                          <td className="p-4 text-[10px] font-black text-red-700 uppercase">
                            {item.bairro}
                          </td>
                          <td className="p-4">
                            <span className={`px-2 py-1 rounded-md text-[9px] font-black uppercase ${
                              item.status === 'respondido' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                            }`}>
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default AdminPanel