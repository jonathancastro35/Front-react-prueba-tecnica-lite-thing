import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavbarApp from './components/NavbarApp';
import { EmpresaPage } from './pages/EmpresaPage';
import { ClientelitePage } from './pages/ClientelitePage';
import { ProductolitePage } from './pages/ProductolitePage';
import { CategorialitePage } from './pages/CategorialitePage';
import { ProductocategoriaPage } from './pages/ProductocategoriaPage';
import { OrdenPage } from './pages/OrdenPage';
import { InventariolitePage } from './pages/InventariolitePage';
import { ClientExternoPage } from './pages/ClientExternoLitePage';
import { ClientExternoLoginPage } from './pages/ClientExternoLoginPage';
import './index.css';

const App: React.FC = () => {
  return (
    <Router>
      <NavbarApp />
      <Routes>
        <Route path="/empresas" element={<EmpresaPage />} />
        <Route path="/clientes" element={<ClientelitePage />} />
        <Route path="/productos" element={<ProductolitePage />} />
        <Route path="/categorias" element={<CategorialitePage />} />
        <Route path="/productoscategorias" element={<ProductocategoriaPage />} />
        <Route path="/ordenesproductos" element={<OrdenPage />} />
        <Route path="/inventario" element={<InventariolitePage />} />
        <Route path="/clientesexternos" element={<ClientExternoPage />} />
        <Route path="/loginclientesexternos" element={<ClientExternoLoginPage />} />
      </Routes>
    </Router>
  );
};

export default App;