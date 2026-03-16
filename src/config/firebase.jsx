import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCghm4YknekWNiM1J6pdGLXWNy0_R-sck8",
  authDomain: "vereador-32f8a.firebaseapp.com",
  projectId: "vereador-32f8a",
  storageBucket: "vereador-32f8a.firebasestorage.app",
  messagingSenderId: "579645217635",
  appId: "1:579645217635:web:e0081ed990c7f1545bd156"
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);

// Exporta os serviços para usar nos seus componentes
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;