import type { EnergyDashboard, FinancialDashboard, Invoice } from '../types/invoice';
import { apiRequest } from './api-client';

// converte objeto de filtros em query string para a API
function buildQuery(params: Record<string, string>): string {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value.trim()) {
      searchParams.set(key, value.trim().toUpperCase());
    }
  });

  const query = searchParams.toString();
  return query ? `?${query}` : '';
}

export async function uploadInvoice(file: File): Promise<Invoice> {
  console.log('uploadInvoice (cliente): iniciando upload', file.name);
  const body = new FormData();
  body.append('file', file);

  return apiRequest<Invoice>('/invoices/upload', {
    method: 'POST',
    body,
  });
}

export async function listInvoices(filters: {
  numero_cliente: string;
  mes_referencia: string;
  mes_inicio: string;
  mes_fim: string;
}): Promise<Invoice[]> {
  console.log('listInvoices (cliente): filtros', filters);
  return apiRequest<Invoice[]>(`/invoices${buildQuery(filters)}`);
}

export async function getEnergyDashboard(): Promise<EnergyDashboard> {
  return apiRequest<EnergyDashboard>('/dashboard/energy');
}

export async function getFinancialDashboard(): Promise<FinancialDashboard> {
  return apiRequest<FinancialDashboard>('/dashboard/financial');
}