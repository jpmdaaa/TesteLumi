import {
  Controller,
  Get,
  ParseFilePipeBuilder,
  Post,
  Query,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { memoryStorage } from 'multer';
import { QueryInvoicesDto } from './dto/query-invoices.dto';
import { InvoicesService } from './invoices.service';

@ApiTags('invoices')
@Controller('invoices')
// controlador HTTP para endpoints de faturas
export class InvoicesController {
  constructor(private readonly invoicesService: InvoicesService) {}

  @ApiOperation({ summary: 'Upload e processamento de fatura PDF' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
      required: ['file'],
    },
  })
  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: memoryStorage(),
      limits: {
        fileSize: 10 * 1024 * 1024,
      },
    }),
  )
  uploadInvoice(
    @UploadedFile(
      new ParseFilePipeBuilder()
        .addFileTypeValidator({ fileType: 'pdf' })
        .build({ fileIsRequired: true }),
    )
    file: Express.Multer.File,
  ) {
    console.log('InvoicesController.uploadInvoice: chamada recebida');
    return this.invoicesService.uploadInvoice(file);
  }

  @ApiOperation({ summary: 'Listar faturas com filtros opcionais' })
  @ApiQuery({ name: 'numero_cliente', required: false })
  @ApiQuery({ name: 'mes_referencia', required: false, description: 'Formato MMM/AAAA' })
  @ApiQuery({ name: 'mes_inicio', required: false, description: 'Formato MMM/AAAA' })
  @ApiQuery({ name: 'mes_fim', required: false, description: 'Formato MMM/AAAA' })
  @Get()
  listInvoices(@Query() query: QueryInvoicesDto) {
    console.log('InvoicesController.listInvoices: filtros', query);
    return this.invoicesService.listInvoices(query);
  }
}
