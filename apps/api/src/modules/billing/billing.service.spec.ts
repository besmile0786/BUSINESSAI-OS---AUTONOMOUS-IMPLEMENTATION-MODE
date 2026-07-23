import { Test, TestingModule } from '@nestjs/testing';
import { BillingService } from './billing.service';

describe('BillingService Unit Tests (Module 11: Billing & Resolution Metering)', () => {
  let service: BillingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BillingService],
    }).compile();

    service = module.get<BillingService>(BillingService);
  });

  it('records autonomous resolution outcome and calculates ROI savings', async () => {
    const result = await service.recordResolution('ws_88192', {
      conversationId: 'cnv_10492',
      outcome: 'order_status_resolved',
      csatScore: 5,
    });

    expect(result.resolutionId).toBe('res_10492');
    expect(result.costFormatted).toBe('$0.50');
    expect(result.savingsFormatted).toBe('$5.50');
  });

  it('returns workspace subscription billing summary with resolution caps', async () => {
    const summary = await service.getBillingSummary('ws_88192');

    expect(summary.planTier).toBe('starter');
    expect(summary.resolutionsIncluded).toBe(300);
    expect(summary.overageResolutionRateFormatted).toBe('$0.50/resolution');
  });

  it('returns real-time BI telemetry dashboard metrics (ARR Rate, MTTR, CSAT)', async () => {
    const analytics = await service.getAnalyticsDashboard('ws_88192');

    expect(analytics.autonomousResolutionRate).toBeGreaterThan(0.8);
    expect(analytics.meanTimeToResolutionSeconds).toBeLessThan(60);
    expect(analytics.predictedCsat).toBeGreaterThan(4.5);
  });
});
