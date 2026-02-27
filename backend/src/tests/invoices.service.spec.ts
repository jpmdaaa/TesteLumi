import { BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { ExtractedInvoiceData } from '../domain/invoice.types';
import { LlmService } from '../llm/llm.service';
import { InvoicesRepository } from '../modules/invoices/invoices.repository';
import { InvoicesService } from '../modules/invoices/invoices.service';
import { calculateInvoiceMetrics } from '../utils/calculations';

const mockLLMResponse: ExtractedInvoiceData = {
  numero_cliente: '7202210726',
  mes_referencia: 'SET/2024',
  energia_eletrica: { kwh: 50, valor: 120 },
  energia_sceee_sem_icms: { kwh: 476, valor: 500 },
  energia_compensada_gd_i: { kwh: 300, valor: 200 },
  contrib_ilum_publica_municipal: { valor: 30 },
};

describe('InvoicesService', () => {
  let service: InvoicesService;
  let llmService: jest.Mocked<LlmService>;
  let repository: jest.Mocked<InvoicesRepository>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvoicesService,
        {
          provide: LlmService,
          useValue: {
            extractInvoiceDataFromPDF: jest.fn(),
          },
        },
        {
          provide: InvoicesRepository,
          useValue: {
            create: jest.fn(),
            findMany: jest.fn(),
            aggregateTotals: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<InvoicesService>(InvoicesService);
    llmService = module.get(LlmService);
    repository = module.get(InvoicesRepository);
  });

  it('deve calcular variaveis derivadas corretamente', () => {
    const metrics = calculateInvoiceMetrics(mockLLMResponse);

    expect(metrics).toEqual({
      consumoEnergiaEletrica: 526,
      energiaCompensada: 300,
      valorTotalSemGD: 650,
      economiaGD: 200,
    });
  });

  it('deve processar upload, extrair dados via LLM e persistir no banco', async () => {
    llmService.extractInvoiceDataFromPDF.mockResolvedValue(mockLLMResponse);
    repository.create.mockResolvedValue({
      id: 'inv-1',
      numeroCliente: mockLLMResponse.numero_cliente,
      mesReferencia: mockLLMResponse.mes_referencia,
      energiaEletricaKwh: 50,
      energiaEletricaValor: 120,
      energiaSceeeKwh: 476,
      energiaSceeeValor: 500,
      energiaCompensadaKwh: 300,
      energiaCompensadaValor: 200,
      contribIluminacaoValor: 30,
      consumoEnergiaEletrica: 526,
      energiaCompensada: 300,
      valorTotalSemGd: 650,
      economiaGd: 200,
      createdAt: new Date(),
    });

    const file = {
      mimetype: 'application/pdf',
      buffer: Buffer.from('fake-pdf'),
    } as Express.Multer.File;

    const result = await service.uploadInvoice(file);

    expect(llmService.extractInvoiceDataFromPDF).toHaveBeenCalledWith(file.buffer);
    expect(repository.create).toHaveBeenCalledTimes(1);
    expect(result.id).toBe('inv-1');
  });

  it('deve falhar quando o arquivo nao for PDF', async () => {
    const file = {
      mimetype: 'image/png',
      buffer: Buffer.from('not-pdf'),
    } as Express.Multer.File;

    await expect(service.uploadInvoice(file)).rejects.toBeInstanceOf(BadRequestException);
    expect(llmService.extractInvoiceDataFromPDF).not.toHaveBeenCalled();
    expect(repository.create).not.toHaveBeenCalled();
  });

  it('deve retornar erro interno quando o LLM falhar', async () => {
    llmService.extractInvoiceDataFromPDF.mockRejectedValue(new Error('llm unavailable'));

    const file = {
      mimetype: 'application/pdf',
      buffer: Buffer.from('fake-pdf'),
    } as Express.Multer.File;

    await expect(service.uploadInvoice(file)).rejects.toBeInstanceOf(InternalServerErrorException);
    expect(repository.create).not.toHaveBeenCalled();
  });

  it('deve montar filtro de intervalo de meses na query ao listar', async () => {
    repository.findMany.mockResolvedValue([]);

    await service.listInvoices({
      numero_cliente: '7202210726',
      mes_inicio: 'AGO/2024',
      mes_fim: 'SET/2024',
    });

    expect(repository.findMany).toHaveBeenCalledWith({
      numeroCliente: '7202210726',
      mesReferencia: { in: ['AGO/2024', 'SET/2024'] },
    });
  });
});
