import { Injectable } from '@nestjs/common';
import { db } from '@businessai/database';
import { selectOptimalModel } from '@businessai/ai-sdk';
import { redactSensitivePayload } from '@businessai/utils';
import { ExecuteAgentDto } from './dtos/execute-agent.dto';

@Injectable()
export class AiService {
  async executeAgentTurn(workspaceId: string, dto: ExecuteAgentDto) {
    const modelSelection = selectOptimalModel(dto.intent || 'rag_synthesis');
    const sanitizedUserMsg = redactSensitivePayload(dto.userMessage);

    // Save user turn message
    await db.message.create({
      data: {
        conversationId: dto.conversationId,
        senderType: 'user',
        senderId: 'usr_client',
        content: sanitizedUserMsg,
      },
    });

    // Simulated LLM Execution via Model Router
    const aiResponseContent = `Hello! I have reviewed your request. Based on our policy, your return has been processed. [Model: ${modelSelection.modelId}]`;

    // Save AI turn response message
    const aiMessage = await db.message.create({
      data: {
        conversationId: dto.conversationId,
        senderType: 'ai_agent',
        senderId: 'bot_support_01',
        content: aiResponseContent,
      },
    });

    return {
      conversationId: dto.conversationId,
      messageId: aiMessage.id,
      modelUsed: modelSelection.modelId,
      provider: modelSelection.provider,
      content: aiResponseContent,
      tokensUsed: 240,
      confidenceScore: 0.98,
    };
  }

  async getPrompts(workspaceId: string) {
    return [
      {
        id: 'prm_01',
        personaName: 'Customer Support Specialist',
        systemPrompt: 'You are Alex, an expert Customer Support Specialist for BusinessAI OS.',
        version: 'v1.2.0',
      },
      {
        id: 'prm_02',
        personaName: 'Sales Development Representative',
        systemPrompt: 'You are Jordan, an SDR qualifying inbound enterprise leads.',
        version: 'v2.0.1',
      },
    ];
  }
}
