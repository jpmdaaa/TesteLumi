import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { getEnergyDashboard, getFinancialDashboard } from '../services/invoice-service';
import type { EnergyDashboard, FinancialDashboard } from '../types/invoice';
import { useAsyncState } from './use-async-state';

const emptyEnergy: EnergyDashboard = {
  consumo_energia_eletrica_kwh: 0,
  energia_compensada_kwh: 0,
};

const emptyFinancial: FinancialDashboard = {
  valor_total_sem_gd: 0,
  economia_gd: 0,
};

export function useDashboardData() {
  const [energy, setEnergy] = useState<EnergyDashboard>(emptyEnergy);
  const [financial, setFinancial] = useState<FinancialDashboard>(emptyFinancial);
  const { loading, error, start, fail, done } = useAsyncState();

  async function refresh(): Promise<void> {
    start();

    try {
      const [energyData, financialData] = await Promise.all([
        getEnergyDashboard(),
        getFinancialDashboard(),
      ]);

      setEnergy(energyData);
      setFinancial(financialData);
      done();
    } catch (refreshError) {
      fail((refreshError as Error).message);
      toast.error('Nao foi possivel carregar o dashboard.');
    }
  }

  useEffect(() => {
    void refresh();
  }, []);

  return {
    energy,
    financial,
    loading,
    error,
    refresh,
  };
}