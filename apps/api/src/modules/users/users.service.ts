import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { db } from '@businessai/database';
import { hashPassword } from '@businessai/auth';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';

@Injectable()
export class UsersService {
  async createUser(dto: CreateUserDto) {
    const existingUser = await db.user.findFirst({
      where: { email: dto.email, workspaceId: dto.workspaceId, deletedAt: null },
    });

    if (existingUser) {
      throw new ConflictException(`User with email '${dto.email}' already exists in this workspace`);
    }

    const passwordHash = await hashPassword(dto.password);

    const user = await db.user.create({
      data: {
        email: dto.email,
        passwordHash,
        fullName: dto.fullName,
        workspaceId: dto.workspaceId,
      },
    });

    return {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      workspaceId: user.workspaceId,
      role: dto.role || 'agent',
      createdAt: user.createdAt,
    };
  }

  async getUserById(id: string, workspaceId: string) {
    const user = await db.user.findFirst({
      where: { id, workspaceId, deletedAt: null },
    });

    if (!user) {
      throw new NotFoundException(`User with ID '${id}' not found`);
    }

    return {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      workspaceId: user.workspaceId,
      role: 'agent',
      createdAt: user.createdAt,
    };
  }

  async updateUser(id: string, workspaceId: string, dto: UpdateUserDto) {
    await this.getUserById(id, workspaceId);

    const updated = await db.user.update({
      where: { id },
      data: {
        fullName: dto.fullName,
      },
    });

    return {
      id: updated.id,
      email: updated.email,
      fullName: updated.fullName,
      workspaceId: updated.workspaceId,
      role: dto.role || 'agent',
      updatedAt: updated.updatedAt,
    };
  }
}
