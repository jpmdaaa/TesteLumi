import { motion } from 'framer-motion';
import { FileUp, Loader2 } from 'lucide-react';
import { useRef, useState } from 'react';
import { Button } from './Button';
import { cn } from '../lib';

export type UploadStatus = 'idle' | 'uploading' | 'processing' | 'success' | 'error';

interface UploadDropzoneProps {
  status: UploadStatus;
  progress: number;
  onFileSelect: (file: File) => void;
}

export function UploadDropzone({ status, progress, onFileSelect }: UploadDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const busy = status === 'uploading' || status === 'processing';

  function handleFile(file?: File | null) {
    if (!file) return;
    onFileSelect(file);
  }

  return (
    <section className="rounded-2xl border border-lumi-border bg-lumi-surface p-8 shadow-card">
      <motion.div
        whileHover={{ scale: 1.003 }}
        className={cn(
          'rounded-2xl border-2 border-dashed p-10 text-center transition',
          isDragging ? 'border-lumi-highlight bg-lumi-primary/10' : 'border-lumi-border bg-lumi-card/40',
        )}
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setIsDragging(false);
          handleFile(event.dataTransfer.files?.[0]);
        }}
      >
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-lumi-primary/15 text-lumi-primary">
          {busy ? <Loader2 className="h-8 w-8 animate-spin" /> : <FileUp className="h-8 w-8" />}
        </div>

        <h2 className="text-lg font-semibold text-lumi-text">Arraste sua fatura PDF ou clique para enviar</h2>
        <p className="mt-1 text-sm text-lumi-muted">Leitura automatica via IA multimodal com extracao estruturada.</p>

        <input
          ref={inputRef}
          type="file"
          hidden
          accept="application/pdf"
          onChange={(event) => handleFile(event.target.files?.[0])}
        />

        <div className="mt-6">
          <Button onClick={() => inputRef.current?.click()} disabled={busy}>
            Selecionar PDF
          </Button>
        </div>

        {busy || progress > 0 ? (
          <div className="mx-auto mt-6 max-w-xl">
            <div className="h-2 overflow-hidden rounded-full bg-lumi-border">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                className="h-full bg-lumi-gradient"
              />
            </div>
            <p className="mt-2 text-xs text-lumi-muted">{status === 'uploading' ? 'Enviando' : 'Processando'}... {progress}%</p>
          </div>
        ) : null}
      </motion.div>
    </section>
  );
}