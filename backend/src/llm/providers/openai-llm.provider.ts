import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import { toFile } from 'openai/uploads';
import { ExtractedInvoiceData } from '../../domain/invoice.types';
import { INVOICE_EXTRACTION_PROMPT, INVOICE_JSON_SCHEMA, parseStrictInvoiceJson } from '../prompts';
import { LlmProvider } from '../llm.provider';

@Injectable()
export class OpenAiLlmProvider implements LlmProvider {
  private readonly logger = new Logger(OpenAiLlmProvider.name);
  private readonly apiKey?: string;
  private readonly model: string;

  constructor(configService: ConfigService) {
    this.apiKey = configService.get<string>('OPENAI_API_KEY');
    this.model = configService.get<string>('OPENAI_MODEL') ?? 'gpt-4.1';
  }

  async extractInvoiceDataFromPDF(fileBuffer: Buffer): Promise<ExtractedInvoiceData> {
    if (!this.apiKey) {
      throw new InternalServerErrorException('OPENAI_API_KEY nao configurada.');
    }

    try {
      const client = new OpenAI({ apiKey: this.apiKey });
      const upload = await client.files.create({
        file: await toFile(fileBuffer, 'invoice.pdf', { type: 'application/pdf' }),
        purpose: 'user_data',
      });

      const response = await client.responses.create({
        model: this.model,
        input: [
          {
            role: 'user',
            content: [
              {
                type: 'input_text',
                text: INVOICE_EXTRACTION_PROMPT,
              },
              {
                type: 'input_file',
                file_id: upload.id,
              },
            ],
          },
        ],
        text: {
          format: {
            type: 'json_schema',
            name: 'invoice_extraction',
            strict: true,
            schema: INVOICE_JSON_SCHEMA,
          },
        },
      });

      const rawJson = response.output_text;
      if (!rawJson) {
        throw new Error('LLM retornou resposta vazia.');
      }

      return parseStrictInvoiceJson(rawJson);
    } catch (error) {
      this.logger.error('Falha ao extrair dados da fatura via LLM.', error as Error);
      throw new InternalServerErrorException('Nao foi possivel extrair os dados da fatura.');
    }
  }
}
