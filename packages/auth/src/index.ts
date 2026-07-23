// BUSINESSAI OS — MASTER AUTHENTICATION PACKAGE (@businessai/auth)
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { UserSession } from '@businessai/types';

export interface JwtTokenPayload extends UserSession {
  iat?: number;
  exp?: number;
}

/**
 * Signs a short-lived JWT access token (15-min default expiration)
 */
export function signAccessToken(payload: UserSession, secret: string, expiresInSeconds = 900): string {
  return jwt.sign(payload, secret, { expiresIn: expiresInSeconds });
}

/**
 * Validates and decodes a JWT access token
 */
export function verifyAccessToken(token: string, secret: string): JwtTokenPayload {
  try {
    return jwt.verify(token, secret) as JwtTokenPayload;
  } catch (error) {
    throw new Error('ERR_INVALID_OR_EXPIRED_TOKEN');
  }
}

/**
 * Hashes a plaintext password using bcrypt with 12 salt rounds
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(12);
  return bcrypt.hash(password, salt);
}

/**
 * Compares a plaintext password against a bcrypt hash
 */
export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}
