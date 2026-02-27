import type { Invoice } from '../types/invoice';

interface InvoicesTableProps {
  data: Invoice[];
  loading: boolean;
}

export function InvoicesTable({ data, loading }: InvoicesTableProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-lumi-border bg-lumi-surface shadow-card">
      <div className="max-h-[560px] overflow-auto">
        <table className="w-full text-sm">
          <thead className="sticky top-0 z-10 bg-[#0f3027] text-left text-lumi-muted">
            <tr>
              <th className="px-4 py-3 font-medium">Cliente</th>
              <th className="px-4 py-3 font-medium">Mes</th>
              <th className="px-4 py-3 font-medium">Consumo</th>
              <th className="px-4 py-3 font-medium">Energia Compensada</th>
              <th className="px-4 py-3 font-medium">Total sem GD</th>
              <th className="px-4 py-3 font-medium">Economia GD</th>
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 7 }).map((_, i) => (
                  <tr key={i} className="border-t border-lumi-border">
                    <td colSpan={6} className="px-4 py-3">
                      <div className="h-7 animate-pulse rounded-lg bg-lumi-hover/60" />
                    </td>
                  </tr>
                ))
              : null}

            {!loading && data.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-14 text-center text-lumi-muted">
                  Nenhuma fatura encontrada. Ajuste os filtros e tente novamente.
                </td>
              </tr>
            ) : null}

            {!loading
              ? data.map((row) => (
                  <tr key={row.id} className="border-t border-lumi-border text-lumi-text transition hover:bg-lumi-hover/60">
                    <td className="px-4 py-3">{row.numeroCliente}</td>
                    <td className="px-4 py-3">{row.mesReferencia}</td>
                    <td className="px-4 py-3">{row.consumoEnergiaEletrica}</td>
                    <td className="px-4 py-3">{row.energiaCompensada}</td>
                    <td className="px-4 py-3">R$ {row.valorTotalSemGd.toFixed(2)}</td>
                    <td className="px-4 py-3 text-lumi-highlight">R$ {row.economiaGd.toFixed(2)}</td>
                  </tr>
                ))
              : null}
          </tbody>
        </table>
      </div>
    </section>
  );
}