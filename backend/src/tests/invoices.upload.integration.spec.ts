import { BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { LlmService } from '../llm/llm.service';
import { InvoicesController } from '../modules/invoices/invoices.controller';
import { InvoicesRepository } from '../modules/invoices/invoices.repository';
import { InvoicesService } from '../modules/invoices/invoices.service';

describe('Invoices upload flow integration', () => {
  let controller: InvoicesController;
  let llmService: jest.Mocked<LlmService>;
  let repository: jest.Mocked<InvoicesRepository>;

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      controllers: [InvoicesController],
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

    controller = moduleRef.get(InvoicesController);
    llmService = moduleRef.get(LlmService);
    repository = moduleRef.get(InvoicesRepository);
  });

  it('deve percorrer controller/service e persistir os dados no repositorio', async () => {
    llmService.extractInvoiceDataFromPDF.mockResolvedValue({
      numero_cliente: '7202210726',
      mes_referencia: 'SET/2024',
      energia_eletrica: { kwh: 50, valor: 120 },
      energia_sceee_sem_icms: { kwh: 476, valor: 500 },
      energia_compensada_gd_i: { kwh: 300, valor: 200 },
      contrib_ilum_publica_municipal: { valor: 30 },
    });

    repository.create.mockResolvedValue({
      id: 'inv-flow-1',
      numeroCliente: '7202210726',
      mesReferencia: 'SET/2024',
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
      originalname: 'fatura.pdf',
      mimetype: 'application/pdf',
      buffer: Buffer.from('%PDF-1.4 fake content'),
    } as Express.Multer.File;

    const response = await controller.uploadInvoice(file);

    expect(response.id).toBe('inv-flow-1');
    expect(llmService.extractInvoiceDataFromPDF).toHaveBeenCalledTimes(1);
    expect(repository.create).toHaveBeenCalledTimes(1);
  });

  it('deve falhar no fluxo quando arquivo nao for PDF', async () => {
    const file = {
      originalname: 'arquivo.png',
      mimetype: 'image/png',
      buffer: Buffer.from('not-pdf'),
    } as Express.Multer.File;

    await expect(controller.uploadInvoice(file)).rejects.toBeInstanceOf(BadRequestException);
    expect(repository.create).not.toHaveBeenCalled();
  });

  it('deve falhar no fluxo quando o LLM retornar erro', async () => {
    llmService.extractInvoiceDataFromPDF.mockRejectedValue(new Error('llm failure'));

    const file = {
      originalname: 'fatura.pdf',
      mimetype: 'application/pdf',
      buffer: Buffer.from('%PDF-1.4 fake content'),
    } as Express.Multer.File;

    await expect(controller.uploadInvoice(file)).rejects.toBeInstanceOf(InternalServerErrorException);
    expect(repository.create).not.toHaveBeenCalled();
  });
});