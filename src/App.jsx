import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import AdminPanel from './pages/admin/AdminPanel'; // Importando seu futuro painel
import PrivateRoute from './components/PrivateRoute'; // Importando o segurança da rota

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rota aberta para o cidadão de Maricá enviar solicitações */}
        <Route path="/" element={<Home />} />
        
        {/* Rota para identificação do usuário/admin */}
        <Route path="/login" element={<Login />} />

        {/* Rota Administrativa Protegida: 
            O PrivateRoute verifica o seu role="admin" antes de liberar 
        */}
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