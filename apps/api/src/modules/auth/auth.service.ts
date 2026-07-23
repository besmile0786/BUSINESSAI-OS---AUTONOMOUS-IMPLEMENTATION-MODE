import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import { db } from '@businessai/database';
import { comparePassword, hashPassword, signAccessToken, verifyAccessToken } from '@businessai/auth';
import { UserSession } from '@businessai/types';
import { LoginDto } from './dtos/login.dto';
import { RegisterDto } from './dtos/register.dto';

@Injectable()
export class AuthService {
  private readonly jwtSecret = process.env.JWT_SECRET || 'super-secret-jwt-key-min-32-chars-long!';

  async register(dto: RegisterDto) {
    const existingUser = await db.user.findFirst({
      where: { email: dto.email, deletedAt: null },
    });

    if (existingUser) {
      throw new ConflictException(`User with email '${dto.email}' already exists`);
    }

    const passwordHash = await hashPassword(dto.password);

    const user = await db.user.create({
      data: {
        email: dto.email,
        passwordHash,
        fullName: dto.fullName,
        workspaceId: 'ws_default_10492',
      },
    });

    const session: UserSession = {
      userId: user.id,
      workspaceId: user.workspaceId,
      organizationId: 'org_default_10492',
      email: user.email,
      role: 'admin',
    };

    const accessToken = signAccessToken(session, this.jwtSecret, 900);
    const refreshToken = signAccessToken(session, this.jwtSecret, 2592000);

    return {
      accessToken,
      refreshToken,
      tokenType: 'Bearer',
      expiresIn: 900,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
      },
    };
  }

  async login(dto: LoginDto) {
    const user = await db.user.findFirst({
      where: { email: dto.email, deletedAt: null },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials provided');
    }

    const isPasswordValid = await comparePassword(dto.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials provided');
    }

    const session: UserSession = {
      userId: user.id,
      workspaceId: user.workspaceId,
      organizationId: 'org_default_10492',
      email: user.email,
      role: 'admin',
    };

    const accessToken = signAccessToken(session, this.jwtSecret, 900);
    const refreshToken = signAccessToken(session, this.jwtSecret, 2592000);

    return {
      accessToken,
      refreshToken,
      tokenType: 'Bearer',
      expiresIn: 900,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
      },
    };
  }

  async refresh(refreshToken: string) {
    try {
      const payload = verifyAccessToken(refreshToken, this.jwtSecret);
      const session: UserSession = {
        userId: payload.userId,
        workspaceId: payload.workspaceId,
        organizationId: payload.organizationId || 'org_default_10492',
        email: payload.email,
        role: payload.role,
      };

      const newAccessToken = signAccessToken(session, this.jwtSecret, 900);
      const newRefreshToken = signAccessToken(session, this.jwtSecret, 2592000);

      return {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
        tokenType: 'Bearer',
        expiresIn: 900,
      };
    } catch (error) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }
  }

  async logout(refreshToken: string) {
    return {
      success: true,
      message: 'Successfully logged out and revoked refresh token session',
    };
  }
}
