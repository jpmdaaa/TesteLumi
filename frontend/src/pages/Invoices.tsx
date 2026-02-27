import { Search } from 'lucide-react';
import { Button } from '../components/Button';
import { InvoicesTable } from '../components/InvoicesTable';
import { useInvoices } from '../hooks/use-invoices';

export function Invoices() {
  const { filters, setFilters, invoices, fetchInvoices, loading, error } = useInvoices();

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-lumi-border bg-lumi-surface p-5 shadow-card">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <input
            className="h-10 rounded-xl border border-lumi-border bg-lumi-card/70 px-3 text-sm outline-none transition focus:border-lumi-highlight"
            placeholder="numero_cliente"
            value={filters.numero_cliente}
            onChange={(e) => setFilters((s) => ({ ...s, numero_cliente: e.target.value }))}
          />
          <input
            className="h-10 rounded-xl border border-lumi-border bg-lumi-card/70 px-3 text-sm outline-none transition focus:border-lumi-highlight"
            placeholder="mes_referencia (SET/2024)"
            value={filters.mes_referencia}
            onChange={(e) => setFilters((s) => ({ ...s, mes_referencia: e.target.value }))}
          />
          <input
            className="h-10 rounded-xl border border-lumi-border bg-lumi-card/70 px-3 text-sm outline-none transition focus:border-lumi-highlight"
            placeholder="mes_inicio (AGO/2024)"
            value={filters.mes_inicio}
            onChange={(e) => setFilters((s) => ({ ...s, mes_inicio: e.target.value }))}
          />
          <input
            className="h-10 rounded-xl border border-lumi-border bg-lumi-card/70 px-3 text-sm outline-none transition focus:border-lumi-highlight"
            placeholder="mes_fim (SET/2024)"
            value={filters.mes_fim}
            onChange={(e) => setFilters((s) => ({ ...s, mes_fim: e.target.value }))}
          />
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-lumi-muted">{invoices.length} resultados</p>
          <Button onClick={() => void fetchInvoices()}>
            <Search className="h-4 w-4" />
            Buscar
          </Button>
        </div>

        {error ? <p className="mt-2 text-sm text-red-400">{error}</p> : null}
      </section>

      <InvoicesTable data={invoices} loading={loading} />
    </div>
  );
}