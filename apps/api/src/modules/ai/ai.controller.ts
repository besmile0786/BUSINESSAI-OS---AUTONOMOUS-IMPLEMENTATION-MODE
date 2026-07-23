import { Controller, Post, Get, Body, Req, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { AiService } from './ai.service';
import { ExecuteAgentDto } from './dtos/execute-agent.dto';

@Controller('v1/ai')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('execute')
  @Roles('superadmin', 'admin', 'supervisor', 'agent')
  @HttpCode(HttpStatus.OK)
  async executeAgentTurn(@Req() req: any, @Body() dto: ExecuteAgentDto) {
    return this.aiService.executeAgentTurn(req.user.workspaceId, dto);
  }

  @Get('prompts')
  @Roles('superadmin', 'admin', 'supervisor')
  async getPrompts(@Req() req: any) {
    return this.aiService.getPrompts(req.user.workspaceId);
  }
}
