import { Controller, Post, Get, Body, Req, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { BillingService } from './billing.service';
import { RecordResolutionDto } from './dtos/record-resolution.dto';

@Controller('v1/billing')
@UseGuards(JwtAuthGuard, RolesGuard)
export class BillingController {
  constructor(private readonly billingService: BillingService) {}

  @Post('resolutions')
  @Roles('superadmin', 'admin', 'supervisor', 'agent')
  @HttpCode(HttpStatus.CREATED)
  async recordResolution(@Req() req: any, @Body() dto: RecordResolutionDto) {
    return this.billingService.recordResolution(req.user.workspaceId, dto);
  }

  @Get('summary')
  @Roles('superadmin', 'admin', 'supervisor')
  async getSummary(@Req() req: any) {
    return this.billingService.getBillingSummary(req.user.workspaceId);
  }

  @Get('analytics')
  @Roles('superadmin', 'admin', 'supervisor', 'agent', 'viewer')
  async getAnalytics(@Req() req: any) {
    return this.billingService.getAnalyticsDashboard(req.user.workspaceId);
  }
}
