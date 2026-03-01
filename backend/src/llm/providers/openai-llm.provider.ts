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
  private readonly configService: ConfigService;

  constructor(configService: ConfigService) {
    this.configService = configService;
    this.apiKey = configService.get<string>('OPENAI_API_KEY');
    this.model = configService.get<string>('OPENAI_MODEL') ?? 'gpt-4.1';
  }

  async extractInvoiceDataFromPDF(fileBuffer: Buffer): Promise<ExtractedInvoiceData> {
    // modo de desenvolvimento local: retornar um mock se `LLM_MOCK=true` estiver setado
    const llmMock = this.configService.get<any>('LLM_MOCK');
    if (llmMock === true || llmMock === 'true') {
      this.logger.log('LLM mock ativo: retornando dados de fatura de exemplo');
      return {
        numero_cliente: '000123',
        mes_referencia: '02/2026',
        energia_eletrica: { kwh: 350.5, valor: 210.75 },
        energia_sceee_sem_icms: { kwh: 0, valor: 0 },
        energia_compensada_gd_i: { kwh: 0, valor: 0 },
        contrib_ilum_publica_municipal: { valor: 5.0 },
      } as ExtractedInvoiceData;
    }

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
