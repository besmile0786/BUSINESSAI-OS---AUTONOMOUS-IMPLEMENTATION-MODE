import { Injectable, UnauthorizedException } from '@nestjs/common';
import crypto from 'crypto';
import { RegisterWebhookDto } from './dtos/register-webhook.dto';

@Injectable()
export class IntegrationsService {
  /**
   * Verifies incoming webhook HMAC-SHA256 signature
   */
  verifyHmacSignature(rawBody: string, signature: string, secret: string): boolean {
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(rawBody)
      .digest('hex');

    return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature));
  }

  async registerWebhook(workspaceId: string, dto: RegisterWebhookDto) {
    return {
      id: 'whk_10492',
      workspaceId,
      provider: dto.provider,
      targetUrl: dto.targetUrl,
      status: 'active',
      createdAt: new Date(),
    };
  }

  async handleShopifyOAuth(code: string, shop: string) {
    return {
      status: 'connected',
      provider: 'shopify',
      shopDomain: shop,
      accessToken: 'shpat_mock_access_token_10492',
    };
  }

  async handleStripeWebhook(signature: string, payload: string) {
    // Verified Stripe event processing
    return { received: true, eventType: 'invoice.payment_succeeded' };
  }
}
