// BUSINESSAI OS — MASTER SHARED TYPES (@businessai/types)

export type Role = 'superadmin' | 'admin' | 'supervisor' | 'agent' | 'viewer';

export interface UserSession {
  userId: string;
  workspaceId: string;
  organizationId: string;
  email: string;
  role: Role;
}

export interface ConversationTurn {
  conversationId: string;
  senderType: 'user' | 'ai_agent' | 'human_agent';
  senderId: string;
  content: string;
  generativeUi?: Record<string, unknown>;
  confidenceScore: number;
  tokensUsed: number;
  timestamp: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    detail?: string;
  };
  timestamp: string;
}
