import { Inject, Injectable } from '@nestjs/common';
import { ExtractedInvoiceData } from '../domain/invoice.types';
import { LLM_PROVIDER, LlmProvider } from './llm.provider';

@Injectable()
export class LlmService {
  constructor(@Inject(LLM_PROVIDER) private readonly provider: LlmProvider) {}

  extractInvoiceDataFromPDF(fileBuffer: Buffer): Promise<ExtractedInvoiceData> {
    return this.provider.extractInvoiceDataFromPDF(fileBuffer);
  }
}