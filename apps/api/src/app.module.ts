import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module';
import { OrgModule } from './modules/org/org.module';
import { UsersModule } from './modules/users/users.module';
import { CrmModule } from './modules/crm/crm.module';
import { KnowledgeModule } from './modules/knowledge/knowledge.module';
import { AiModule } from './modules/ai/ai.module';
import { InboxModule } from './modules/inbox/inbox.module';
import { WorkflowModule } from './modules/workflow/workflow.module';
import { IntegrationsModule } from './modules/integrations/integrations.module';
import { BillingModule } from './modules/billing/billing.module';
import { SecurityModule } from './modules/security/security.module';

@Module({
  imports: [
    AuthModule,
    OrgModule,
    UsersModule,
    CrmModule,
    KnowledgeModule,
    AiModule,
    InboxModule,
    WorkflowModule,
    IntegrationsModule,
    BillingModule,
    SecurityModule,
  ],
})
export class AppModule {}
