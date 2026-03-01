/*
  Serviço de faturas (InvoicesService)
  -> contém a lógica de negócio relacionada a faturas
  Comentários e logs em português para parecer mais natural
*/
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { Invoice, Prisma } from '@prisma/client';
import { LlmService } from '../../llm/llm.service';
import { calculateInvoiceMetrics, listMonthReferences } from '../../utils/calculations';
import { QueryInvoicesDto } from './dto/query-invoices.dto';
import { InvoicesRepository } from './invoices.repository';

@Injectable()
export class InvoicesService {
  // logger usado para registros de execução e erros
  private readonly logger = new Logger(InvoicesService.name);

  constructor(
    private readonly invoicesRepository: InvoicesRepository,
    private readonly llmService: LlmService,
  ) {}

  private isPdfFile(file?: Express.Multer.File): boolean {
    if (!file) {
      return false;
    }

    const byMime = typeof file.mimetype === 'string' && file.mimetype.toLowerCase().includes('pdf');
    const byName =
      typeof file.originalname === 'string' && file.originalname.toLowerCase().endsWith('.pdf');

    return byMime || byName;
  }

  // recebe o arquivo enviado e tenta extrair os dados
  async uploadInvoice(file: Express.Multer.File): Promise<Invoice> {
    console.log('uploadInvoice: arquivo recebido', file?.originalname);
    if (!this.isPdfFile(file)) {
      console.log('uploadInvoice: tipo de arquivo inválido');
      throw new BadRequestException('Arquivo invalido. Envie um PDF.');
    }

    try {
      const extracted = await this.llmService.extractInvoiceDataFromPDF(file.buffer);
      console.log('uploadInvoice: dados extraídos', {
        numero_cliente: extracted.numero_cliente,
        mes_referencia: extracted.mes_referencia,
      });
      const metrics = calculateInvoiceMetrics(extracted);

      // salvar no repositório
      return await this.invoicesRepository.create({
        numeroCliente: extracted.numero_cliente,
        mesReferencia: extracted.mes_referencia,
        energiaEletricaKwh: extracted.energia_eletrica.kwh,
        energiaEletricaValor: extracted.energia_eletrica.valor,
        energiaSceeeKwh: extracted.energia_sceee_sem_icms.kwh,
        energiaSceeeValor: extracted.energia_sceee_sem_icms.valor,
        energiaCompensadaKwh: extracted.energia_compensada_gd_i.kwh,
        energiaCompensadaValor: extracted.energia_compensada_gd_i.valor,
        contribIluminacaoValor: extracted.contrib_ilum_publica_municipal.valor,
        consumoEnergiaEletrica: metrics.consumoEnergiaEletrica,
        energiaCompensada: metrics.energiaCompensada,
        valorTotalSemGd: metrics.valorTotalSemGD,
        economiaGd: metrics.economiaGD,
      });
    } catch (error) {
      this.logger.error('Falha no processamento da fatura.', error as Error);
      console.log('uploadInvoice: erro capturado', error);
      if (error instanceof BadRequestException) {
        throw error;
      }

      throw new InternalServerErrorException('Falha ao processar upload da fatura.');
    }
  }

  // lista faturas conforme filtros opcionais
  async listInvoices(query: QueryInvoicesDto): Promise<Invoice[]> {
    console.log('listInvoices: filtros recebidos', query);
    const where: Prisma.InvoiceWhereInput = {};

    if (query.numero_cliente) {
      where.numeroCliente = query.numero_cliente;
    }

    if (query.mes_inicio || query.mes_fim) {
      const start = query.mes_inicio ?? query.mes_fim;
      const end = query.mes_fim ?? query.mes_inicio;

      if (!start || !end) {
        throw new BadRequestException('Intervalo de meses invalido.');
      }

      let monthRefs: string[];
      try {
        monthRefs = listMonthReferences(start, end);
      } catch {
        throw new BadRequestException('Intervalo de meses invalido: mes_inicio maior que mes_fim.');
      }

      if (query.mes_referencia) {
        if (!monthRefs.includes(query.mes_referencia)) {
          return [];
        }
        where.mesReferencia = query.mes_referencia;
      } else {
        where.mesReferencia = { in: monthRefs };
      }
    } else if (query.mes_referencia) {
      where.mesReferencia = query.mes_referencia;
    }

    return this.invoicesRepository.findMany(where);
  }
}
