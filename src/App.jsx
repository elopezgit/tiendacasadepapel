import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './index.css';

import { CarritoProvider } from './context/CarritoContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import SplashScreen from './components/SplashScreen';

// Tienda pública
import Home from './pages/tienda/Home';
import ConfirmacionPedido from './pages/tienda/ConfirmacionPedido';

// Backoffice
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import AdminCategorias from './pages/admin/AdminCategorias';
import AdminSubcategorias from './pages/admin/AdminSubcategorias';
import AdminProductos from './pages/admin/AdminProductos';
import AdminPedidos from './pages/admin/AdminPedidos';
import AdminDetallePedido from './pages/admin/AdminDetallePedido';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/admin/login" replace />;
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/confirmacion/:id" element={<ConfirmacionPedido />} />
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/admin/categorias" element={<ProtectedRoute><AdminCategorias /></ProtectedRoute>} />
        <Route path="/admin/subcategorias" element={<ProtectedRoute><AdminSubcategorias /></ProtectedRoute>} />
        <Route path="/admin/productos" element={<ProtectedRoute><AdminProductos /></ProtectedRoute>} />
        <Route path="/admin/pedidos" element={<ProtectedRoute><AdminPedidos /></ProtectedRoute>} />
        <Route path="/admin/pedidos/:id" element={<ProtectedRoute><AdminDetallePedido /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default function App() {
  const [splashDone, setSplashDone] = useState(false);

  return (
    <AuthProvider>
      <CarritoProvider>
        {!splashDone && <SplashScreen onDone={() => setSplashDone(true)} />}
        {splashDone && <AppRoutes />}
        <ToastContainer
          position="bottom-right"
          autoClose={3000}
          theme="dark"
          toastStyle={{ fontFamily: 'Inter, sans-serif' }}
        />
      </CarritoProvider>
    </AuthProvider>
  );
}
