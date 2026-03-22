import { useEffect, useState } from 'react'
import { db } from '../../config/firebase'
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore'
import { Toaster } from 'react-hot-toast'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import GerenciadorCardsDinamicos from '../../components/GerenciadorCardsDinamicos'

function AdminPanel() {
  const [demandas, setDemandas] = useState([])
  const [cardsDestaque, setCardsDestaque] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Escuta em tempo real as solicitações dos moradores
    const qDemandas = query(collection(db, "solicitacoes"), orderBy("data", "desc"))
    const unsubDemandas = onSnapshot(qDemandas, (snapshot) => {
      const lista = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      setDemandas(lista)
      setLoading(false)
    })

    // ATUALIZADO: Agora escuta a coleção correta 'cardsDinamicos'
    const qCards = query(collection(db, "cardsDinamicos"), orderBy("createdAt", "desc"))
    const unsubCards = onSnapshot(qCards, (snapshot) => {
      const lista = snapshot.docs.map(doc => ({ 
        id: doc.id, 
        ...doc.data() 
      }))
      setCardsDestaque(lista)
    })

    return () => {
      unsubDemandas()
      unsubCards()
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
            <div className="bg-red-700 text-white px-4 py-2 rounded-xl shadow-sm flex flex-col items-center min-w-[100px]">
              <span className="text-lg font-black leading-none">{demandas.length}</span>
              <span className="text-[8px] uppercase font-bold tracking-tighter">Demandas</span>
            </div>
            <div className="bg-gray-800 text-white px-4 py-2 rounded-xl shadow-sm flex flex-col items-center min-w-[100px]">
              <span className="text-lg font-black leading-none">{cardsDestaque.length}</span>
              <span className="text-[8px] uppercase font-bold tracking-tighter">Cards Ativos</span>
            </div>
          </div>
        </div>

        {/* ÁREA DE GESTÃO DE CARDS DINÂMICOS */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-6 bg-red-700 rounded-full"></span>
            <h3 className="text-lg font-black uppercase italic text-gray-800 tracking-tighter text-left">
               Gerenciar Destaques da Home
            </h3>
          </div>
          
          <GerenciadorCardsDinamicos cards={cardsDestaque} />
        </section>

        {/* TABELA DE DEMANDAS DOS MORADORES */}
        <div className="mt-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-6 bg-blue-600 rounded-full"></span>
            <h3 className="text-lg font-black uppercase italic text-gray-800 tracking-tighter text-left">
              Solicitações dos Moradores
            </h3>
          </div>
          
          {loading ? (
            <div className="text-center py-20 animate-pulse text-red-700 font-bold uppercase text-xs">
              Sincronizando com Maricá...
            </div>
          ) : (
            <div className="bg-white rounded-[20px] shadow-xl overflow-hidden border border-gray-200">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-gray-50 border-b-2 border-gray-100">
                    <tr>
                      <th className="p-4 text-[10px] font-black uppercase text-gray-400">Data</th>
                      <th className="p-4 text-[10px] font-black uppercase text-gray-400">Morador</th>
                      <th className="p-4 text-[10px] font-black uppercase text-gray-400">Mensagem</th>
                      <th className="p-4 text-[10px] font-black uppercase text-gray-400">Bairro</th>
                      <th className="p-4 text-[10px] font-black uppercase text-gray-400">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {demandas.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="p-10 text-center text-gray-400 italic text-xs uppercase">
                          Nenhuma solicitação no sistema.
                        </td>
                      </tr>
                    ) : (
                      demandas.map((item) => (
                        <tr key={item.id} className="hover:bg-red-50 transition-colors group">
                          <td className="p-4 text-[10px] font-bold text-gray-500">
                            {item.data?.toDate().toLocaleDateString('pt-BR')}
                          </td>
                          <td className="p-4 text-left">
                            <p className="text-xs font-black text-gray-800 uppercase tracking-tighter">{item.nome}</p>
                            <p className="text-[10px] text-gray-400 lowercase">{item.email}</p>
                          </td>
                          <td className="p-4 max-w-xs text-left">
                            <p className="text-xs text-gray-700 font-medium line-clamp-2 italic">"{item.mensagem}"</p>
                          </td>
                          <td className="p-4 text-left">
                            <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-[9px] font-black uppercase">
                              {item.bairro}
                            </span>
                          </td>
                          <td className="p-4 text-left">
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