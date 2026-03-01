// componente principal da aplicação React, rotas em português
import { Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './layout/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { Invoices } from './pages/Invoices';
import { Upload } from './pages/Upload';

export function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/upload" element={<Upload />} />
        <Route path="/invoices" element={<Invoices />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
}