import { useEffect, useState } from 'react'
import { db } from '../../config/firebase'
import { collection, query, orderBy, onSnapshot, doc, getDoc, updateDoc } from 'firebase/firestore'
import { Toaster, toast } from 'react-hot-toast'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import GerenciadorCardsDinamicos from '../../components/GerenciadorCardsDinamicos'
import GerenciadorVideos from '../../components/GerenciadorVideos'

function AdminPanel() {
  const [demandas, setDemandas] = useState([])
  const [cardsDestaque, setCardsDestaque] = useState([])
  const [videosDinamicos, setVideosDinamicos] = useState([])
  const [loading, setLoading] = useState(true)
  const [abaAtiva, setAbaAtiva] = useState('demandas')

  // Estado para os textos dinâmicos da Home
  const [configPortal, setConfigPortal] = useState({
    tituloHome: 'Destaques do Mandato',
    subtituloHome: 'Acompanhe o trabalho em Maricá'
  })

  useEffect(() => {
    // 1. Escuta Solicitações
    const qDemandas = query(collection(db, "solicitacoes"), orderBy("data", "desc"))
    const unsubDemandas = onSnapshot(qDemandas, (snapshot) => {
      setDemandas(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })))
      setLoading(false)
    })

    // 2. Escuta Cards de Notícias
    const qCards = query(collection(db, "cardsDinamicos"), orderBy("createdAt", "desc"))
    const unsubCards = onSnapshot(qCards, (snapshot) => {
      setCardsDestaque(snapshot.docs.map(doc => ({ 
        id: doc.id, 
        ...doc.data(),
        eFixo: !doc.data().expiraEm 
      })))
    })

    // 3. Escuta Vídeos
    const qVideos = query(collection(db, "videos_dinamicos"), orderBy("createdAt", "desc"))
    const unsubVideos = onSnapshot(qVideos, (snapshot) => {
      setVideosDinamicos(snapshot.docs.map(doc => ({ 
        id: doc.id, 
        ...doc.data(),
        eFixo: !doc.data().expiraEm 
      })))
    })

    // 4. Busca Configurações Iniciais de Texto
    const fetchConfig = async () => {
      const docRef = doc(db, "configuracoes", "portal");
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setConfigPortal(docSnap.data());
      }
    };
    fetchConfig();

    return () => {
      unsubDemandas()
      unsubCards()
      unsubVideos()
    }
  }, [])

  const salvarConfiguracoes = async () => {
    try {
      const docRef = doc(db, "configuracoes", "portal");
      await updateDoc(docRef, {
        tituloHome: configPortal.tituloHome,
        subtituloHome: configPortal.subtituloHome
      });
      toast.success("Textos do portal atualizados com sucesso!");
    } catch (error) {
      toast.error("Erro ao salvar textos. Verifique se o documento existe no Firebase.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col font-sans">
      <Toaster position="top-right" reverseOrder={false} />
      <Header />
      
      <main className="flex-grow container mx-auto p-4 md:p-8">
        {/* CABEÇALHO E ESTATÍSTICAS */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 border-b-2 border-red-700 pb-6 gap-4">
          <div>
            <h2 className="text-3xl font-black text-red-700 uppercase italic tracking-tighter">Painel de Gestão</h2>
            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Gabinete Digital • Vereador Hadesh</p>
          </div>
          <div className="flex gap-2">
            <StatBox label="Demandas" value={demandas.length} bg="bg-red-700" />
            <StatBox label="Cards" value={cardsDestaque.length} bg="bg-gray-800" />
            <StatBox label="Vídeos" value={videosDinamicos.length} bg="bg-blue-600" />
          </div>
        </div>

        {/* NAVEGAÇÃO POR ABAS */}
        <div className="flex justify-center md:justify-start gap-1 mb-8 bg-gray-200 p-1.5 rounded-2xl w-fit mx-auto md:mx-0">
          <TabBtn active={abaAtiva === 'demandas'} label="Demandas" onClick={() => setAbaAtiva('demandas')} />
          <TabBtn active={abaAtiva === 'cards'} label="Notícias" onClick={() => setAbaAtiva('cards')} />
          <TabBtn active={abaAtiva === 'videos'} label="Vídeos" onClick={() => setAbaAtiva('videos')} />
          <TabBtn active={abaAtiva === 'config'} label="Configurações" onClick={() => setAbaAtiva('config')} />
        </div>

        {/* CONTEÚDO DAS ABAS */}
        <div className="transition-all duration-300">
          {abaAtiva === 'demandas' && (
            <section>
              <SectionTitle title="Solicitações dos Moradores" iconColor="bg-blue-600" />
              {loading ? <LoadingUI /> : <TableDemandas data={demandas} />}
            </section>
          )}

          {abaAtiva === 'cards' && (
            <section>
              <SectionTitle title="Gerenciar Cards de Notícias" iconColor="bg-red-700" />
              <GerenciadorCardsDinamicos cards={cardsDestaque} />
            </section>
          )}

          {abaAtiva === 'videos' && (
            <section>
              <SectionTitle title="Gerenciador de Vídeos Dinâmicos" iconColor="bg-blue-600" />
              <GerenciadorVideos videos={videosDinamicos} />
            </section>
          )}

          {abaAtiva === 'config' && (
            <section className="bg-white p-6 rounded-[30px] shadow-sm border border-gray-100 max-w-4xl">
              <SectionTitle title="Textos do Portal" iconColor="bg-red-700" />
              <div className="grid grid-cols-1 gap-6">
                <div className="flex flex-col">
                  <label className="text-[10px] font-black text-gray-400 ml-2 mb-2 uppercase tracking-widest">Título da Home (H1)</label>
                  <input 
                    type="text" 
                    className="p-4 bg-gray-50 rounded-2xl border-none text-sm font-bold uppercase text-gray-800 focus:ring-2 focus:ring-red-700"
                    placeholder="Ex: DESTAQUES DO MANDATO"
                    value={configPortal.tituloHome}
                    onChange={(e) => setConfigPortal({...configPortal, tituloHome: e.target.value})}
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-[10px] font-black text-gray-400 ml-2 mb-2 uppercase tracking-widest">Subtítulo / Descrição</label>
                  <textarea 
                    rows="2"
                    className="p-4 bg-gray-50 rounded-2xl border-none text-sm text-gray-700 focus:ring-2 focus:ring-red-700 resize-none"
                    placeholder="Ex: Acompanhe o trabalho em Maricá"
                    value={configPortal.subtituloHome}
                    onChange={(e) => setConfigPortal({...configPortal, subtituloHome: e.target.value})}
                  />
                </div>
                <button 
                  onClick={salvarConfiguracoes}
                  className="bg-red-700 text-white font-black uppercase py-4 rounded-2xl text-[11px] tracking-[0.2em] hover:bg-red-800 shadow-lg shadow-red-900/20 transition-all"
                >
                  🚀 Publicar Novos Textos no Portal
                </button>
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}

/* COMPONENTES AUXILIARES INTERNOS */
const StatBox = ({ label, value, bg }) => (
  <div className={`${bg} text-white px-4 py-2 rounded-xl shadow-md flex flex-col items-center min-w-[90px]`}>
    <span className="text-xl font-black">{value}</span>
    <span className="text-[9px] uppercase font-bold tracking-widest opacity-80">{label}</span>
  </div>
)

const TabBtn = ({ active, label, onClick }) => (
  <button 
    onClick={onClick}
    className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
      active ? 'bg-white text-red-700 shadow-sm' : 'text-gray-500 hover:text-gray-800'
    }`}
  >
    {label}
  </button>
)

const SectionTitle = ({ title, iconColor }) => (
  <div className="flex items-center gap-2 mb-6">
    <span className={`w-2 h-6 ${iconColor} rounded-full`}></span>
    <h3 className="text-lg font-black uppercase italic text-gray-800 tracking-tighter">{title}</h3>
  </div>
)

const LoadingUI = () => (
  <div className="text-center py-20 animate-pulse text-red-700 font-black uppercase text-[10px] tracking-[0.3em]">
    Sincronizando com Maricá...
  </div>
)

const TableDemandas = ({ data }) => (
  <div className="bg-white rounded-[25px] shadow-xl overflow-hidden border border-gray-200">
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-gray-50 border-b border-gray-100">
          <tr>
            {['Data', 'Morador', 'Mensagem', 'Bairro', 'Status'].map(h => (
              <th key={h} className="p-4 text-[10px] font-black uppercase text-gray-400 tracking-widest">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {data.length === 0 ? (
            <tr><td colSpan="5" className="p-10 text-center text-gray-400 text-xs font-bold uppercase tracking-widest">Nenhuma demanda encontrada.</td></tr>
          ) : (
            data.map((item) => (
              <tr key={item.id} className="hover:bg-red-50/50 transition-colors">
                <td className="p-4 text-[10px] font-bold text-gray-500">
                  {item.data?.toDate().toLocaleDateString('pt-BR')}
                </td>
                <td className="p-4">
                  <p className="text-xs font-black text-gray-800 uppercase leading-none">{item.nome}</p>
                  <p className="text-[9px] text-gray-400 mt-1">{item.email}</p>
                </td>
                <td className="p-4 text-xs text-gray-600 italic line-clamp-2 max-w-xs leading-relaxed">
                  "{item.mensagem}"
                </td>
                <td className="p-4">
                  <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-[9px] font-black uppercase">{item.bairro}</span>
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
)

export default AdminPanel;