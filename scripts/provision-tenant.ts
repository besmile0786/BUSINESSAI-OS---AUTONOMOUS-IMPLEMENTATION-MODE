// BUSINESSAI OS — TENANT PROVISIONING CLI SCRIPT (SOP-01)
import { db } from '../packages/database/src/index';

async function provisionTenant(orgName: string, slug: string, planTier = 'starter') {
  console.log(`Provisioning Organization: ${orgName} (${slug})...`);
  const org = await db.organization.create({
    data: {
      name: orgName,
      slug,
      workspaces: {
        create: {
          name: `${orgName} Default Workspace`,
          slug: 'default',
          planTier,
        },
      },
    },
    include: { workspaces: true },
  });

  console.log(`✅ Tenant Provisioned Successfully! Org ID: ${org.id}, Workspace ID: ${org.workspaces[0].id}`);
}

// Example Execution
provisionTenant('Acme Corp', 'acme-corp', 'enterprise').catch(console.error);
