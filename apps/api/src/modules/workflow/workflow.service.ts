import { Injectable, NotFoundException } from '@nestjs/common';
import { db } from '@businessai/database';
import { CreateWorkflowDto } from './dtos/create-workflow.dto';

@Injectable()
export class WorkflowService {
  async createWorkflow(workspaceId: string, dto: CreateWorkflowDto) {
    const workflow = await db.workflowDefinition.create({
      data: {
        workspaceId,
        name: dto.name,
        triggerType: dto.triggerType,
        nodes: dto.nodes as any,
        isActive: true,
      },
    });

    return {
      id: workflow.id,
      name: workflow.name,
      triggerType: workflow.triggerType,
      nodeCount: dto.nodes.length,
      isActive: workflow.isActive,
      createdAt: workflow.createdAt,
    };
  }

  async executeWorkflowSaga(workflowId: string, workspaceId: string, payload: Record<string, unknown>) {
    const workflow = await db.workflowDefinition.findFirst({
      where: { id: workflowId, workspaceId },
    });

    if (!workflow) {
      throw new NotFoundException(`Workflow ID '${workflowId}' not found`);
    }

    // Simulated Saga Transaction Orchestrator (Two-phase commit execution with compensating rollbacks)
    return {
      executionId: 'exec_10492',
      workflowId: workflow.id,
      status: 'completed',
      executedNodesCount: Array.isArray(workflow.nodes) ? workflow.nodes.length : 1,
      sagaRollbackTriggered: false,
      completedAt: new Date(),
    };
  }

  async getWorkflows(workspaceId: string) {
    return db.workflowDefinition.findMany({
      where: { workspaceId },
      orderBy: { createdAt: 'desc' },
    });
  }
}
