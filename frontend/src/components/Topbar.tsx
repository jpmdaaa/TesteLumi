import { Activity, CircleUserRound } from 'lucide-react';
import { useEffect, useState } from 'react';

interface TopbarProps {
  title: string;
}

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

export function Topbar({ title }: TopbarProps) {
  const [online, setOnline] = useState(false);

  useEffect(() => {
    let active = true;

    async function checkApi() {
      try {
        const response = await fetch(`${API_BASE}/dashboard/energy`);
        if (active) {
          setOnline(response.ok);
        }
      } catch {
        if (active) {
          setOnline(false);
        }
      }
    }

    void checkApi();
    const interval = window.setInterval(() => void checkApi(), 15000);

    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  return (
    <header className="sticky top-0 z-20 border-b border-lumi-border bg-lumi-bg/90 px-5 py-4 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4">
        <h1 className="text-xl font-semibold tracking-tight text-lumi-text md:text-2xl">{title}</h1>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-xl border border-lumi-border bg-lumi-card px-3 py-2 text-xs">
            <Activity className={`h-3.5 w-3.5 ${online ? 'text-lumi-highlight' : 'text-red-400'}`} />
            <span className="text-lumi-muted">API {online ? 'online' : 'offline'}</span>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-lumi-border bg-lumi-card px-3 py-2">
            <CircleUserRound className="h-5 w-5 text-lumi-muted" />
            <div className="leading-tight">
              <p className="text-xs font-medium text-lumi-text">Ana Dev</p>
              <p className="text-[11px] text-lumi-muted">Admin</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}