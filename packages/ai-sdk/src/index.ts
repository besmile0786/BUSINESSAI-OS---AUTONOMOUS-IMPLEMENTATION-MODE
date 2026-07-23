// BUSINESSAI OS — AI ENGINE SDK WRAPPER (@businessai/ai-sdk)

export interface ModelRoutingOption {
  modelId: string;
  provider: 'openai' | 'anthropic' | 'gemini';
  temperature: number;
}

export function selectOptimalModel(intent: 'simple' | 'rag_synthesis' | 'reasoning' | 'vision'): ModelRoutingOption {
  switch (intent) {
    case 'simple':
      return { modelId: 'claude-3-5-haiku', provider: 'anthropic', temperature: 0.2 };
    case 'reasoning':
      return { modelId: 'o3-mini', provider: 'openai', temperature: 0.1 };
    case 'vision':
      return { modelId: 'gemini-2.0-flash', provider: 'gemini', temperature: 0.2 };
    case 'rag_synthesis':
    default:
      return { modelId: 'claude-3-5-sonnet', provider: 'anthropic', temperature: 0.3 };
  }
}
