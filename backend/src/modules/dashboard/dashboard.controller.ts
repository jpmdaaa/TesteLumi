import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';

@ApiTags('dashboard')
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @ApiOperation({ summary: 'Consolidado de energia (consumo vs compensada)' })
  @Get('energy')
  getEnergyDashboard() {
    return this.dashboardService.getEnergyDashboard();
  }

  @ApiOperation({ summary: 'Consolidado financeiro (total sem GD vs economia GD)' })
  @Get('financial')
  getFinancialDashboard() {
    return this.dashboardService.getFinancialDashboard();
  }
}
