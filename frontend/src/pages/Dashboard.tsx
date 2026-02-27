import { BarChart3, BatteryCharging, Coins, Leaf } from 'lucide-react';
import { DashboardCharts } from '../components/DashboardCharts';
import { MetricCard } from '../components/MetricCard';
import { useDashboardData } from '../hooks/use-dashboard-data';

export function Dashboard() {
  const { energy, financial } = useDashboardData();

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Consumo Total"
          value={`${energy.consumo_energia_eletrica_kwh.toFixed(0)} kWh`}
          description="Consumo agregado em energia eletrica"
          icon={<BatteryCharging className="h-5 w-5" />}
        />
        <MetricCard
          title="Energia Compensada"
          value={`${energy.energia_compensada_kwh.toFixed(0)} kWh`}
          description="Geracao distribuida compensada"
          icon={<Leaf className="h-5 w-5" />}
        />
        <MetricCard
          title="Economia GD"
          value={`R$ ${financial.economia_gd.toFixed(2)}`}
          description="Economia obtida com GD"
          icon={<BarChart3 className="h-5 w-5" />}
        />
        <MetricCard
          title="Valor Total"
          value={`R$ ${financial.valor_total_sem_gd.toFixed(2)}`}
          description="Total financeiro sem GD"
          icon={<Coins className="h-5 w-5" />}
        />
      </section>

      <DashboardCharts
        consumo={energy.consumo_energia_eletrica_kwh}
        compensada={energy.energia_compensada_kwh}
        totalSemGd={financial.valor_total_sem_gd}
        economiaGd={financial.economia_gd}
      />
    </div>
  );
}