import { Controller, Post, Get, Body, Param, Query, Req, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CrmService } from './crm.service';
import { CreateContactDto } from './dtos/create-contact.dto';

@Controller('v1/crm')
@UseGuards(JwtAuthGuard, RolesGuard)
export class CrmController {
  constructor(private readonly crmService: CrmService) {}

  @Post('contacts')
  @Roles('superadmin', 'admin', 'supervisor', 'agent')
  @HttpCode(HttpStatus.CREATED)
  async createContact(@Req() req: any, @Body() dto: CreateContactDto) {
    return this.crmService.createContact(req.user.workspaceId, dto);
  }

  @Get('contacts')
  @Roles('superadmin', 'admin', 'supervisor', 'agent', 'viewer')
  async getContacts(@Req() req: any, @Query('search') search?: string) {
    return this.crmService.getContacts(req.user.workspaceId, search);
  }

  @Get('contacts/:id')
  @Roles('superadmin', 'admin', 'supervisor', 'agent', 'viewer')
  async getContactById(@Param('id') id: string, @Req() req: any) {
    return this.crmService.getContactById(id, req.user.workspaceId);
  }

  @Post('contacts/:id/notes')
  @Roles('superadmin', 'admin', 'supervisor', 'agent')
  @HttpCode(HttpStatus.CREATED)
  async addNote(@Param('id') id: string, @Req() req: any, @Body('content') content: string) {
    return this.crmService.addNote(id, req.user.workspaceId, req.user.userId, content);
  }
}
