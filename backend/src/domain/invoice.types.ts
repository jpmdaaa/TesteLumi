export type MonthRef = `${string}/${string}`;

export interface ExtractedInvoiceData {
  numero_cliente: string;
  mes_referencia: MonthRef;
  energia_eletrica: {
    kwh: number;
    valor: number;
  };
  energia_sceee_sem_icms: {
    kwh: number;
    valor: number;
  };
  energia_compensada_gd_i: {
    kwh: number;
    valor: number;
  };
  contrib_ilum_publica_municipal: {
    valor: number;
  };
}

export interface CalculatedInvoiceMetrics {
  consumoEnergiaEletrica: number;
  energiaCompensada: number;
  valorTotalSemGD: number;
  economiaGD: number;
}