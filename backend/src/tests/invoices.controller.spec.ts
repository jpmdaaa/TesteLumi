import { Test, TestingModule } from '@nestjs/testing';
import { QueryInvoicesDto } from '../modules/invoices/dto/query-invoices.dto';
import { InvoicesController } from '../modules/invoices/invoices.controller';
import { InvoicesService } from '../modules/invoices/invoices.service';

describe('InvoicesController', () => {
  let controller: InvoicesController;
  let service: jest.Mocked<InvoicesService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [InvoicesController],
      providers: [
        {
          provide: InvoicesService,
          useValue: {
            uploadInvoice: jest.fn(),
            listInvoices: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<InvoicesController>(InvoicesController);
    service = module.get(InvoicesService);
  });

  it('deve encaminhar upload para o service', async () => {
    const file = {
      mimetype: 'application/pdf',
      buffer: Buffer.from('fake-pdf'),
    } as Express.Multer.File;

    service.uploadInvoice.mockResolvedValue({ id: 'inv-1' } as never);

    const result = await controller.uploadInvoice(file);

    expect(service.uploadInvoice).toHaveBeenCalledWith(file);
    expect(result).toEqual({ id: 'inv-1' });
  });

  it('deve encaminhar filtros de listagem para o service', async () => {
    const query: QueryInvoicesDto = {
      numero_cliente: '7202210726',
      mes_inicio: 'AGO/2024',
      mes_fim: 'SET/2024',
    };

    service.listInvoices.mockResolvedValue([] as never);

    const result = await controller.listInvoices(query);

    expect(service.listInvoices).toHaveBeenCalledWith(query);
    expect(result).toEqual([]);
  });
});