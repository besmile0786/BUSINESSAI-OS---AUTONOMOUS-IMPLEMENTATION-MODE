import { Test, TestingModule } from '@nestjs/testing';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { UsersService } from './users.service';
import { db } from '@businessai/database';

jest.mock('@businessai/database', () => ({
  db: {
    user: {
      findFirst: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
  },
}));

jest.mock('@businessai/auth', () => ({
  hashPassword: jest.fn().mockResolvedValue('hashed_password_sample'),
}));

describe('UsersService Unit Tests (Module 03: Users & RBAC Permissions)', () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsersService],
    }).compile();

    service = module.get<UsersService>(UsersService);
    jest.clearAllMocks();
  });

  it('creates a user with hashed password in workspace', async () => {
    (db.user.findFirst as jest.Mock).mockResolvedValue(null);
    (db.user.create as jest.Mock).mockResolvedValue({
      id: 'usr_99182',
      email: 'john.doe@brand.com',
      fullName: 'John Doe',
      workspaceId: 'ws_10492',
      createdAt: new Date(),
    });

    const result = await service.createUser({
      email: 'john.doe@brand.com',
      password: 'SuperPassword123!',
      fullName: 'John Doe',
      workspaceId: 'ws_10492',
      role: 'admin',
    });

    expect(result.id).toBe('usr_99182');
    expect(result.email).toBe('john.doe@brand.com');
    expect(result.role).toBe('admin');
  });

  it('throws ConflictException if user email already exists in workspace', async () => {
    (db.user.findFirst as jest.Mock).mockResolvedValue({ id: 'existing_usr' });

    await expect(
      service.createUser({
        email: 'john.doe@brand.com',
        password: 'SuperPassword123!',
        fullName: 'John Doe',
        workspaceId: 'ws_10492',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('throws NotFoundException if user ID is not found in workspace', async () => {
    (db.user.findFirst as jest.Mock).mockResolvedValue(null);

    await expect(service.getUserById('non_existent_usr', 'ws_10492')).rejects.toThrow(NotFoundException);
  });
});
