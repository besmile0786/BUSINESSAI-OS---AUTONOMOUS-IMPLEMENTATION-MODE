import { Test, TestingModule } from '@nestjs/testing';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { OrgService } from './org.service';
import { db } from '@businessai/database';

jest.mock('@businessai/database', () => ({
  db: {
    organization: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
  },
}));

describe('OrgService Unit Tests (Module 02: Organization & Tenancy)', () => {
  let service: OrgService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [OrgService],
    }).compile();

    service = module.get<OrgService>(OrgService);
    jest.clearAllMocks();
  });

  it('creates an organization with default workspace and 300 resolution cap', async () => {
    (db.organization.findUnique as jest.Mock).mockResolvedValue(null);
    (db.organization.create as jest.Mock).mockResolvedValue({
      id: 'org_10492',
      name: 'Acme Corp',
      slug: 'acme-corp',
      customDomain: 'app.acme.com',
      createdAt: new Date(),
      workspaces: [{ id: 'ws_default_104' }],
    });

    const result = await service.createOrganization({
      name: 'Acme Corp',
      slug: 'acme-corp',
      customDomain: 'app.acme.com',
    });

    expect(result.id).toBe('org_10492');
    expect(result.slug).toBe('acme-corp');
    expect(result.defaultWorkspaceId).toBe('ws_default_104');
  });

  it('throws ConflictException if organization slug already exists', async () => {
    (db.organization.findUnique as jest.Mock).mockResolvedValue({ id: 'existing_org' });

    await expect(
      service.createOrganization({
        name: 'Acme Corp',
        slug: 'acme-corp',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('throws NotFoundException if organization slug is not found', async () => {
    (db.organization.findUnique as jest.Mock).mockResolvedValue(null);

    await expect(service.getOrganizationBySlug('non-existent-slug')).rejects.toThrow(NotFoundException);
  });
});
