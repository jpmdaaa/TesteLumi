import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';

@ApiTags('dashboard')
@Controller('dashboard')
// controlador do dashboard com endpoints para os agregados
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @ApiOperation({ summary: 'Consolidado de energia (consumo vs compensada)' })
  @Get('energy')
  getEnergyDashboard() {
    console.log('DashboardController: requisição energy');
    return this.dashboardService.getEnergyDashboard();
  }

  @ApiOperation({ summary: 'Consolidado financeiro (total sem GD vs economia GD)' })
  @Get('financial')
  getFinancialDashboard() {
    console.log('DashboardController: requisição financial');
    return this.dashboardService.getFinancialDashboard();
  }
}
