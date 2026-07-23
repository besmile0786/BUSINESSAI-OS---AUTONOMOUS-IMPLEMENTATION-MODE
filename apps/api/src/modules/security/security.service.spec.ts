import { Test, TestingModule } from '@nestjs/testing';
import { ForbiddenException } from '@nestjs/common';
import { SecurityService } from './security.service';
import { db } from '@businessai/database';

jest.mock('@businessai/database', () => ({
  db: {
    auditTrailEvent: {
      create: jest.fn(),
    },
    contact: {
      deleteMany: jest.fn(),
    },
  },
}));

describe('SecurityService Unit Tests (Module 12: Security Vault & Bot Kill-Switch)', () => {
  let service: SecurityService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SecurityService],
    }).compile();

    service = module.get<SecurityService>(SecurityService);
    jest.clearAllMocks();
  });

  it('triggers Master Emergency Bot Kill-Switch halting AI in sub-500ms', async () => {
    (db.auditTrailEvent.create as jest.Mock).mockResolvedValue({ id: 'aud_10492' });

    const result = await service.triggerEmergencyStop('usr_superadmin_01', 'superadmin', {
      haltAi: true,
      reason: 'Prompt injection threat detected on public channel',
    });

    expect(result.status).toBe('HALTED_GLOBAL_AI');
    expect(result.executionLatencyMs).toBeLessThan(500);
    expect(service.isKillSwitchActive()).toBe(true);
  });

  it('throws ForbiddenException if non-SuperAdmin attempts Emergency Stop', async () => {
    await expect(
      service.triggerEmergencyStop('usr_agent_01', 'agent', {
        haltAi: true,
        reason: 'Unauthorized attempt',
      }),
    ).rejects.toThrow(ForbiddenException);
  });

  it('executes GDPR 24h automated erasure for contact identity', async () => {
    (db.contact.deleteMany as jest.Mock).mockResolvedValue({ count: 1 });

    const result = await service.executeGdprErasure('cnt_10492', 'ws_88192');

    expect(result.contactId).toBe('cnt_10492');
    expect(result.status).toBe('PURGED_GDPR_24H');
  });
});
