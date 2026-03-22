import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import SolicitacaoForm from './SolicitacaoForm'

function Header() {
  const { user, logout } = useAuth()
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <header className="w-full shadow-2xl sticky top-0 z-50">
      {/* Faixa Superior - Localização */}
      <div className="bg-[#5a0b0b] text-white text-[10px] py-1 text-center font-bold uppercase tracking-widest border-b border-red-900/50">
        Câmara Municipal de Maricá - RJ
      </div>

      {/* Bloco Principal - Degradê Vermelho */}
      <div className="bg-gradient-to-r from-[#8b0000] via-[#b22222] to-[#8b0000] p-4">
        <div className="container mx-auto flex flex-wrap justify-between items-center gap-4">
          
          {/* Logo e Nome do Vereador */}
          <Link to="/" className="flex items-center gap-4 group">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center border-2 border-white/20 shadow-xl overflow-hidden">
               <img 
                src="https://upload.wikimedia.org/wikipedia/commons/c/c3/PT_%28Brazil%29_logo_2021.svg" 
                alt="Logo PT"
                className="w-[75%] h-[75%] object-contain" 
              />
            </div>
            <div className="text-white">
              <h1 className="text-3xl md:text-4xl font-black uppercase leading-none tracking-tighter">
                Vereador <br /> <span className="text-4xl md:text-5xl italic">Hadesh</span>
              </h1>
              <p className="text-[9px] md:text-[10px] font-bold uppercase mt-1 tracking-tight opacity-90">
                Mandato Participativo • PT Maricá 
              </p>
            </div>
          </Link>

          {/* Área Direita - Busca e Card de Contato */}
          <div className="hidden lg:flex flex-col gap-3">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Pesquisar..." 
                className="w-64 py-1.5 px-4 rounded-md text-sm bg-white text-gray-900 outline-none shadow-inner border-none"
              />
              <span className="absolute right-3 top-2 text-gray-400">🔍</span>
            </div>

            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-white/10 border border-white/40 rounded-lg p-2 flex items-center gap-3 backdrop-blur-sm hover:bg-white/20 transition-all text-left"
            >
              <div className="text-white text-xl font-bold">★</div>
              <div className="text-white text-[10px] leading-tight font-bold uppercase">
                <p className="text-sm font-black text-white">Fale com Hadesh</p>
                <p className="opacity-80 text-white">Envie suas sugestões e demandas!</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Menu de Navegação Inferior */}
      <nav className="bg-[#8b0000] border-t border-white/10 text-white">
        <div className="container mx-auto">
          <ul className="flex flex-wrap justify-center md:justify-start items-center text-[11px] font-bold uppercase tracking-wider">
            <li className="px-4 py-3 hover:bg-red-800 transition-colors border-r border-white/5">
              <Link to="/">Home</Link>
            </li>

            <li className="px-4 py-3 hover:bg-red-800 transition-colors border-r border-white/5">
              <Link to="/biografia">Biografia</Link>
            </li>
            
            <li className="px-4 py-3 hover:bg-red-800 transition-colors border-r border-white/5">
              <Link to="/atuacao">Atuação no PT</Link>
            </li>

            <li className="px-4 py-3 hover:bg-red-800 transition-colors border-r border-white/5 font-black">
              <button onClick={() => setIsModalOpen(true)}>Gabinete Digital</button>
            </li>

            <li className="px-4 py-3 hover:bg-red-800 transition-colors border-r border-white/5">
              <Link to="/projetos">Projetos</Link>
            </li>

            <li className="px-4 py-3 hover:bg-red-800 transition-colors border-r border-white/5">
              <Link to="/noticias">Notícias</Link>
            </li>

            {/* LINK ATUALIZADO: CONTATO */}
            <li className="px-4 py-3 hover:bg-red-800 transition-colors">
              <Link to="/contato">Contato</Link>
            </li>
            
            <li className="ml-auto px-6">
              {user ? (
                <div className="flex items-center gap-3">
                   <span className="text-[9px] opacity-70">OLÁ, {user.displayName?.split(' ')[0].toUpperCase()}</span>
                   <button 
                    onClick={logout} 
                    className="bg-black/20 hover:bg-black/40 px-3 py-1 rounded text-[9px] transition-all underline"
                   >
                     SAIR
                   </button>
                </div>
              ) : (
                <Link 
                  to="/login" 
                  className="bg-white text-red-900 px-4 py-1.5 rounded-md hover:bg-gray-100 transition-all font-black"
                >
                  LOGIN
                </Link>
              )}
            </li>
          </ul>
        </div>
      </nav>

      {/* Renderização Condicional do Modal */}
      {isModalOpen && (
        <SolicitacaoForm close={() => setIsModalOpen(false)} />
      )}
    </header>
  )
}

export default Header