import { createContext, useContext, useEffect, useState } from "react";
import { auth, db } from "../config/firebase";
import { 
  onAuthStateChanged, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut 
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  // Função para Login e Cadastro Automático
  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const loggedUser = result.user;

      // Referência pelo UID real do Google
      const docRef = doc(db, "usuarios", loggedUser.uid);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        // Se for novo, cadastra com role "user" (segurança)
        await setDoc(docRef, {
          nome: loggedUser.displayName.toLowerCase(),
          email: loggedUser.email.toLowerCase(),
          role: "user",
          createdAt: new Date()
        });
        setRole("user");
      } else {
        // Se já existir, apenas carrega o role atual (admin ou user)
        setRole(docSnap.data().role);
      }
    } catch (error) {
      console.error("Erro no login com Google:", error);
    }
  };

  const logout = () => signOut(auth);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        // Busca o role direto do Firestore para manter a sessão segura
        const docRef = doc(db, "usuarios", currentUser.uid);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setRole(docSnap.data().role);
        }
      } else {
        setUser(null);
        setRole(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, role, loading, loginWithGoogle, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);