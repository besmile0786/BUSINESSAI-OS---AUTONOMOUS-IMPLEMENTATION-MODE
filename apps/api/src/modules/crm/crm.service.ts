import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { db } from '@businessai/database';
import { redactSensitivePayload } from '@businessai/utils';
import { CreateContactDto } from './dtos/create-contact.dto';

@Injectable()
export class CrmService {
  async createContact(workspaceId: string, dto: CreateContactDto) {
    const existingContact = await db.contact.findFirst({
      where: { email: dto.email, workspaceId, deletedAt: null },
    });

    if (existingContact) {
      throw new ConflictException(`Contact with email '${dto.email}' already exists in this workspace`);
    }

    const contact = await db.contact.create({
      data: {
        workspaceId,
        firstName: dto.firstName,
        lastName: dto.lastName || null,
        email: dto.email,
        phone: dto.phone || null,
        companyId: dto.companyId || null,
        ltvCents: dto.ltvCents || 0,
      },
    });

    return contact;
  }

  async getContacts(workspaceId: string, search?: string) {
    const whereClause: any = { workspaceId, deletedAt: null };

    if (search) {
      whereClause.OR = [
        { firstName: { contains: search, mode: 'insensitive' } },
        { lastName: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
      ];
    }

    return db.contact.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }

  async getContactById(id: string, workspaceId: string) {
    const contact = await db.contact.findFirst({
      where: { id, workspaceId, deletedAt: null },
    });

    if (!contact) {
      throw new NotFoundException(`Contact with ID '${id}' not found`);
    }

    return contact;
  }

  async addNote(contactId: string, workspaceId: string, authorId: string, content: string) {
    await this.getContactById(contactId, workspaceId);

    const sanitizedContent = redactSensitivePayload(content);

    return db.activityTimeline.create({
      data: {
        contactId,
        authorId,
        type: 'internal_note',
        content: sanitizedContent,
      },
    });
  }
}
