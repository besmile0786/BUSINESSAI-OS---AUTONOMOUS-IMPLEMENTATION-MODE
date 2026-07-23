import { Controller, Post, Get, Body, Param, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { OrgService } from './org.service';
import { CreateOrganizationDto } from './dtos/create-org.dto';

@Controller('v1/organizations')
@UseGuards(JwtAuthGuard, RolesGuard)
export class OrgController {
  constructor(private readonly orgService: OrgService) {}

  @Post()
  @Roles('superadmin', 'admin')
  @HttpCode(HttpStatus.CREATED)
  async createOrganization(@Body() dto: CreateOrganizationDto) {
    return this.orgService.createOrganization(dto);
  }

  @Get(':slug')
  @Roles('superadmin', 'admin', 'supervisor', 'agent', 'viewer')
  async getOrganization(@Param('slug') slug: string) {
    return this.orgService.getOrganizationBySlug(slug);
  }
}
