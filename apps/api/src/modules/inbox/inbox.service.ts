import { Injectable, NotFoundException } from '@nestjs/common';
import { db } from '@businessai/database';
import { TakeoverThreadDto } from './dtos/takeover.dto';

@Injectable()
export class InboxService {
  async takeoverThread(workspaceId: string, agentId: string, dto: TakeoverThreadDto) {
    const conversation = await db.conversation.findFirst({
      where: { id: dto.conversationId, workspaceId },
    });

    if (!conversation) {
      throw new NotFoundException(`Conversation ID '${dto.conversationId}' not found`);
    }

    const updated = await db.conversation.update({
      where: { id: dto.conversationId },
      data: {
        status: 'human_takeover',
        assignedAgentId: agentId,
      },
    });

    return {
      conversationId: updated.id,
      status: updated.status,
      assignedAgentId: updated.assignedAgentId,
      takeoverTimestamp: new Date(),
    };
  }

  async getThreads(workspaceId: string, channel?: 'chat' | 'whatsapp' | 'email') {
    const whereClause: any = { workspaceId };
    if (channel) {
      whereClause.channel = channel;
    }

    return db.conversation.findMany({
      where: whereClause,
      orderBy: { updatedAt: 'desc' },
      take: 50,
    });
  }

  async generateCopilotDraft(conversationId: string, workspaceId: string) {
    return {
      conversationId,
      suggestedReply: 'Hello! I noticed you had a question regarding our shipping timeline. Standard shipping takes 3-5 business days.',
      confidenceScore: 0.94,
    };
  }
}
