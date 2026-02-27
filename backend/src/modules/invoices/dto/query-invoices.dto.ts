import { Transform } from 'class-transformer';
import { IsOptional, IsString, Matches } from 'class-validator';

export class QueryInvoicesDto {
  @IsOptional()
  @IsString()
  numero_cliente?: string;

  @IsOptional()
  @IsString()
  @Matches(/^[A-Z]{3}\/\d{4}$/, { message: 'mes_referencia deve estar no formato MMM/AAAA' })
  @Transform(({ value }) => (typeof value === 'string' ? value.toUpperCase() : value))
  mes_referencia?: string;

  @IsOptional()
  @IsString()
  @Matches(/^[A-Z]{3}\/\d{4}$/, { message: 'mes_inicio deve estar no formato MMM/AAAA' })
  @Transform(({ value }) => (typeof value === 'string' ? value.toUpperCase() : value))
  mes_inicio?: string;

  @IsOptional()
  @IsString()
  @Matches(/^[A-Z]{3}\/\d{4}$/, { message: 'mes_fim deve estar no formato MMM/AAAA' })
  @Transform(({ value }) => (typeof value === 'string' ? value.toUpperCase() : value))
  mes_fim?: string;
}