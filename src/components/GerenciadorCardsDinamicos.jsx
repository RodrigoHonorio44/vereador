import { useState } from 'react'
import { db } from '../config/firebase'
import { collection, addDoc, deleteDoc, doc, serverTimestamp, Timestamp } from 'firebase/firestore'
import { toast } from 'react-hot-toast'

function GerenciadorCardsDinamicos({ cards }) {
  const [publishing, setPublishing] = useState(false)
  const [isFixo, setIsFixo] = useState(false) // Estado para controlar se a postagem é fixa
  
  // Função para gerar a data padrão (30 dias à frente)
  const getDataPadrao = () => new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]

  const [formData, setFormData] = useState({
    titulo: '',
    conteudo: '',
    imagemUrl: '',
    formato: 'paisagem',
    dataExpira: getDataPadrao()
  })

  const handlePublish = async (e) => {
    e.preventDefault()
    
    if (!formData.imagemUrl || !formData.titulo) {
      return toast.error("Preencha o título e a URL da imagem!")
    }

    setPublishing(true)
    const toastId = toast.loading("Publicando no Gabinete...")

    try {
      // Se for fixo, envia null. Caso contrário, envia o Timestamp da data escolhida.
      const expiraEmValue = isFixo 
        ? null 
        : Timestamp.fromDate(new Date(`${formData.dataExpira}T23:59:59`))

      await addDoc(collection(db, "cardsDinamicos"), {
        titulo: formData.titulo,
        conteudo: formData.conteudo,
        imagemUrl: formData.imagemUrl,
        formato: formData.formato,
        ativo: true,
        createdAt: serverTimestamp(),
        expiraEm: expiraEmValue 
      })

      toast.success("Card publicado com sucesso!", { id: toastId })
      
      // Reseta o formulário
      setFormData({ 
        titulo: '', 
        conteudo: '', 
        imagemUrl: '', 
        formato: 'paisagem',
        dataExpira: getDataPadrao()
      })
      setIsFixo(false)
    } catch (error) {
      console.error(error)
      toast.error("Erro ao publicar: " + error.message, { id: toastId })
    } finally {
      setPublishing(false)
    }
  }

  const handleDelete = (cardId) => {
    toast((t) => (
      <div className="flex flex-col gap-3 p-1">
        <p className="text-xs font-black uppercase text-gray-800 tracking-tighter">Remover esta postagem?</p>
        <div className="flex gap-2">
          <button
            onClick={async () => {
              toast.dismiss(t.id);
              const tId = toast.loading("Removendo...");
              try {
                await deleteDoc(doc(db, "cardsDinamicos", cardId));
                toast.success("Removido!", { id: tId });
              } catch (err) {
                toast.error("Erro ao deletar!", { id: tId });
              }
            }}
            className="bg-red-700 text-white px-4 py-2 rounded-lg text-[10px] font-black uppercase shadow-md active:scale-95 transition-all"
          >
            Confirmar
          </button>
          <button
            onClick={() => toast.dismiss(t.id)}
            className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg text-[10px] font-black uppercase border border-gray-200"
          >
            Cancelar
          </button>
        </div>
      </div>
    ), { duration: 5000, style: { borderRadius: '15px', padding: '12px' } });
  };

  const isUrgent = (date) => {
    if (!date) return false;
    const diff = date.toDate() - new Date();
    return diff > 0 && diff < 86400000;
  };

  return (
    <div className="space-y-8">
      <form onSubmit={handlePublish} className="bg-white p-6 rounded-[30px] shadow-2xl border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-sm font-black uppercase text-gray-900 flex items-center gap-2 italic">
            <span className="w-2 h-6 bg-red-700 rounded-full"></span>
            Novo Destaque Dinâmico
          </h4>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Gabinete Digital</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <input 
              type="text" 
              placeholder="TÍTULO DO DESTAQUE" 
              className="w-full p-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-red-700/20 focus:bg-white transition-all outline-none text-sm font-black uppercase italic"
              onChange={(e) => setFormData({...formData, titulo: e.target.value})}
              value={formData.titulo}
              required
            />
            <textarea 
              placeholder="Texto descritivo ou detalhes da ação..." 
              className="w-full p-4 h-32 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-red-700/20 focus:bg-white transition-all outline-none text-sm font-medium resize-none"
              onChange={(e) => setFormData({...formData, conteudo: e.target.value})}
              value={formData.conteudo}
            />
          </div>

          <div className="flex flex-col gap-4">
            <input 
              type="url" 
              placeholder="Link da Imagem (URL)" 
              className="w-full p-4 rounded-2xl bg-gray-50 border-2 border-dashed border-gray-200 text-xs font-mono text-blue-600 outline-none focus:border-red-700/30 transition-all"
              onChange={(e) => setFormData({...formData, imagemUrl: e.target.value})}
              value={formData.imagemUrl}
              required
            />

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-black uppercase text-gray-400 ml-2">Formato Visual</label>
                <select 
                  className="w-full p-4 rounded-2xl bg-red-50 text-red-700 text-xs font-black uppercase border-none outline-none cursor-pointer hover:bg-red-100 transition-colors"
                  value={formData.formato}
                  onChange={(e) => setFormData({...formData, formato: e.target.value})}
                >
                  <option value="paisagem">🌅 Paisagem</option>
                  <option value="retrato">📱 Retrato</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-black uppercase text-gray-400 ml-2">Data de Expiração</label>
                <input 
                  type="date"
                  disabled={isFixo}
                  className={`w-full p-4 rounded-2xl bg-gray-50 text-xs font-black outline-none border-none transition-all ${isFixo ? 'opacity-30 cursor-not-allowed' : 'text-gray-900 focus:bg-white'}`}
                  value={formData.dataExpira}
                  onChange={(e) => setFormData({...formData, dataExpira: e.target.value})}
                  required={!isFixo}
                />
              </div>
            </div>

            {/* CHECKBOX PARA POSTAGEM FIXA */}
            <label className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl cursor-pointer hover:bg-gray-100 transition-all border-2 border-transparent has-[:checked]:border-red-700/20">
              <input 
                type="checkbox" 
                checked={isFixo}
                onChange={(e) => setIsFixo(e.target.checked)}
                className="w-5 h-5 accent-red-700 rounded-lg"
              />
              <div className="flex flex-col">
                <span className="text-[11px] font-black uppercase text-gray-900 leading-none">Fixar Postagem</span>
                <span className="text-[9px] font-bold text-gray-400 uppercase italic">Exibir por tempo indeterminado</span>
              </div>
            </label>
            
            <button 
              disabled={publishing}
              className={`w-full py-5 rounded-2xl text-white font-black uppercase italic tracking-tighter transition-all shadow-xl mt-auto flex items-center justify-center gap-2 ${
                publishing ? 'bg-gray-400 cursor-not-allowed' : 'bg-red-700 hover:bg-red-800 active:scale-[0.98]'
              }`}
            >
              {publishing ? 'Sincronizando...' : (
                <>🚀 Publicar no Gabinete</>
              )}
            </button>
          </div>
        </div>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards && cards.map(card => {
          const urgente = isUrgent(card.expiraEm);
          const eFixo = !card.expiraEm;
          return (
            <div key={card.id} className="bg-white rounded-[25px] overflow-hidden shadow-lg group border border-gray-100 flex flex-col">
              <div className="aspect-[4/3] overflow-hidden relative bg-gray-200">
                <img 
                  src={card.imagemUrl} 
                  className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-700" 
                  onError={(e) => { e.target.src = 'https://placehold.co/600x400?text=Imagem+Nao+Encontrada' }}
                  alt={card.titulo}
                />
                <div className="absolute top-3 left-3 flex gap-1">
                   <div className="bg-red-700 text-white text-[8px] px-2 py-1 rounded-lg uppercase font-black shadow-lg">
                    {card.formato}
                  </div>
                  {eFixo && (
                    <div className="bg-blue-600 text-white text-[8px] px-2 py-1 rounded-lg uppercase font-black shadow-lg">
                      📌 Fixo
                    </div>
                  )}
                  {urgente && !eFixo && (
                    <div className="bg-amber-500 text-white text-[8px] px-2 py-1 rounded-lg uppercase font-black animate-pulse shadow-lg">
                      ⚠️ Expira Logo
                    </div>
                  )}
                </div>
              </div>
              
              <div className="p-4 flex-grow flex flex-col">
                <h5 className="font-black text-gray-900 uppercase italic text-[11px] leading-tight mb-2 line-clamp-2">
                  {card.titulo}
                </h5>
                <div className="mt-auto pt-3 border-t border-gray-50 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-[7px] font-bold text-gray-400 uppercase">Vencimento</span>
                    <span className={`text-[9px] font-black uppercase ${urgente && !eFixo ? 'text-amber-600' : 'text-gray-600'}`}>
                      {eFixo ? 'PERMANENTE' : card.expiraEm?.toDate().toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                  <button 
                    onClick={() => handleDelete(card.id)}
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-red-50 text-red-700 hover:bg-red-700 hover:text-white transition-all duration-300"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  )
}

export default GerenciadorCardsDinamicos