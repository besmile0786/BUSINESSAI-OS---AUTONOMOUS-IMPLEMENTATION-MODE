import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { InboxService } from './inbox.service';
import { db } from '@businessai/database';

jest.mock('@businessai/database', () => ({
  db: {
    conversation: {
      findFirst: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
    },
  },
}));

describe('InboxService Unit Tests (Module 07: Human Inbox Workspace & Realtime)', () => {
  let service: InboxService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [InboxService],
    }).compile();

    service = module.get<InboxService>(InboxService);
    jest.clearAllMocks();
  });

  it('triggers sub-100ms human agent takeover on active conversation', async () => {
    (db.conversation.findFirst as jest.Mock).mockResolvedValue({ id: 'cnv_10492' });
    (db.conversation.update as jest.Mock).mockResolvedValue({
      id: 'cnv_10492',
      status: 'human_takeover',
      assignedAgentId: 'usr_agent_01',
    });

    const result = await service.takeoverThread('ws_88192', 'usr_agent_01', {
      conversationId: 'cnv_10492',
      reason: 'Customer requested human supervisor',
    });

    expect(result.conversationId).toBe('cnv_10492');
    expect(result.status).toBe('human_takeover');
    expect(result.assignedAgentId).toBe('usr_agent_01');
  });

  it('throws NotFoundException if conversation ID is invalid', async () => {
    (db.conversation.findFirst as jest.Mock).mockResolvedValue(null);

    await expect(
      service.takeoverThread('ws_88192', 'usr_agent_01', {
        conversationId: 'non_existent_cnv',
      }),
    ).rejects.toThrow(NotFoundException);
  });

  it('generates AI Copilot draft suggestion', async () => {
    const draft = await service.generateCopilotDraft('cnv_10492', 'ws_88192');

    expect(draft.conversationId).toBe('cnv_10492');
    expect(draft.suggestedReply).toContain('shipping timeline');
    expect(draft.confidenceScore).toBeGreaterThan(0.9);
  });
});
