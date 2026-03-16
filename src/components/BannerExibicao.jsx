import { useEffect, useState } from 'react'
import { db } from '../config/firebase'
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore'

function BannerExibicao() {
  const [banners, setBanners] = useState([])

  useEffect(() => {
    // Filtra apenas banners ativos e ordena pelos mais recentes
    const q = query(
      collection(db, "banners"),
      where("ativo", "==", true),
      orderBy("createdAt", "desc")
    )

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const agora = new Date()
      // Filtramos banners que ainda não expiraram
      const lista = snapshot.docs
        .map(doc => ({ id: doc.id, ...doc.data() }))
        .filter(b => b.expiraEm.toDate() >= agora)
      
      setBanners(lista)
    })

    return () => unsubscribe()
  }, [])

  if (banners.length === 0) return null

  return (
    <section className="container mx-auto px-4 py-8 max-w-5xl">
      {banners.map((banner) => (
        <div key={banner.id} className="group relative mb-8 rounded-3xl overflow-hidden shadow-2xl border-4 border-red-700 aspect-video md:aspect-[21/9] animate-in zoom-in duration-500">
          
          {/* Imagem com efeito de zoom no hover */}
          <img 
            src={banner.imagemUrl} 
            alt={banner.titulo} 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          
          {/* Overlay Escuro para leitura do texto */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

          {/* Textos que agora aparecem por cima da imagem */}
          <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-12 text-white">
            <h2 className="text-2xl md:text-5xl font-black uppercase italic tracking-tighter leading-none mb-3 drop-shadow-2xl">
              {banner.titulo}
            </h2>
            <p className="text-sm md:text-lg font-bold max-w-2xl line-clamp-3 drop-shadow-lg text-gray-100 uppercase italic">
              {banner.conteudo}
            </p>
            
            <div className="mt-4 flex items-center gap-2">
              <span className="h-1 w-12 bg-red-600"></span>
              <span className="text-[10px] font-black tracking-widest uppercase">Informativo Mandato Participativo</span>
            </div>
          </div>
        </div>
      ))}
    </section>
  )
}

export default BannerExibicao