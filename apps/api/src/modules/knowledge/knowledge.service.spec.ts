import { Test, TestingModule } from '@nestjs/testing';
import { KnowledgeService } from './knowledge.service';
import { db } from '@businessai/database';

jest.mock('@businessai/database', () => ({
  db: {
    knowledgeDocument: {
      create: jest.fn(),
    },
  },
}));

describe('KnowledgeService Unit Tests (Module 05: Knowledge Hub & Hybrid RAG)', () => {
  let service: KnowledgeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [KnowledgeService],
    }).compile();

    service = module.get<KnowledgeService>(KnowledgeService);
    jest.clearAllMocks();
  });

  it('chunks long text into 500-word blocks with overlap', () => {
    const text = Array(1200).fill('word').join(' ');
    const chunks = service.chunkText(text, 500, 50);

    expect(chunks.length).toBeGreaterThan(1);
    expect(chunks[0].split(/\s+/).length).toBe(500);
  });

  it('ingests a document and returns chunk count', async () => {
    (db.knowledgeDocument.create as jest.Mock).mockResolvedValue({
      id: 'doc_10492',
      title: 'Return Policy 2026',
      chunkCount: 2,
      status: 'indexed',
    });

    const result = await service.ingestDocument('ws_88192', {
      title: 'Return Policy 2026',
      rawContent: 'Sample policy content word for word...',
    });

    expect(result.id).toBe('doc_10492');
    expect(result.status).toBe('indexed');
  });

  it('executes hybrid RAG search returning top K chunks with citations', async () => {
    const results = await service.hybridSearch('ws_88192', 'What is the return policy?', 2);

    expect(results.length).toBe(2);
    expect(results[0].score).toBeGreaterThan(0.9);
    expect(results[0].citation).toContain('Return Policy');
  });
});
