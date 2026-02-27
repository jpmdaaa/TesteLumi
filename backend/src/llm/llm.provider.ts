import { ExtractedInvoiceData } from '../domain/invoice.types';

export const LLM_PROVIDER = Symbol('LLM_PROVIDER');

export interface LlmProvider {
  extractInvoiceDataFromPDF(fileBuffer: Buffer): Promise<ExtractedInvoiceData>;
}