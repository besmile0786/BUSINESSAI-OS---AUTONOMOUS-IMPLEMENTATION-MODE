import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { db } from '@businessai/database';

@Injectable()
export class TenantContextInterceptor implements NestInterceptor {
  async intercept(context: ExecutionContext, next: CallHandler): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();
    const user = request?.user;

    if (user && user.workspaceId) {
      // Enforce PostgreSQL Row-Level Security (RLS) workspace context
      await db.$executeRawUnsafe(`SET LOCAL app.current_workspace_id = '${user.workspaceId}'`);
    }

    return next.handle();
  }
}
