import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface MetricCardProps {
  title: string;
  value: string;
  description: string;
  icon: ReactNode;
}

export function MetricCard({ title, value, description, icon }: MetricCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className="rounded-2xl border border-lumi-border bg-lumi-surface p-5 shadow-card"
    >
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-lumi-muted">{title}</p>
        <span className="rounded-lg bg-lumi-primary/15 p-2 text-lumi-primary">{icon}</span>
      </div>
      <p className="text-2xl font-semibold text-lumi-text">{value}</p>
      <p className="mt-1 text-xs text-lumi-muted">{description}</p>
    </motion.article>
  );
}