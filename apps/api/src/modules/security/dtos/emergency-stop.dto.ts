import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class EmergencyStopDto {
  @IsBoolean()
  @IsNotEmpty({ message: 'Halt AI status flag is required' })
  haltAi!: boolean;

  @IsString()
  @IsNotEmpty({ message: 'Reason for emergency stop is required' })
  reason!: string;

  @IsString()
  @IsOptional()
  targetWorkspaceId?: string; // Omit to execute global kill-switch
}
