import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

function Login() {
  const { user, role, loginWithGoogle } = useAuth()
  const navigate = useNavigate()

  // O useEffect monitora o login. Assim que o Firebase responder, ele te direciona.
  useEffect(() => {
    if (user && role) {
      if (role === 'admin') {
        navigate('/admin') // Se for você (admin), vai direto pro painel
      } else {
        navigate('/') // Se for um usuário comum, vai pra home
      }
    }
  }, [user, role, navigate])

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      
      <main className="flex-grow flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl border border-gray-100 p-10 text-center">
          <div className="mb-8">
            <h2 className="text-3xl font-black text-red-700 uppercase italic tracking-tighter">Acesso Restrito</h2>
            <p className="text-gray-500 text-sm mt-2">Identifique-se para acessar o Gabinete Digital</p>
          </div>

          <div className="space-y-6">
            <button 
              onClick={loginWithGoogle}
              className="w-full bg-white border-2 border-gray-100 text-gray-700 font-bold py-4 rounded-2xl flex items-center justify-center gap-3 hover:bg-gray-50 hover:border-red-200 transition-all shadow-sm active:scale-95 uppercase tracking-wide"
            >
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-6" alt="Google" />
              Entrar com Google
            </button>

            <div className="bg-red-50 p-4 rounded-xl border border-red-100">
              <p className="text-[10px] text-red-700 font-bold uppercase leading-tight">
                Atenção: Apenas contas autorizadas possuem acesso ao painel de gestão de demandas.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Login