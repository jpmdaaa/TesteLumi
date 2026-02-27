import { ExtractedInvoiceData } from '../domain/invoice.types';

export const INVOICE_JSON_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    numero_cliente: { type: 'string' },
    mes_referencia: { type: 'string' },
    energia_eletrica: {
      type: 'object',
      additionalProperties: false,
      properties: {
        kwh: { type: 'number' },
        valor: { type: 'number' },
      },
      required: ['kwh', 'valor'],
    },
    energia_sceee_sem_icms: {
      type: 'object',
      additionalProperties: false,
      properties: {
        kwh: { type: 'number' },
        valor: { type: 'number' },
      },
      required: ['kwh', 'valor'],
    },
    energia_compensada_gd_i: {
      type: 'object',
      additionalProperties: false,
      properties: {
        kwh: { type: 'number' },
        valor: { type: 'number' },
      },
      required: ['kwh', 'valor'],
    },
    contrib_ilum_publica_municipal: {
      type: 'object',
      additionalProperties: false,
      properties: {
        valor: { type: 'number' },
      },
      required: ['valor'],
    },
  },
  required: [
    'numero_cliente',
    'mes_referencia',
    'energia_eletrica',
    'energia_sceee_sem_icms',
    'energia_compensada_gd_i',
    'contrib_ilum_publica_municipal',
  ],
} as const;

export const INVOICE_EXTRACTION_PROMPT = `
Voce e um extrator especialista em faturas de energia eletrica brasileiras.
Sua tarefa e ler o PDF anexado e retornar somente JSON valido.

REGRAS OBRIGATORIAS:
1. Responda com um unico objeto JSON.
2. Nao inclua markdown, comentarios, explicacoes ou texto fora do JSON.
3. Respeite exatamente os nomes de campos e estrutura solicitados.
4. Valores numericos devem ser numericos (sem simbolos, sem string, sem separador de milhar).
5. Se houver duvida, escolha o valor mais provavel visivel no documento.
6. O campo mes_referencia deve seguir o formato MMM/AAAA (ex: SET/2024).
7. O campo numero_cliente deve ser string preservando zeros a esquerda.

Formato de saida (estrito):
{
  "numero_cliente": string,
  "mes_referencia": string,
  "energia_eletrica": {
    "kwh": number,
    "valor": number
  },
  "energia_sceee_sem_icms": {
    "kwh": number,
    "valor": number
  },
  "energia_compensada_gd_i": {
    "kwh": number,
    "valor": number
  },
  "contrib_ilum_publica_municipal": {
    "valor": number
  }
}
`.trim();

export function parseStrictInvoiceJson(raw: string): ExtractedInvoiceData {
  return JSON.parse(raw) as ExtractedInvoiceData;
}