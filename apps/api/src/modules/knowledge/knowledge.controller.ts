import { Controller, Post, Get, Body, Query, Req, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { KnowledgeService } from './knowledge.service';
import { IngestDocumentDto } from './dtos/ingest-document.dto';

@Controller('v1/knowledge')
@UseGuards(JwtAuthGuard, RolesGuard)
export class KnowledgeController {
  constructor(private readonly knowledgeService: KnowledgeService) {}

  @Post('ingest')
  @Roles('superadmin', 'admin', 'supervisor')
  @HttpCode(HttpStatus.CREATED)
  async ingestDocument(@Req() req: any, @Body() dto: IngestDocumentDto) {
    return this.knowledgeService.ingestDocument(req.user.workspaceId, dto);
  }

  @Get('search')
  @Roles('superadmin', 'admin', 'supervisor', 'agent', 'viewer')
  async search(@Req() req: any, @Query('q') query: string, @Query('topK') topK?: number) {
    return this.knowledgeService.hybridSearch(req.user.workspaceId, query, topK ? Number(topK) : 3);
  }
}
