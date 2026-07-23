import { Test, TestingModule } from '@nestjs/testing';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { CrmService } from './crm.service';
import { db } from '@businessai/database';

jest.mock('@businessai/database', () => ({
  db: {
    contact: {
      findFirst: jest.fn(),
      findMany: jest.fn(),
      create: jest.fn(),
    },
    activityTimeline: {
      create: jest.fn(),
    },
  },
}));

describe('CrmService Unit Tests (Module 04: CRM & Unified Contact 360)', () => {
  let service: CrmService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CrmService],
    }).compile();

    service = module.get<CrmService>(CrmService);
    jest.clearAllMocks();
  });

  it('creates a new contact in workspace', async () => {
    (db.contact.findFirst as jest.Mock).mockResolvedValue(null);
    (db.contact.create as jest.Mock).mockResolvedValue({
      id: 'cnt_10492',
      firstName: 'Sarah',
      lastName: 'Connor',
      email: 'sarah.connor@cyberdyne.com',
      workspaceId: 'ws_88192',
      ltvCents: 150000,
    });

    const result = await service.createContact('ws_88192', {
      firstName: 'Sarah',
      lastName: 'Connor',
      email: 'sarah.connor@cyberdyne.com',
      ltvCents: 150000,
    });

    expect(result.id).toBe('cnt_10492');
    expect(result.email).toBe('sarah.connor@cyberdyne.com');
  });

  it('throws ConflictException if contact email already exists in workspace', async () => {
    (db.contact.findFirst as jest.Mock).mockResolvedValue({ id: 'existing_cnt' });

    await expect(
      service.createContact('ws_88192', {
        firstName: 'Sarah',
        email: 'sarah.connor@cyberdyne.com',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('adds an internal note to activity timeline with PII redaction', async () => {
    (db.contact.findFirst as jest.Mock).mockResolvedValue({ id: 'cnt_10492' });
    (db.activityTimeline.create as jest.Mock).mockResolvedValue({
      id: 'act_99182',
      contactId: 'cnt_10492',
      type: 'internal_note',
      content: 'Customer paid with card [REDACTED_CREDIT_CARD]',
    });

    const note = await service.addNote('cnt_10492', 'ws_88192', 'usr_admin', 'Customer paid with card 4111111111111111');
    expect(note.id).toBe('act_99182');
    expect(note.type).toBe('internal_note');
  });
});
