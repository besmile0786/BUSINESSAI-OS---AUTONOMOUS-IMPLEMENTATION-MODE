import { IsNotEmpty, IsOptional, IsString, IsEnum } from 'class-validator';

export class ExecuteAgentDto {
  @IsString()
  @IsNotEmpty({ message: 'Conversation ID is required' })
  conversationId!: string;

  @IsString()
  @IsNotEmpty({ message: 'User message content is required' })
  userMessage!: string;

  @IsEnum(['simple', 'rag_synthesis', 'reasoning', 'vision'])
  @IsOptional()
  intent?: 'simple' | 'rag_synthesis' | 'reasoning' | 'vision';
}
