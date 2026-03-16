import { useState } from 'react'
import { db } from '../config/firebase'
import { collection, addDoc, deleteDoc, doc, serverTimestamp, Timestamp } from 'firebase/firestore'
import toast from 'react-hot-toast'

function GerenciadorBanners({ banners }) {
  const [bannerForm, setBannerForm] = useState({ titulo: '', url: '', expiraEm: '', conteudo: '' })
  const [postando, setPostando] = useState(false)

  const handleBannerSubmit = async (e) => {
    e.preventDefault()
    if (!bannerForm.url.startsWith('http')) return toast.error("URL inválida!")

    setPostando(true)
    const toastId = toast.loading("Publicando...")

    try {
      const dataJS = new Date(bannerForm.expiraEm)
      dataJS.setHours(23, 59, 59)
      
      await addDoc(collection(db, "banners"), {
        titulo: bannerForm.titulo.toLowerCase(),
        conteudo: bannerForm.conteudo,
        imagemUrl: bannerForm.url,
        expiraEm: Timestamp.fromDate(dataJS),
        ativo: true,
        createdAt: serverTimestamp()
      })

      toast.success("Publicado!", { id: toastId })
      setBannerForm({ titulo: '', url: '', expiraEm: '', conteudo: '' })
    } catch (error) {
      toast.error("Erro ao postar", { id: toastId })
    } finally {
      setPostando(false)
    }
  }

  const confirmDelete = (id) => {
    toast((t) => (
      <div className="flex flex-col gap-2 text-xs font-bold">
        Excluir esta notícia?
        <div className="flex gap-2">
          <button className="bg-red-600 text-white px-2 py-1 rounded" onClick={() => { toast.dismiss(t.id); handleDelete(id) }}>Sim</button>
          <button className="bg-gray-200 px-2 py-1 rounded" onClick={() => toast.dismiss(t.id)}>Não</button>
        </div>
      </div>
    ))
  }

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "banners", id))
      toast.success("Removido!")
    } catch (e) { toast.error("Erro ao remover") }
  }

  return (
    <div className="space-y-6">
      {/* FORMULÁRIO */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
        <h3 className="text-sm font-black text-red-700 uppercase mb-4 tracking-widest">📢 Nova Notícia</h3>
        <form onSubmit={handleBannerSubmit} className="flex flex-col gap-4">
          <div className="grid md:grid-cols-2 gap-4">
            <input 
              type="text" required placeholder="TÍTULO"
              className="p-3 bg-gray-50 border rounded-lg text-xs uppercase"
              value={bannerForm.titulo}
              onChange={(e) => setBannerForm({...bannerForm, titulo: e.target.value})}
            />
            <div className="grid grid-cols-2 gap-2">
              <input type="text" required placeholder="URL DA IMAGEM" className="p-3 bg-gray-50 border rounded-lg text-xs" value={bannerForm.url} onChange={(e) => setBannerForm({...bannerForm, url: e.target.value})} />
              <input type="date" required className="p-3 bg-gray-50 border rounded-lg text-xs" value={bannerForm.expiraEm} onChange={(e) => setBannerForm({...bannerForm, expiraEm: e.target.value})} />
            </div>
          </div>
          <textarea required placeholder="TEXTO DA NOTÍCIA" className="p-3 bg-gray-50 border rounded-lg text-xs min-h-[80px]" value={bannerForm.conteudo} onChange={(e) => setBannerForm({...bannerForm, conteudo: e.target.value})} />
          <button type="submit" disabled={postando} className="bg-red-700 text-white font-black py-3 rounded-lg text-xs uppercase disabled:opacity-50">
            {postando ? "ENVIANDO..." : "PUBLICAR AGORA"}
          </button>
        </form>
      </div>

      {/* MINI LISTAGEM PARA EXCLUSÃO */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
        {banners.map((b) => (
          <div key={b.id} className="bg-white p-2 rounded-lg border flex flex-col gap-1">
            <img src={b.imagemUrl} className="h-12 w-full object-cover rounded" alt="" />
            <p className="text-[8px] font-bold truncate uppercase">{b.titulo}</p>
            <button onClick={() => confirmDelete(b.id)} className="text-[8px] bg-red-50 text-red-600 font-black py-1 rounded">EXCLUIR</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default GerenciadorBanners