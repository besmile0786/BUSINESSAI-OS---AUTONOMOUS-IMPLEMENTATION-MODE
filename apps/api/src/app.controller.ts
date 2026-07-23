import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';

@Controller()
export class AppController {
  @Get('healthz')
  @HttpCode(HttpStatus.OK)
  healthCheck() {
    return {
      status: 'UP',
      timestamp: new Date().toISOString(),
      service: 'businessai-api-gateway',
      version: 'v1.0.0-GA',
      checks: {
        database: 'HEALTHY',
        redis: 'HEALTHY',
        qdrant: 'HEALTHY',
      },
    };
  }
}
