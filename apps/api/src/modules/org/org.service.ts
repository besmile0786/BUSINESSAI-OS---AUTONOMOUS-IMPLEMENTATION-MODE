import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { db } from '@businessai/database';
import { CreateOrganizationDto } from './dtos/create-org.dto';

@Injectable()
export class OrgService {
  async createOrganization(dto: CreateOrganizationDto) {
    const existingSlug = await db.organization.findUnique({
      where: { slug: dto.slug },
    });

    if (existingSlug) {
      throw new ConflictException(`Organization slug '${dto.slug}' is already taken`);
    }

    const org = await db.organization.create({
      data: {
        name: dto.name,
        slug: dto.slug,
        customDomain: dto.customDomain || null,
        workspaces: {
          create: {
            name: `${dto.name} Default Workspace`,
            slug: 'default',
            planTier: 'starter',
            resolutionCap: 300,
          },
        },
      },
      include: {
        workspaces: true,
      },
    });

    return {
      id: org.id,
      name: org.name,
      slug: org.slug,
      customDomain: org.customDomain,
      defaultWorkspaceId: org.workspaces[0].id,
      createdAt: org.createdAt,
    };
  }

  async getOrganizationBySlug(slug: string) {
    const org = await db.organization.findUnique({
      where: { slug, deletedAt: null },
      include: { workspaces: { where: { deletedAt: null } } },
    });

    if (!org) {
      throw new NotFoundException(`Organization with slug '${slug}' not found`);
    }

    return org;
  }
}
