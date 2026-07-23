import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
import { Role } from '@businessai/types';

export class CreateUserDto {
  @IsEmail({}, { message: 'Must provide a valid email address' })
  @IsNotEmpty()
  email!: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(8, { message: 'Password must be at least 8 characters long' })
  password!: string;

  @IsString()
  @IsNotEmpty({ message: 'Full name is required' })
  fullName!: string;

  @IsString()
  @IsNotEmpty({ message: 'Workspace ID is required' })
  workspaceId!: string;

  @IsEnum(['superadmin', 'admin', 'supervisor', 'agent', 'viewer'], {
    message: 'Role must be superadmin, admin, supervisor, agent, or viewer',
  })
  @IsOptional()
  role?: Role;
}
