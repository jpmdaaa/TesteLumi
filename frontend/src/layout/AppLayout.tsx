import { AnimatePresence, motion } from 'framer-motion';
import { BarChart3, FileStack, UploadCloud } from 'lucide-react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { Topbar } from '../components/Topbar';

const titles: Record<string, string> = {
  '/upload': 'Upload de Faturas',
  '/invoices': 'Biblioteca de Faturas',
  '/dashboard': 'Dashboard Analytics',
};

export function AppLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-lumi-bg">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_right,rgba(30,226,138,0.12),transparent_40%)]" />
      <div className="relative min-h-screen lg:pl-[240px]">
        <Sidebar />

        <div className="flex min-h-screen min-w-0 flex-1 flex-col">
          <Topbar title={titles[location.pathname] ?? 'Lumi Platform'} />
          <main className="mx-auto w-full max-w-7xl flex-1 p-5 lg:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </main>

          <nav className="grid grid-cols-3 border-t border-lumi-border bg-lumi-card/90 p-2 lg:hidden">
            <NavLink to="/upload" className="flex flex-col items-center gap-1 rounded-lg py-2 text-xs text-lumi-muted hover:bg-lumi-hover">
              <UploadCloud className="h-4 w-4" />
              Upload
            </NavLink>
            <NavLink to="/invoices" className="flex flex-col items-center gap-1 rounded-lg py-2 text-xs text-lumi-muted hover:bg-lumi-hover">
              <FileStack className="h-4 w-4" />
              Faturas
            </NavLink>
            <NavLink to="/dashboard" className="flex flex-col items-center gap-1 rounded-lg py-2 text-xs text-lumi-muted hover:bg-lumi-hover">
              <BarChart3 className="h-4 w-4" />
              Analytics
            </NavLink>
          </nav>
        </div>
      </div>
    </div>
  );
}
