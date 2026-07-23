import { Test, TestingModule } from '@nestjs/testing';
import crypto from 'crypto';
import { IntegrationsService } from './integrations.service';

describe('IntegrationsService Unit Tests (Module 09: Native Ecosystem & Integrations)', () => {
  let service: IntegrationsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [IntegrationsService],
    }).compile();

    service = module.get<IntegrationsService>(IntegrationsService);
  });

  it('verifies valid HMAC-SHA256 signatures for incoming webhooks', () => {
    const secret = 'webhook_secret_key_123';
    const payload = JSON.stringify({ event: 'order.created', id: 'ord_10492' });
    const signature = crypto.createHmac('sha256', secret).update(payload).digest('hex');

    const isValid = service.verifyHmacSignature(payload, signature, secret);
    expect(isValid).toBe(true);
  });

  it('registers a new integration webhook endpoint', async () => {
    const result = await service.registerWebhook('ws_88192', {
      provider: 'shopify',
      targetUrl: 'https://api.businessaios.com/v1/webhooks/shopify',
      secret: 'supersecret',
    });

    expect(result.id).toBe('whk_10492');
    expect(result.provider).toBe('shopify');
    expect(result.status).toBe('active');
  });

  it('processes Shopify OAuth code exchange', async () => {
    const result = await service.handleShopifyOAuth('code_123', 'mystore.myshopify.com');

    expect(result.status).toBe('connected');
    expect(result.shopDomain).toBe('mystore.myshopify.com');
  });
});
