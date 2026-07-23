import { Injectable } from '@nestjs/common';
import { db } from '@businessai/database';
import { formatCurrency } from '@businessai/utils';
import { RecordResolutionDto } from './dtos/record-resolution.dto';

@Injectable()
export class BillingService {
  async recordResolution(workspaceId: string, dto: RecordResolutionDto) {
    const resolutionCostCents = 50; // $0.50 per autonomous resolution
    const humanAgentBaselineCents = 600; // $6.00 human baseline cost
    const savingsCents = humanAgentBaselineCents - resolutionCostCents; // $5.50 saved per resolution

    return {
      resolutionId: 'res_10492',
      workspaceId,
      conversationId: dto.conversationId,
      outcome: dto.outcome,
      costFormatted: formatCurrency(resolutionCostCents),
      savingsFormatted: formatCurrency(savingsCents),
      recordedAt: new Date(),
    };
  }

  async getBillingSummary(workspaceId: string) {
    return {
      workspaceId,
      planTier: 'starter',
      basePriceFormatted: '$199.00/mo',
      resolutionsIncluded: 300,
      resolutionsUsedThisMonth: 142,
      overageResolutionRateFormatted: '$0.50/resolution',
      estimatedMonthlyBillFormatted: '$199.00',
      totalRoiSavingsFormatted: '$781.00', // 142 * $5.50
    };
  }

  async getAnalyticsDashboard(workspaceId: string) {
    return {
      workspaceId,
      autonomousResolutionRate: 0.842, // 84.2% ARR
      meanTimeToResolutionSeconds: 42,  // 42s MTTR
      predictedCsat: 4.85,               // 4.85/5.0 CSAT
      totalCostSavedFormatted: '$781.00',
    };
  }
}
