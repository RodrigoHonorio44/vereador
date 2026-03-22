import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import AtuacaoPt from './pages/AtuacaoPt';
import BiografiaHadesh from './pages/BiografiaHadesh';
import AdminPanel from './pages/admin/AdminPanel'; 
import PrivateRoute from './components/PrivateRoute'; 
import NoticiaDetalhe from './pages/NoticiaDetalhe'; 

// 1. Importe o componente da página de Contato
import Contato from './pages/Contato'; 

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rota principal */}
        <Route path="/" element={<Home />} />
        
        {/* Rota Atuação no PT */}
        <Route path="/atuacao" element={<AtuacaoPt />} />

        {/* ROTA DA BIOGRAFIA */}
        <Route path="/biografia" element={<BiografiaHadesh />} />

        {/* ROTA DE CONTATO (ADICIONADA AQUI) */}
        <Route path="/contato" element={<Contato />} />

        {/* ROTA DINÂMICA DA NOTÍCIA */}
        {/* O :id permite que a página saiba qual notícia carregar */}
        <Route path="/noticia/:id" element={<NoticiaDetalhe />} />
        
        {/* Rota de login */}
        <Route path="/login" element={<Login />} />

        {/* Rota Administrativa Protegida */}
        <Route 
          path="/admin" 
          element={
            <PrivateRoute>
              <AdminPanel />
            </PrivateRoute>
          } 
        />
        
        {/* Rota de segurança: se digitar qualquer coisa errada, volta para Home */}
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;