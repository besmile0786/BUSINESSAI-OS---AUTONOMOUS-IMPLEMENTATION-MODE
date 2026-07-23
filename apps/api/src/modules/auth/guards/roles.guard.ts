import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role } from '@businessai/types';
import { ROLES_KEY } from '../decorators/roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  private readonly roleHierarchy: Record<Role, number> = {
    superadmin: 100,
    admin: 80,
    supervisor: 60,
    agent: 40,
    viewer: 20,
  };

  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();

    if (!user || !user.role) {
      throw new ForbiddenException('User identity or role unverified');
    }

    const userWeight = this.roleHierarchy[user.role as Role] || 0;
    const hasPermission = requiredRoles.some(
      (requiredRole) => userWeight >= (this.roleHierarchy[requiredRole] || 0),
    );

    if (!hasPermission) {
      throw new ForbiddenException(
        `User role '${user.role}' lacks necessary permission for this action`,
      );
    }

    return true;
  }
}
