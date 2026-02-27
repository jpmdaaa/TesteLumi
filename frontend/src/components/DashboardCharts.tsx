import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

interface DashboardChartsProps {
  consumo: number;
  compensada: number;
  totalSemGd: number;
  economiaGd: number;
}

export function DashboardCharts({ consumo, compensada, totalSemGd, economiaGd }: DashboardChartsProps) {
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <section className="h-[360px] rounded-2xl border border-lumi-border bg-lumi-surface p-5 shadow-card">
        <h3 className="mb-4 text-sm font-medium text-lumi-muted">Consumo vs Energia compensada</h3>
        <ResponsiveContainer width="100%" height="88%">
          <BarChart data={[{ nome: 'Energia', consumo, compensada }]}>
            <CartesianGrid stroke="#163D33" strokeDasharray="3 3" />
            <XAxis dataKey="nome" stroke="#9ED6C5" />
            <YAxis stroke="#9ED6C5" />
            <Tooltip />
            <Legend />
            <Bar dataKey="consumo" fill="#00C46A" radius={8} />
            <Bar dataKey="compensada" fill="#1EE28A" radius={8} />
          </BarChart>
        </ResponsiveContainer>
      </section>

      <section className="h-[360px] rounded-2xl border border-lumi-border bg-lumi-surface p-5 shadow-card">
        <h3 className="mb-4 text-sm font-medium text-lumi-muted">Valor total vs Economia GD</h3>
        <ResponsiveContainer width="100%" height="88%">
          <BarChart data={[{ nome: 'Financeiro', totalSemGd, economiaGd }]}>
            <CartesianGrid stroke="#163D33" strokeDasharray="3 3" />
            <XAxis dataKey="nome" stroke="#9ED6C5" />
            <YAxis stroke="#9ED6C5" />
            <Tooltip />
            <Legend />
            <Bar dataKey="totalSemGd" fill="#0E2A23" stroke="#1EE28A" radius={8} />
            <Bar dataKey="economiaGd" fill="#00C46A" radius={8} />
          </BarChart>
        </ResponsiveContainer>
      </section>
    </div>
  );
}