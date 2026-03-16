// src/components/SolicitacaoForm.js
import { useState } from 'react'
import { db } from '../config/firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { useAuth } from '../context/AuthContext'

function SolicitacaoForm({ close }) {
  const { user, loginWithGoogle } = useAuth()
  const [formData, setFormData] = useState({ nome: '', bairro: '', mensagem: '' })
  const [enviando, setEnviando] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!user) return alert("Identifique-se primeiro!")
    setEnviando(true)

    try {
      await addDoc(collection(db, "solicitacoes"), {
        nome: formData.nome.toLowerCase(),
        bairro: formData.bairro.toLowerCase(),
        mensagem: formData.mensagem.toLowerCase(),
        data: serverTimestamp(),
        status: 'pendente',
        uid: user.uid
      })
      alert("Enviado com sucesso!")
      close() // Fecha o modal após enviar
    } catch (error) {
      alert("Erro ao enviar.")
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in duration-300">
        <div className="bg-red-700 p-6 flex justify-between items-center text-white">
          <h3 className="font-black italic uppercase tracking-tighter text-xl">Fale com o Hadesh</h3>
          <button onClick={close} className="text-2xl font-bold hover:text-gray-300">✕</button>
        </div>

        <div className="p-8">
          {user ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input 
                type="text" required placeholder="NOME COMPLETO"
                className="w-full p-4 bg-gray-50 border rounded-2xl outline-none focus:ring-2 focus:ring-red-500 font-bold uppercase"
                value={formData.nome}
                onChange={(e) => setFormData({...formData, nome: e.target.value})}
              />
              <input 
                type="text" required placeholder="BAIRRO"
                className="w-full p-4 bg-gray-50 border rounded-2xl outline-none focus:ring-2 focus:ring-red-500 font-bold uppercase"
                value={formData.bairro}
                onChange={(e) => setFormData({...formData, bairro: e.target.value})}
              />
              <textarea 
                required placeholder="SUA MENSAGEM"
                className="w-full p-4 bg-gray-50 border rounded-2xl h-32 outline-none resize-none focus:ring-2 focus:ring-red-500 font-bold uppercase"
                value={formData.mensagem}
                onChange={(e) => setFormData({...formData, mensagem: e.target.value})}
              ></textarea>
              <button 
                type="submit" disabled={enviando}
                className="w-full bg-red-700 text-white font-black py-4 rounded-2xl hover:bg-red-800 transition-all uppercase"
              >
                {enviando ? "ENVIANDO..." : "ENVIAR SOLICITAÇÃO"}
              </button>
            </form>
          ) : (
            <div className="text-center py-6">
              <p className="mb-6 font-bold text-gray-600">Para enviar uma demanda, identifique-se com sua conta Google.</p>
              <button 
                onClick={loginWithGoogle}
                className="w-full bg-white border border-gray-300 text-gray-700 font-black py-4 rounded-2xl flex items-center justify-center gap-3 hover:bg-gray-50 transition-all uppercase"
              >
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5" alt="Google" />
                Entrar com Google
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SolicitacaoForm