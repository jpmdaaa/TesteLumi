import { Injectable } from '@nestjs/common';
import { Invoice, Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class InvoicesRepository {
  constructor(private readonly prisma: PrismaService) {}

  create(data: Prisma.InvoiceCreateInput): Promise<Invoice> {
    return this.prisma.invoice.create({ data });
  }

  findMany(where: Prisma.InvoiceWhereInput = {}): Promise<Invoice[]> {
    return this.prisma.invoice.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
  }

  aggregateTotals(): Promise<{
    _sum: {
      consumoEnergiaEletrica: number | null;
      energiaCompensada: number | null;
      valorTotalSemGd: number | null;
      economiaGd: number | null;
    };
  }> {
    return this.prisma.invoice.aggregate({
      _sum: {
        consumoEnergiaEletrica: true,
        energiaCompensada: true,
        valorTotalSemGd: true,
        economiaGd: true,
      },
    });
  }
}