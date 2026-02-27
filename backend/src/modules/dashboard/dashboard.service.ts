import { Injectable } from '@nestjs/common';
import { InvoicesRepository } from '../invoices/invoices.repository';

@Injectable()
export class DashboardService {
  constructor(private readonly invoicesRepository: InvoicesRepository) {}

  async getEnergyDashboard(): Promise<{
    consumo_energia_eletrica_kwh: number;
    energia_compensada_kwh: number;
  }> {
    const totals = await this.invoicesRepository.aggregateTotals();

    return {
      consumo_energia_eletrica_kwh: totals._sum.consumoEnergiaEletrica ?? 0,
      energia_compensada_kwh: totals._sum.energiaCompensada ?? 0,
    };
  }

  async getFinancialDashboard(): Promise<{
    valor_total_sem_gd: number;
    economia_gd: number;
  }> {
    const totals = await this.invoicesRepository.aggregateTotals();

    return {
      valor_total_sem_gd: totals._sum.valorTotalSemGd ?? 0,
      economia_gd: totals._sum.economiaGd ?? 0,
    };
  }
}