export interface Invoice {
  id: string;
  numeroCliente: string;
  mesReferencia: string;
  energiaEletricaKwh: number;
  energiaEletricaValor: number;
  energiaSceeeKwh: number;
  energiaSceeeValor: number;
  energiaCompensadaKwh: number;
  energiaCompensadaValor: number;
  contribIluminacaoValor: number;
  consumoEnergiaEletrica: number;
  energiaCompensada: number;
  valorTotalSemGd: number;
  economiaGd: number;
  createdAt: string;
}

export interface EnergyDashboard {
  consumo_energia_eletrica_kwh: number;
  energia_compensada_kwh: number;
}

export interface FinancialDashboard {
  valor_total_sem_gd: number;
  economia_gd: number;
}