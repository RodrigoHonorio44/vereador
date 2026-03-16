import { Link } from 'react-router-dom'
import { FaInstagram, FaFacebookF, FaChevronUp } from 'react-icons/fa'

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full mt-auto">
      {/* Bloco Principal - Degradê combinando com o Header */}
      <div className="bg-gradient-to-r from-[#8b0000] via-[#b22222] to-[#8b0000] py-12 px-4 border-t border-white/10 shadow-[0_-10px_25px_rgba(0,0,0,0.1)]">
        <div className="container mx-auto max-w-5xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            
            {/* Esquerda: Identidade */}
            <div className="text-center md:text-left">
              <h2 className="text-white text-3xl font-black uppercase tracking-tighter italic leading-none">
                Vereador Hadesh
              </h2>
              <p className="text-white/70 text-[10px] font-bold uppercase tracking-[0.2em] mt-2">
                Mandato Participativo • Maricá - RJ
              </p>
            </div>

            {/* Centro: Redes Sociais */}
            <div className="flex flex-col items-center gap-4">
              <p className="text-white text-[10px] font-black uppercase tracking-widest opacity-80">Conecte-se conosco</p>
              <div className="flex gap-5">
                {/* Facebook */}
                <a 
                  href="https://www.facebook.com/Vereadorhadesh/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/10 hover:bg-[#1877F2] text-white rounded-full flex items-center justify-center transition-all border border-white/20 shadow-xl group"
                >
                  <FaFacebookF size={20} className="group-hover:scale-110 transition-transform" />
                </a>

                {/* Instagram */}
                <a 
                  href="https://www.instagram.com/vereadorhadesh/?hl=pt" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/10 hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] text-white rounded-full flex items-center justify-center transition-all border border-white/20 shadow-xl group"
                >
                  <FaInstagram size={22} className="group-hover:scale-110 transition-transform" />
                </a>
              </div>
            </div>

            {/* Direita: Botão Voltar ao Topo */}
            <button 
              onClick={scrollToTop}
              className="group flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors"
            >
              <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center group-hover:border-white transition-all">
                <FaChevronUp size={14} />
              </div>
              <span className="text-[9px] font-black uppercase tracking-widest">Topo</span>
            </button>
          </div>
        </div>
      </div>

      {/* Faixa de Copyright Final */}
      {/* Faixa de Copyright Inferior */}
      <div className="bg-[#5a0b0b] py-4 text-center border-t border-red-900/50">
        <p className="text-white/50 text-[9px] font-bold uppercase tracking-[0.2em]">
          © 2026 Mandato Participativo - Todos os direitos reservados
        </p>
      </div>
    </footer>
  )
}

export default Footer