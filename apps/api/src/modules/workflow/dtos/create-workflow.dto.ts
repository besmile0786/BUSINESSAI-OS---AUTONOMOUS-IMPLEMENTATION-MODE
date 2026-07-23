import { IsArray, IsNotEmpty, IsObject, IsOptional, IsString } from 'class-validator';

export class CreateWorkflowDto {
  @IsString()
  @IsNotEmpty({ message: 'Workflow name is required' })
  name!: string;

  @IsString()
  @IsNotEmpty({ message: 'Trigger type is required' })
  triggerType!: string;

  @IsArray()
  @IsNotEmpty({ message: 'Workflow steps are required' })
  nodes!: Record<string, unknown>[];

  @IsObject()
  @IsOptional()
  triggerConfig?: Record<string, unknown>;
}
