import { Controller, Post, Get, Body, Param, Query, Req, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { InboxService } from './inbox.service';
import { TakeoverThreadDto } from './dtos/takeover.dto';

@Controller('v1/inbox')
@UseGuards(JwtAuthGuard, RolesGuard)
export class InboxController {
  constructor(private readonly inboxService: InboxService) {}

  @Post('takeover')
  @Roles('superadmin', 'admin', 'supervisor', 'agent')
  @HttpCode(HttpStatus.OK)
  async takeoverThread(@Req() req: any, @Body() dto: TakeoverThreadDto) {
    return this.inboxService.takeoverThread(req.user.workspaceId, req.user.userId, dto);
  }

  @Get('threads')
  @Roles('superadmin', 'admin', 'supervisor', 'agent', 'viewer')
  async getThreads(@Req() req: any, @Query('channel') channel?: 'chat' | 'whatsapp' | 'email') {
    return this.inboxService.getThreads(req.user.workspaceId, channel);
  }

  @Get('threads/:id/copilot')
  @Roles('superadmin', 'admin', 'supervisor', 'agent')
  async getCopilotDraft(@Param('id') id: string, @Req() req: any) {
    return this.inboxService.generateCopilotDraft(id, req.user.workspaceId);
  }
}
