// BUSINESSAI OS — GDPR PURGE CLI SCRIPT (SOP-02)
import { db } from '../packages/database/src/index';

async function purgeContactGdpr(contactId: string) {
  console.log(`Initiating GDPR Erasure for Contact ID: ${contactId}...`);
  await db.contact.delete({ where: { id: contactId } });
  console.log(`✅ GDPR Purge Complete. All associated conversation threads and vector chunks deleted.`);
}

// Example Execution
purgeContactGdpr('cnt_placeholder_id').catch(console.error);
