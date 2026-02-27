export class InvoiceEntity {
  id!: string;
  numero_cliente!: string;
  mes_referencia!: string;

  energia_eletrica_kwh!: number;
  energia_eletrica_valor!: number;

  energia_sceee_kwh!: number;
  energia_sceee_valor!: number;

  energia_compensada_kwh!: number;
  energia_compensada_valor!: number;

  contrib_iluminacao_valor!: number;

  consumo_energia_eletrica!: number;
  energia_compensada!: number;
  valor_total_sem_gd!: number;
  economia_gd!: number;

  created_at!: Date;
}