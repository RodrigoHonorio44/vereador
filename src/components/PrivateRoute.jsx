import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useState, useEffect } from 'react'
import { db } from '../config/firebase' // CAMINHO CORRIGIDO AQUI
import { doc, getDoc } from 'firebase/firestore'

function PrivateRoute({ children }) {
  const { user, loading } = useAuth()
  const [isAdmin, setIsAdmin] = useState(null)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    const verifyRole = async () => {
      if (user) {
        try {
          // Busca o documento do usuário pelo UID no Firestore
          const userRef = doc(db, "usuarios", user.uid)
          const userSnap = await getDoc(userRef)
          
          if (userSnap.exists() && userSnap.data().role === "admin") {
            setIsAdmin(true)
          } else {
            setIsAdmin(false)
          }
        } catch (error) {
          console.error("Erro na verificação:", error)
          setIsAdmin(false)
        }
      } else {
        setIsAdmin(false)
      }
      setChecking(false)
    }

    if (!loading) {
      verifyRole()
    }
  }, [user, loading])

  // Enquanto estiver carregando o Auth ou verificando o Firestore
  if (loading || checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#8b0000]">
        <div className="text-white font-black animate-pulse uppercase tracking-widest text-center p-4">
          Verificando Credenciais do Gabinete...
        </div>
      </div>
    )
  }

  // Se não for admin ou não estiver logado, manda para o Login
  if (!user || !isAdmin) {
    return <Navigate to="/login" />
  }

  // Se for admin, libera a página protegida
  return children
}

export default PrivateRoute