import { IsEnum, IsOptional, IsString } from 'class-validator';
import { Role } from '@businessai/types';

export class UpdateUserDto {
  @IsString()
  @IsOptional()
  fullName?: string;

  @IsEnum(['superadmin', 'admin', 'supervisor', 'agent', 'viewer'])
  @IsOptional()
  role?: Role;

  @IsString()
  @IsOptional()
  avatarUrl?: string;
}
