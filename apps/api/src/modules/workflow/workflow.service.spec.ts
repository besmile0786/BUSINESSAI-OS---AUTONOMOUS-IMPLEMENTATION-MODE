import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { WorkflowService } from './workflow.service';
import { db } from '@businessai/database';

jest.mock('@businessai/database', () => ({
  db: {
    workflowDefinition: {
      create: jest.fn(),
      findFirst: jest.fn(),
      findMany: jest.fn(),
    },
  },
}));

describe('WorkflowService Unit Tests (Module 08: Visual Workflow Builder & Automation)', () => {
  let service: WorkflowService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WorkflowService],
    }).compile();

    service = module.get<WorkflowService>(WorkflowService);
    jest.clearAllMocks();
  });

  it('creates a new visual workflow DAG definition', async () => {
    (db.workflowDefinition.create as jest.Mock).mockResolvedValue({
      id: 'wfl_10492',
      name: 'Auto-Qualify Enterprise Leads',
      triggerType: 'crm.contact_created',
      isActive: true,
      createdAt: new Date(),
    });

    const result = await service.createWorkflow('ws_88192', {
      name: 'Auto-Qualify Enterprise Leads',
      triggerType: 'crm.contact_created',
      nodes: [{ id: 'node_1', type: 'trigger' }, { id: 'node_2', type: 'action' }],
    });

    expect(result.id).toBe('wfl_10492');
    expect(result.triggerType).toBe('crm.contact_created');
    expect(result.nodeCount).toBe(2);
  });

  it('executes a workflow via Saga transaction orchestrator', async () => {
    (db.workflowDefinition.findFirst as jest.Mock).mockResolvedValue({
      id: 'wfl_10492',
      nodes: [{ id: 'node_1' }, { id: 'node_2' }],
    });

    const sagaResult = await service.executeWorkflowSaga('wfl_10492', 'ws_88192', {
      contactId: 'cnt_104',
    });

    expect(sagaResult.workflowId).toBe('wfl_10492');
    expect(sagaResult.status).toBe('completed');
    expect(sagaResult.sagaRollbackTriggered).toBe(false);
  });

  it('throws NotFoundException if workflow ID is invalid', async () => {
    (db.workflowDefinition.findFirst as jest.Mock).mockResolvedValue(null);

    await expect(service.executeWorkflowSaga('invalid_wfl_id', 'ws_88192', {})).rejects.toThrow(NotFoundException);
  });
});
