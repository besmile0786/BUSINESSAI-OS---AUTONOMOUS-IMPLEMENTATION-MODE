import { IsNotEmpty, IsString, IsUrl } from 'class-validator';

export class RegisterWebhookDto {
  @IsString()
  @IsNotEmpty({ message: 'Integration provider is required' })
  provider!: 'shopify' | 'stripe' | 'google' | 'meta';

  @IsUrl({}, { message: 'Must provide a valid webhook target URL' })
  @IsNotEmpty()
  targetUrl!: string;

  @IsString()
  @IsNotEmpty({ message: 'Webhook secret is required for HMAC signing' })
  secret!: string;
}
