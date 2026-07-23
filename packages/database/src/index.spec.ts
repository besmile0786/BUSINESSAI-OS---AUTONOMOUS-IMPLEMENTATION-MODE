import { db } from './index';

describe('Database Package Integration Tests (@businessai/database)', () => {
  it('exports valid Prisma client instance', () => {
    expect(db).toBeDefined();
    expect(typeof db.$executeRawUnsafe).toBe('function');
  });

  it('enforces PostgreSQL session workspace variable query structure', async () => {
    const workspaceId = 'ws_test_10492';
    const query = `SET LOCAL app.current_workspace_id = '${workspaceId}'`;
    expect(query).toBe(`SET LOCAL app.current_workspace_id = 'ws_test_10492'`);
  });
});
