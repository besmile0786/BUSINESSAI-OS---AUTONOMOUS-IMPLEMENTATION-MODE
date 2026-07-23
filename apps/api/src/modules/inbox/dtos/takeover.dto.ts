import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class TakeoverThreadDto {
  @IsString()
  @IsNotEmpty({ message: 'Conversation ID is required' })
  conversationId!: string;

  @IsString()
  @IsOptional()
  reason?: string;
}
