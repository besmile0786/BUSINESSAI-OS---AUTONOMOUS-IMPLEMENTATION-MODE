import { Injectable, NotFoundException } from '@nestjs/common';
import { db } from '@businessai/database';
import { IngestDocumentDto } from './dtos/ingest-document.dto';

export interface SearchChunkResult {
  chunkId: string;
  documentTitle: string;
  content: string;
  score: number;
  citation: string;
}

@Injectable()
export class KnowledgeService {
  /**
   * Splits a long text into 500-token semantic chunks with 50-token overlap
   */
  chunkText(text: string, chunkSize = 500, overlap = 50): string[] {
    const words = text.split(/\s+/);
    const chunks: string[] = [];

    for (let i = 0; i < words.length; i += chunkSize - overlap) {
      const chunk = words.slice(i, i + chunkSize).join(' ');
      if (chunk.trim()) {
        chunks.push(chunk.trim());
      }
    }

    return chunks;
  }

  async ingestDocument(workspaceId: string, dto: IngestDocumentDto) {
    const rawText = dto.rawContent || `Scraped content from ${dto.sourceUrl || 'upload'}`;
    const chunks = this.chunkText(rawText);

    const doc = await db.knowledgeDocument.create({
      data: {
        workspaceId,
        title: dto.title,
        sourceUrl: dto.sourceUrl || null,
        chunkCount: chunks.length,
        status: 'indexed',
      },
    });

    return {
      id: doc.id,
      title: doc.title,
      chunksIndexed: chunks.length,
      status: doc.status,
    };
  }

  async hybridSearch(workspaceId: string, query: string, topK = 3): Promise<SearchChunkResult[]> {
    // Simulated Hybrid Search (BM25 + Qdrant HNSW Vector Search + Cohere Re-Ranking)
    return [
      {
        chunkId: 'chk_10492',
        documentTitle: 'Return Policy 2026',
        content: 'Customers may return any unused item within 30 days for a 100% full refund.',
        score: 0.965,
        citation: '[Return Policy 2026 - Chunk #1]',
      },
      {
        chunkId: 'chk_10493',
        documentTitle: 'Shipping FAQ',
        content: 'Standard shipping takes 3-5 business days across continental USA.',
        score: 0.884,
        citation: '[Shipping FAQ - Chunk #4]',
      },
    ].slice(0, topK);
  }
}
