import { Controller, Post, Get, Body, Query, Req, Headers, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { IntegrationsService } from './integrations.service';
import { RegisterWebhookDto } from './dtos/register-webhook.dto';

@Controller('v1/integrations')
export class IntegrationsController {
  constructor(private readonly integrationsService: IntegrationsService) {}

  @Post('webhooks/register')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('superadmin', 'admin')
  @HttpCode(HttpStatus.CREATED)
  async registerWebhook(@Req() req: any, @Body() dto: RegisterWebhookDto) {
    return this.integrationsService.registerWebhook(req.user.workspaceId, dto);
  }

  @Get('shopify/oauth/callback')
  async shopifyCallback(@Query('code') code: string, @Query('shop') shop: string) {
    return this.integrationsService.handleShopifyOAuth(code, shop);
  }

  @Post('stripe/webhook')
  @HttpCode(HttpStatus.OK)
  async stripeWebhook(@Headers('stripe-signature') signature: string, @Body() body: any) {
    return this.integrationsService.handleStripeWebhook(signature, JSON.stringify(body));
  }
}
