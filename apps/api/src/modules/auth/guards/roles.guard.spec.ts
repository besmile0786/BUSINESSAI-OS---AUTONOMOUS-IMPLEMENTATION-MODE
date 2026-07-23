import { ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RolesGuard } from './roles.guard';

describe('RolesGuard Unit Tests (RBAC)', () => {
  let guard: RolesGuard;
  let reflector: Reflector;

  beforeEach(() => {
    reflector = new Reflector();
    guard = new RolesGuard(reflector);
  });

  const createMockContext = (userRole?: string): ExecutionContext => {
    return {
      getHandler: jest.fn(),
      getClass: jest.fn(),
      switchToHttp: () => ({
        getRequest: () => ({
          user: userRole ? { role: userRole } : null,
        }),
      }),
    } as any;
  };

  it('allows access if no required roles are specified', () => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue(null);
    const context = createMockContext('viewer');

    expect(guard.canActivate(context)).toBe(true);
  });

  it('allows SuperAdmin to access Admin protected routes via hierarchy', () => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue(['admin']);
    const context = createMockContext('superadmin');

    expect(guard.canActivate(context)).toBe(true);
  });

  it('throws ForbiddenException if Viewer attempts Admin protected routes', () => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue(['admin']);
    const context = createMockContext('viewer');

    expect(() => guard.canActivate(context)).toThrow(ForbiddenException);
  });
});
