import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class RecordResolutionDto {
  @IsString()
  @IsNotEmpty({ message: 'Conversation ID is required' })
  conversationId!: string;

  @IsString()
  @IsNotEmpty({ message: 'Resolution outcome classification is required' })
  outcome!: string;

  @IsNumber()
  @IsOptional()
  csatScore?: number;
}
