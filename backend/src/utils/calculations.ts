/*
  Utilitários de cálculo para faturas
  Comentários em português para documentar cada função.
*/
import { CalculatedInvoiceMetrics, ExtractedInvoiceData } from '../domain/invoice.types';

// calcula métricas básicas usadas no armazenamento e dashboard
export function calculateInvoiceMetrics(data: ExtractedInvoiceData): CalculatedInvoiceMetrics {
  console.log('calculateInvoiceMetrics: recebendo dados', {
    energia: data.energia_eletrica.kwh,
    sceee: data.energia_sceee_sem_icms.kwh,
  });
  const consumoEnergiaEletrica = data.energia_eletrica.kwh + data.energia_sceee_sem_icms.kwh;
  const energiaCompensada = data.energia_compensada_gd_i.kwh;

  const valorTotalSemGD =
    data.energia_eletrica.valor +
    data.energia_sceee_sem_icms.valor +
    data.contrib_ilum_publica_municipal.valor;

  const economiaGD = data.energia_compensada_gd_i.valor;

  return {
    consumoEnergiaEletrica,
    energiaCompensada,
    valorTotalSemGD,
    economiaGD,
  };
}

const MONTHS_PT: Record<string, number> = {
  JAN: 1,
  FEV: 2,
  MAR: 3,
  ABR: 4,
  MAI: 5,
  JUN: 6,
  JUL: 7,
  AGO: 8,
  SET: 9,
  OUT: 10,
  NOV: 11,
  DEZ: 12,
};

export function toMonthIndex(monthRef: string): number {
  const [monthRaw, yearRaw] = monthRef.toUpperCase().split('/');
  const month = MONTHS_PT[monthRaw];
  const year = Number(yearRaw);

  if (!month || !Number.isInteger(year)) {
    throw new Error(`mes_referencia invalido: ${monthRef}`);
  }

  return year * 12 + month;
}

export function monthIndexToRef(monthIndex: number): string {
  const year = Math.floor((monthIndex - 1) / 12);
  const month = monthIndex - year * 12;

  const monthEntry = Object.entries(MONTHS_PT).find(([, value]) => value === month);
  if (!monthEntry) {
    throw new Error(`indice de mes invalido: ${monthIndex}`);
  }

  return `${monthEntry[0]}/${year}`;
}

export function listMonthReferences(startRef: string, endRef: string): string[] {
  const start = toMonthIndex(startRef);
  const end = toMonthIndex(endRef);

  if (start > end) {
    throw new Error('intervalo de meses invalido');
  }

  const refs: string[] = [];
  for (let current = start; current <= end; current += 1) {
    refs.push(monthIndexToRef(current));
  }

  return refs;
}
