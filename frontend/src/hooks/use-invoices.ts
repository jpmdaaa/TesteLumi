import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { listInvoices } from '../services/invoice-service';
import type { Invoice } from '../types/invoice';
import { useAsyncState } from './use-async-state';

export interface InvoiceFilters {
  numero_cliente: string;
  mes_referencia: string;
  mes_inicio: string;
  mes_fim: string;
}

const initialFilters: InvoiceFilters = {
  numero_cliente: '',
  mes_referencia: '',
  mes_inicio: '',
  mes_fim: '',
};

export function useInvoices() {
  // estado local para filtros e resultados
  const [filters, setFilters] = useState<InvoiceFilters>(initialFilters);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const { loading, error, start, fail, done } = useAsyncState();

  async function fetchInvoices(customFilters = filters): Promise<void> {
    console.log('useInvoices.fetchInvoices: iniciando', customFilters);
    start();

    try {
      const data = await listInvoices(customFilters);
      setInvoices(data);
      console.log('useInvoices.fetchInvoices: recebidos', data.length, 'registros');
      done();
    } catch (fetchError) {
      console.error('useInvoices.fetchInvoices: erro', fetchError);
      fail((fetchError as Error).message);
      toast.error('Nao foi possivel carregar as faturas.');
    }
  }

  useEffect(() => {
    void fetchInvoices(initialFilters);
  }, []);

  return {
    filters,
    setFilters,
    invoices,
    fetchInvoices,
    loading,
    error,
  };
}