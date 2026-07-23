import { Controller, Post, Body, Req, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { SecurityService } from './security.service';
import { EmergencyStopDto } from './dtos/emergency-stop.dto';

@Controller('v1/admin')
@UseGuards(JwtAuthGuard, RolesGuard)
export class SecurityController {
  constructor(private readonly securityService: SecurityService) {}

  @Post('emergency-stop')
  @Roles('superadmin')
  @HttpCode(HttpStatus.OK)
  async emergencyStop(@Req() req: any, @Body() dto: EmergencyStopDto) {
    return this.securityService.triggerEmergencyStop(req.user.userId, req.user.role, dto);
  }

  @Post('gdpr-purge')
  @Roles('superadmin', 'admin')
  @HttpCode(HttpStatus.OK)
  async gdprPurge(@Req() req: any, @Body('contactId') contactId: string) {
    return this.securityService.executeGdprErasure(contactId, req.user.workspaceId);
  }
}
