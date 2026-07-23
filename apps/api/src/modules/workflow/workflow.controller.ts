import { Controller, Post, Get, Body, Param, Req, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { WorkflowService } from './workflow.service';
import { CreateWorkflowDto } from './dtos/create-workflow.dto';

@Controller('v1/workflows')
@UseGuards(JwtAuthGuard, RolesGuard)
export class WorkflowController {
  constructor(private readonly workflowService: WorkflowService) {}

  @Post()
  @Roles('superadmin', 'admin', 'supervisor')
  @HttpCode(HttpStatus.CREATED)
  async createWorkflow(@Req() req: any, @Body() dto: CreateWorkflowDto) {
    return this.workflowService.createWorkflow(req.user.workspaceId, dto);
  }

  @Post(':id/execute')
  @Roles('superadmin', 'admin', 'supervisor', 'agent')
  @HttpCode(HttpStatus.OK)
  async executeWorkflow(@Param('id') id: string, @Req() req: any, @Body() payload: Record<string, unknown>) {
    return this.workflowService.executeWorkflowSaga(id, req.user.workspaceId, payload);
  }

  @Get()
  @Roles('superadmin', 'admin', 'supervisor', 'agent', 'viewer')
  async getWorkflows(@Req() req: any) {
    return this.workflowService.getWorkflows(req.user.workspaceId);
  }
}
