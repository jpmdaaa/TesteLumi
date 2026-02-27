import { useState } from 'react';
import { toast } from 'sonner';
import { UploadDropzone, type UploadStatus } from '../components/UploadDropzone';
import { useUploadInvoice } from '../hooks/use-upload-invoice';

export function Upload() {
  const { sendFile, uploadedInvoice, progress, loading, error } = useUploadInvoice();
  const [status, setStatus] = useState<UploadStatus>('idle');

  async function onSelect(file: File) {
    try {
      setStatus('uploading');
      const processingTimer = window.setTimeout(() => setStatus('processing'), 450);
      await sendFile(file);
      window.clearTimeout(processingTimer);
      setStatus('success');
      toast.success('Fatura recebida e processada com sucesso.');
    } catch {
      setStatus('error');
      toast.error('Falha no processamento da fatura.');
    }
  }

  return (
    <div className="space-y-6">
      <UploadDropzone status={status} progress={progress} onFileSelect={(file) => void onSelect(file)} />

      <section className="rounded-2xl border border-lumi-border bg-lumi-surface p-5 shadow-card">
        <h3 className="mb-2 text-sm font-medium text-lumi-muted">Estado atual</h3>
        <p className="text-base text-lumi-text">
          {error
            ? `Erro: ${error}`
            : status === 'success'
              ? 'Processamento finalizado com sucesso.'
              : status === 'processing' || status === 'uploading'
                ? 'Fatura em processamento...'
                : 'Aguardando envio de arquivo.'}
        </p>
        {uploadedInvoice ? (
          <pre className="mt-4 max-h-72 overflow-auto rounded-xl border border-lumi-border bg-lumi-card/60 p-3 text-xs text-lumi-muted">
            {JSON.stringify(uploadedInvoice, null, 2)}
          </pre>
        ) : null}
      </section>
    </div>
  );
}
