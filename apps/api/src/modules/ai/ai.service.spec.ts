import { Test, TestingModule } from '@nestjs/testing';
import { AiService } from './ai.service';
import { db } from '@businessai/database';

jest.mock('@businessai/database', () => ({
  db: {
    message: {
      create: jest.fn(),
    },
  },
}));

describe('AiService Unit Tests (Module 06: AI Engine & Agentic State Machine)', () => {
  let service: AiService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AiService],
    }).compile();

    service = module.get<AiService>(AiService);
    jest.clearAllMocks();
  });

  it('executes agent turn using Model Router selecting optimal LLM provider', async () => {
    (db.message.create as jest.Mock).mockResolvedValue({
      id: 'msg_ai_10492',
      conversationId: 'cnv_88192',
      senderType: 'ai_agent',
      content: 'Hello! Your request is processed.',
    });

    const result = await service.executeAgentTurn('ws_88192', {
      conversationId: 'cnv_88192',
      userMessage: 'Can you help me process a refund?',
      intent: 'rag_synthesis',
    });

    expect(result.conversationId).toBe('cnv_88192');
    expect(result.modelUsed).toBe('claude-3-5-sonnet');
    expect(result.provider).toBe('anthropic');
    expect(result.confidenceScore).toBeGreaterThan(0.9);
  });

  it('routes deep reasoning intent to o3-mini model provider', async () => {
    (db.message.create as jest.Mock).mockResolvedValue({ id: 'msg_reasoning' });

    const result = await service.executeAgentTurn('ws_88192', {
      conversationId: 'cnv_88192',
      userMessage: 'Calculate complex tax bracket logic for enterprise tier.',
      intent: 'reasoning',
    });

    expect(result.modelUsed).toBe('o3-mini');
    expect(result.provider).toBe('openai');
  });

  it('returns active system prompt persona packs', async () => {
    const prompts = await service.getPrompts('ws_88192');
    expect(prompts.length).toBeGreaterThan(0);
    expect(prompts[0].personaName).toContain('Customer Support');
  });
});
