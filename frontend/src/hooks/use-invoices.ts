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
      let msg = (fetchError as Error).message || 'Erro desconhecido';

      // detect common validation problems and show a clearer text
      if (msg.includes('mes_referencia')) {
        msg =
          'O campo "mês de referência" precisa estar no formato MMM/AAAA, por exemplo SET/2024.';
      }

      fail(msg);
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