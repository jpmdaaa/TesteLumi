import { useState } from 'react';
import type { Invoice } from '../types/invoice';
import { uploadInvoice } from '../services/invoice-service';
import { useAsyncState } from './use-async-state';

export function useUploadInvoice(onUploaded?: (invoice: Invoice) => void) {
  const [progress, setProgress] = useState(0);
  const [uploadedInvoice, setUploadedInvoice] = useState<Invoice | null>(null);
  const { loading, error, start, fail, done } = useAsyncState();

  async function sendFile(file: File): Promise<void> {
    start();
    setProgress(10);

    const timer = window.setInterval(() => {
      setProgress((value) => (value < 90 ? value + 10 : value));
    }, 200);

    try {
      const result = await uploadInvoice(file);
      setProgress(100);
      setUploadedInvoice(result);
      onUploaded?.(result);
      done();
    } catch (uploadError) {
      fail((uploadError as Error).message);
      throw uploadError;
    } finally {
      window.clearInterval(timer);
      window.setTimeout(() => setProgress(0), 600);
    }
  }

  return {
    sendFile,
    uploadedInvoice,
    progress,
    loading,
    error,
  };
}
