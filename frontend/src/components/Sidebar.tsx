import { motion } from 'framer-motion';
import {
  BarChart3,
  FileStack,
  UploadCloud,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '../lib';

const items = [
  { to: '/upload', label: 'Upload de Faturas', icon: UploadCloud },
  { to: '/invoices', label: 'Biblioteca de Faturas', icon: FileStack },
  { to: '/dashboard', label: 'Dashboard Analytics', icon: BarChart3 },
];

export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[240px] border-r border-lumi-border bg-lumi-card/90 p-4 backdrop-blur-xl lg:block">
      <div className="mb-10 flex items-center gap-3 rounded-xl border border-lumi-border bg-lumi-hover/40 p-3">
        <img src="/logo-lumi.png" alt="Logo Lumi" className="h-10 w-10 rounded-lg object-cover" />
        <div>
          <p className="text-sm font-semibold text-lumi-text">Lumi Platform</p>
          <p className="text-xs text-lumi-muted">Energy Intelligence</p>
        </div>
      </div>

      <nav className="space-y-2">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'group relative flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm transition-all',
                isActive
                  ? 'border-lumi-primary/50 bg-lumi-primary/15 text-lumi-text'
                  : 'border-transparent text-lumi-muted hover:border-lumi-border hover:bg-lumi-hover hover:text-lumi-text',
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon className="h-4 w-4" />
                <span>{label}</span>
                {isActive ? (
                  <motion.div
                    layoutId="active-sidebar"
                    className="absolute inset-0 -z-10 rounded-xl bg-lumi-primary/10"
                    transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                  />
                ) : null}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
