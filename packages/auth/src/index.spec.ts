import { signAccessToken, verifyAccessToken, hashPassword, comparePassword } from './index';
import { UserSession } from '@businessai/types';

describe('Authentication Package Unit Tests (@businessai/auth)', () => {
  const secret = 'super-secret-jwt-key-min-32-chars-long!';
  const mockSession: UserSession = {
    userId: 'usr_10492',
    workspaceId: 'ws_88192',
    organizationId: 'org_99182',
    email: 'sarah.connor@brand.com',
    role: 'admin',
  };

  it('signs and verifies a valid 15-minute JWT access token', () => {
    const token = signAccessToken(mockSession, secret, 900);
    expect(typeof token).toBe('string');

    const decoded = verifyAccessToken(token, secret);
    expect(decoded.userId).toBe(mockSession.userId);
    expect(decoded.email).toBe(mockSession.email);
    expect(decoded.role).toBe(mockSession.role);
  });

  it('throws an error for an invalid or tampered JWT token', () => {
    expect(() => verifyAccessToken('invalid_tampered_token_string', secret)).toThrow('ERR_INVALID_OR_EXPIRED_TOKEN');
  });

  it('hashes and compares passwords securely using 12-round bcrypt', async () => {
    const plainPassword = 'SuperSecretPassword123!';
    const hashed = await hashPassword(plainPassword);
    expect(hashed).not.toBe(plainPassword);

    const isMatch = await comparePassword(plainPassword, hashed);
    expect(isMatch).toBe(true);

    const isWrongMatch = await comparePassword('WrongPassword', hashed);
    expect(isWrongMatch).toBe(false);
  });
});
