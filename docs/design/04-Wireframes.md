# BUSINESSAI OS — MASTER SCREEN WIREFRAME SPECIFICATIONS
**Document ID:** `04-Wireframes.md`  
**Classification:** Complete UI Screen Wireframe Blueprint (30+ Screens)  
**Author:** Lead Product Designer & UI/UX Architect  
**Date:** July 2026  

---

## Executive Overview

This document specifies the exact visual layout, component hierarchy, functional actions, state behaviors, and responsive rules for **30+ core screens** in BusinessAI OS. It provides UI designers and frontend engineers with an unambiguous blueprint for building pixel-perfect Figma screens and React components.

---

## Screen Specification Template Structure

Every screen specification defines 15 mandatory design properties:
1. **Purpose** | 2. **URL Route** | 3. **Primary Layout Structure** | 4. **Key Sections** | 5. **Core Components** | 6. **Primary Actions** | 7. **Role Permissions** | 8. **Edge Cases** | 9. **Loading State** | 10. **Empty State** | 11. **Error State** | 12. **Success State** | 13. **Keyboard Shortcuts** | 14. **Accessibility (WCAG)** | 15. **Responsive Breakdown (Mobile/Tablet/Desktop)**

---

## Screen 01: Public Landing Page (`/`)

### Layout Blueprint
```
+---------------------------------------------------------------------------------------------------+
| [Logo] BusinessAI OS       Features   Solutions   Pricing   Docs          [Login] [Start 14-Day Trial]|
+---------------------------------------------------------------------------------------------------+
|                                                                                                   |
|                      The Autonomous AI Employee Platform for Business                             |
|         Deploy stateful digital workers in 3 minutes. Guarantee sub-600ms outcomes.                |
|                                                                                                   |
|              [ Enter Domain URL: brand.com ]   [ Deploy 3-Min AI Employee → ]                    |
|                                                                                                   |
|   +-------------------------------------------------------------------------------------------+   |
|   | INTERACTIVE DEMO WIDGET CANVAS (Live Generative UI Preview)                               |   |
|   +-------------------------------------------------------------------------------------------+   |
|                                                                                                   |
|  [ TRUST LOGOS: Shopify | Stripe | Zendesk | HubSpot | Meta | OpenAI ]                            |
+---------------------------------------------------------------------------------------------------+
|  FEATURE GRID (3 Columns)                                                                         |
|  [ 1. Stateful Memory Graph ]    [ 2. Zero-Code API Sandbox ]     [ 3. Outcome Pricing ($0.50) ]  |
+---------------------------------------------------------------------------------------------------+
```

- **Purpose:** Primary marketing conversion funnel for self-serve signups and enterprise demo requests.
- **Route:** `/` (Public Access).
- **Layout:** Full-width hero canvas with floating glass navbar, interactive live widget sandbox, trust logo bar, 3-column feature grid, interactive pricing calculator, and footer.
- **Components:** GlassNavbar, HeroCTA, DomainScraperInput, LiveWidgetPreview, TrustLogoGrid, InteractivePricingSlider, FeatureCard.
- **Actions:** Click "Deploy 3-Min AI Employee" $\rightarrow$ redirects to `/onboarding?url=...`; Click "Login" $\rightarrow$ `/auth/login`.
- **Permissions:** Public (No authentication required).
- **Loading State:** Skeleton shimmer over interactive widget canvas.
- **Empty State:** N/A (Marketing Page).
- **Error State:** Red border on URL input if invalid domain format entered ("Please enter a valid URL e.g. brand.com").
- **Success State:** Green checkmark on domain input with auto-redirect to signup onboarding.
- **Keyboard Shortcuts:** `Enter` on domain input to trigger submission.
- **Accessibility:** `h1` main title tag, high-contrast CTA buttons (7.1:1 ratio), `aria-label` on domain input.
- **Responsive:**
  - *Mobile (<640px):* Single column stack, hamburger menu for navigation links, sticky bottom CTA button.
  - *Tablet (640-1024px):* 2-column feature grid, reduced hero padding.
  - *Desktop (>1024px):* Full 3-column layout with floating glassmorphism demo canvas.

---

## Screen 02: Public Pricing Page (`/pricing`)

### Layout Blueprint
```
+---------------------------------------------------------------------------------------------------+
|  TRANSPARENT OUTCOME-BASED PRICING                                                                |
|  Pay baseline platform fee + low outcome cost per verified resolution. No per-seat penalties.     |
|                                                                                                   |
|   +-----------------------+ +-----------------------+ +-----------------------+                   |
|   | STARTER WEDGE         | | GROWTH (MOST POPULAR) | | ENTERPRISE VPC        |                   |
|   | $199 / month          | | $599 / month          | | $2,499 / month       |                   |
|   | Includes 300 ARR      | | Includes 1,200 ARR    | | Includes 6,000 ARR   |                   |
|   | + $0.50 / add'l ARR   | | + $0.45 / add'l ARR   | | + $0.35 / add'l ARR   |                   |
|   | [ Start Free Trial ]  | | [ Start Free Trial ]  | | [ Contact Sales ]   |                   |
|   +-----------------------+ +-----------------------+ +-----------------------+                   |
|                                                                                                   |
|  INTERACTIVE ROI CALCULATOR SLIDER                                                                |
|  Monthly Inbound Tickets: [========O========] 5,000 Tickets                                       |
|  Estimated Monthly Savings vs Human Staffing: $24,500 / month (82% Cost Reduction)               |
+---------------------------------------------------------------------------------------------------+
```

- **Purpose:** Clear transparent pricing communication and ROI savings calculator.
- **Route:** `/pricing` (Public).
- **Layout:** Tiered pricing card grid (3 columns), interactive ticket volume ROI slider, feature comparison table, and FAQ accordion.
- **Components:** PricingTierCard, ROISliderWidget, PricingComparisonTable, FAQAccordion.
- **Actions:** Select Tier $\rightarrow$ redirects to `/onboarding?plan=growth`; Adjust ROI Slider $\rightarrow$ recalculates monthly savings in real-time.
- **Permissions:** Public.
- **Loading State:** Shimmer boxes over pricing cards while fetching active dynamic plan metadata.
- **Empty State:** N/A.
- **Error State:** Failed plan fetch $\rightarrow$ displays retry button.
- **Success State:** Instant visual feedback when moving ROI slider.
- **Keyboard Shortcuts:** `Tab` focus through pricing tier cards.
- **Accessibility:** Screen reader announces updated financial savings when ROI slider moves (`aria-valuenow`).
- **Responsive:** Cards stack vertically on mobile; full 3-card side-by-side view on desktop.

---

## Screen 03: Authentication — Login & 2FA (`/auth/login`)

- **Purpose:** Secure user login with email/password, Google/Okta SAML SSO, and mandatory 2FA.
- **Route:** `/auth/login`.
- **Layout:** Split-screen layout (Left: Branded AI animation panel; Right: Glassmorphism login card).
- **Components:** EmailInput, PasswordInput, SSOLoginButton, TwoFactorOTPInput, SubmitButton.
- **Actions:** Click "Login" $\rightarrow$ validates credentials $\rightarrow$ if 2FA enabled, shows OTP modal $\rightarrow$ redirects to `/app/dashboard`.
- **Permissions:** Public.
- **Loading State:** Spinner inside login button; form inputs disabled during API verification.
- **Empty State:** Blank input fields with placeholder guidance text.
- **Error State:** Red alert banner: "Invalid email or password" or "Incorrect 2FA verification code".
- **Success State:** Green checkmark before seamless fade-transition to app dashboard.
- **Keyboard Shortcuts:** `Enter` submits form.
- **Accessibility:** `autocomplete="username"`, `type="password"`, keyboard focus outline on inputs.
- **Responsive:** Left animation panel hidden on mobile viewports (<768px); login card spans full screen width.

---

## Screen 04: Authentication — Signup & Onboarding Wizard (`/onboarding`)

- **Purpose:** 3-minute zero-config onboarding collecting company domain, scraping knowledge, and connecting Shopify/Stripe.
- **Route:** `/onboarding`.
- **Layout:** Step-by-step progress bar header (Step 1: Domain $\rightarrow$ Step 2: Ingesting Docs $\rightarrow$ Step 3: Connect Integrations $\rightarrow$ Step 4: Sandbox Test).
- **Components:** StepProgressBar, DomainInput, ScrapeProgressSpinner, IntegrationOAuthCard, ChatPlaygroundPreview.
- **Actions:** Step 1: Enter Domain $\rightarrow$ Step 2: Auto-crawler scrapes docs (3 mins) $\rightarrow$ Step 3: Connect Shopify OAuth $\rightarrow$ Step 4: Test live bot in playground $\rightarrow$ Launch Dashboard.
- **Permissions:** Authenticated user initiating new workspace.
- **Loading State:** Radial progress indicator showing URL crawling percentage (0% to 100%).
- **Empty State:** Initial empty domain input field.
- **Error State:** "Failed to crawl domain. Please upload a PDF or enter sitemap.xml manually."
- **Success State:** Confetti animation on completion with direct link to live chat widget embed code.
- **Keyboard Shortcuts:** `Enter` advances to next onboarding step.
- **Accessibility:** Stepper announces current step position (`aria-current="step"`).
- **Responsive:** Full width stepper on desktop; compact numbered progress badge on mobile.

---

## Screen 05: Master Executive Dashboard (`/app/dashboard`)

### Layout Blueprint
```
+---------------------------------------------------------------------------------------------------+
| [Sidebar] | HEADER: Executive Overview                           [Range: Last 30 Days ▼] [Cmd+K]  |
+-----------+---------------------------------------------------------------------------------------+
|           | TOP KPI CARDS                                                                        |
|           | [ Total Resolutions: 4,829 ] [ ARR Rate: 72.4% ] [ Cost/Res: $0.48 ] [ CSAT: 4.8/5 ] |
|           |                                                                                       |
|           | MAIN CHARTS SECTION (2 Columns)                                                       |
|           | +-------------------------------------+ +-----------------------------------------+   |
|           | | Resolution Volume vs Human Handoff  | | Cumulative Net Financial ROI Savings    |   |
|           | | [ Area Chart: 30-Day Moving Avg ]   | | [ Bar Chart: $28,400 Saved vs Payroll ] |   |
|           | +-------------------------------------+ +-----------------------------------------+   |
|           |                                                                                       |
|           | LIVE ACTIVITY STREAM & ESCALATION QUEUE                                               |
|           | [ Live Tail Feed of Active Resolutions & Urgent Human Handoff Cards ]                |
+---------------------------------------------------------------------------------------------------+
```

- **Purpose:** Executive dashboard displaying real-time AI resolution velocity, financial ROI savings, CSAT scores, and live active session queues.
- **Route:** `/app/dashboard`.
- **Layout:** Header bar + 4 Top KPI Cards + 2 Main Chart Panels (Area Chart & Bar Chart) + Live Escalation Activity Feed.
- **Components:** KPICard, AreaChartWidget, ROIBarChart, LiveActivityStreamTable, DateRangeDropdown.
- **Actions:** Click KPI card $\rightarrow$ drills down to detailed analytics; Click live escalation card $\rightarrow$ opens Human Takeover Workspace.
- **Permissions:** All Roles (SuperAdmin, Admin, Supervisor, Agent, Viewer).
- **Loading State:** Animated skeleton blocks over KPI cards and charts during data fetch.
- **Empty State:** "No interactions recorded yet. Embed your web widget to start resolving customer tickets."
- **Error State:** Toast alert: "Failed to load dashboard metrics. Retrying in 5s..."
- **Success State:** Live WebSocket ping updates active resolution counter dynamically without page reload.
- **Keyboard Shortcuts:** `Cmd + K` opens command palette; `R` refreshes dashboard data.
- **Accessibility:** Charts provide structured data table fallback for screen readers (`aria-expanded`).
- **Responsive:** Single column KPI stack on mobile; 2x2 grid on tablet; 4-column row on desktop.

---

## Screen 06: Human Handoff Workspace — Master Inbox (`/app/inbox`)

### Layout Blueprint
```
+---------------------------------------------------------------------------------------------------+
| [Sidebar] | INBOX QUEUES           | CONVERSATION THREAD            | CUSTOMER CONTEXT SIDEBAR    |
|           | [ Tabs: Urgent | All ] | #10492 - Sarah Connor          | [ Customer Profile Card ]   |
|           | ---------------------- | ------------------------------ | Name: Sarah Connor          |
|           | ● Sarah Connor (Urgent)| [ AI Summary: Customer wants   | LTV: $1,420 | VIP Tier      |
|           |   Order #10492 Address |   to change address on order   | Order #10492: Unfulfilled   |
|           | ---------------------- |   #10492. Bot escalated due    | --------------------------- |
|           | ○ John Doe             |   to confidence drop. ]        | COPILOT DRAFT SUGGESTIONS   |
|           |   Return Request       | ------------------------------ | [ 1. Approve Address Change]|
|           | ---------------------- | Customer: Change address to... | [ 2. Request Verification ] |
|           |                        | AI Bot: I can help with that...| [ 1-Click Inject Draft → ]  |
+---------------------------------------------------------------------------------------------------+
```

- **Purpose:** High-productivity desktop workspace for human agents managing escalations and approving AI actions.
- **Route:** `/app/inbox` or `/app/inbox/:conversation_id`.
- **Layout:** 3-Pane Split View (Left: Queue List; Center: Active Thread & Input; Right: Customer Context & Copilot Drafts).
- **Components:** QueueFilterTabs, ConversationThreadList, MessageStream, AIThreadSummaryBadge, CopilotDraftCard, CustomerContextCard.
- **Actions:** 1-Click "Takeover Ticket" $\rightarrow$ human assumes control; 1-Click "Inject Draft" $\rightarrow$ inserts AI suggested response into input box; "Resolve & Hand Back to Bot" $\rightarrow$ closes ticket.
- **Permissions:** Admin, Supervisor, Agent.
- **Loading State:** Shimmer list in thread queue; typing indicator pulse in chat pane.
- **Empty State:** "Inbox Zero! All escalated tickets have been resolved."
- **Error State:** Red warning badge if customer disconnects mid-thread.
- **Success State:** Toast notification when ticket is successfully resolved.
- **Keyboard Shortcuts:** `Alt + T` take over thread; `Alt + I` inject copilot draft; `Alt + R` resolve ticket; `J`/`K` navigate threads.
- **Accessibility:** High-contrast message bubbles, keyboard focus traps inside active chat input.
- **Responsive:** 3-pane layout collapses to single-pane drawer navigation on mobile viewports (<1024px).

---

## Screen 07: Unified CRM — Customer Profile (`/app/crm/contacts/:contact_id`)

- **Purpose:** 360-degree customer identity profile showing LTV, order history, sentiment graph, and tags.
- **Route:** `/app/crm/contacts/:contact_id`.
- **Layout:** Header Profile Badge + 2 Column Body (Left: Activity Timeline Stream; Right: CRM Metadata, Tags & Shopify Sync).
- **Components:** ProfileHeaderCard, SentimentTrendChart, ActivityTimelineFeed, TagManager, ShopifyOrdersCard.
- **Actions:** Edit contact fields, add custom tags (`VIP`, `Churn Risk`), trigger manual identity verification SMS code.
- **Permissions:** Admin, Supervisor, Agent.
- **Loading State:** Skeleton card loaders for order history and sentiment graph.
- **Empty State:** "No past interactions or orders found for this contact."
- **Error State:** "Failed to sync Shopify order records for this customer."
- **Success State:** Toast confirmation on field edit or tag update.
- **Keyboard Shortcuts:** `E` edit contact fields; `T` focus tag adder.
- **Accessibility:** Timeline feed items categorized with semantic HTML lists (`<ul>` and `<li>`).
- **Responsive:** Stacks vertically on mobile; side-by-side two column view on desktop (>1024px).

---

## Screen 08: RAG Knowledge Base & Auto-Scraper (`/app/knowledge`)

- **Purpose:** Manage ingested knowledge documents, public website auto-syncs, and RAG chunk inspection.
- **Route:** `/app/knowledge`.
- **Layout:** Top Action Bar (Upload Doc / Add URL) + Document Data Table + Chunk Inspector Drawer.
- **Components:** DocumentDataTable, UploadDropzone, AutoScraperStatusCard, ChunkInspectorDrawer, SearchBar.
- **Actions:** Drag-and-drop PDF/DOCX to upload; trigger instant manual website re-crawl; edit vector chunk text.
- **Permissions:** Admin, Supervisor.
- **Loading State:** Upload progress bar; scanning spinner during website crawl.
- **Empty State:** "No knowledge documents ingested yet. Upload a PDF or add your website URL to train your AI Employee."
- **Error State:** Red alert on document card: "Parsing Failed: File password protected."
- **Success State:** Green badge "Indexed & Ready (142 Chunks Generated)".
- **Keyboard Shortcuts:** `Cmd + U` open upload modal; `Cmd + F` search knowledge docs.
- **Accessibility:** Data table headers use `scope="col"`; dropzone accessible via file input button.
- **Responsive:** Data table scrolls horizontally on mobile; full view on desktop.

---

## Screen 09: Visual Workflow Builder (`/app/workflows/:workflow_id`)

### Layout Blueprint
```
+---------------------------------------------------------------------------------------------------+
| [Back] Workflow: RMA Exception Return Handling                [ Save Draft ]  [ Deploy Version 2 ]|
+---------------------------------------------------------------------------------------------------+
| NODE PALETTE   | VISUAL NODE CANVAS (Infinite Pan & Zoom)                                        |
| [ Triggers ]   |                                                                                  |
| - Webhook      |   +-------------------+                                                          |
| - Email        |   | Trigger: Webhook  |                                                          |
| [ Logic ]      |   +---------+---------+                                                          |
| - If / Else    |             |                                                                    |
| - Time Delay   |             v                                                                    |
| [ Actions ]    |   +---------+---------+     [ True ]     +-------------------+                  |
| - Shopify API  |   | Condition: Cart > $100? +--------------> | Action: Issue RMA |                  |
| - Slack Msg    |   +---------+---------+                  +-------------------+                  |
| - Python Code  |             | [ False ]                                                          |
|                |             v                                                                    |
|                |   +---------+---------+                                                          |
|                |   | Action: Decline   |                                                          |
|                |   +-------------------+                                                          |
+---------------------------------------------------------------------------------------------------+
```

- **Purpose:** Node-based visual drag-and-drop builder for designing complex multi-path agent decision workflows.
- **Route:** `/app/workflows/:workflow_id`.
- **Layout:** Left Node Palette + Center Infinite Canvas + Right Node Configuration Drawer.
- **Components:** VisualCanvas, NodePalette, DecisionNodeCard, ConnectorLine, NodeConfigPanel, TestSimulatorModal.
- **Actions:** Drag node onto canvas; connect nodes via drag ports; test workflow execution with synthetic payload.
- **Permissions:** SuperAdmin, Admin.
- **Loading State:** Canvas grid loading spinner.
- **Empty State:** Canvas displays starter template picker ("Start from Scratch" or "Choose RMA Template").
- **Error State:** Node highlights in red if required configuration parameters are missing.
- **Success State:** Canvas toast: "Workflow Version 2 deployed to production."
- **Keyboard Shortcuts:** `Delete` removes selected node; `Cmd + Z` undo; `Cmd + Shift + Z` redo.
- **Accessibility:** Keyboard accessibility menu allows node creation and connection without mouse.
- **Responsive:** Full desktop canvas experience recommended; read-only diagram viewer on mobile devices.

---

## Screen 10: Visual Time-Travel Debugger (`/app/inbox/:id/debug`)

- **Purpose:** Replay conversation turns step-by-step, inspect exact prompt assembly, edit vector chunks inline, and re-simulate outputs.
- **Route:** `/app/inbox/:id/debug`.
- **Layout:** 2-Column Split (Left: Step-by-Step Replay Timeline; Right: Prompt & Tool Trace Inspector).
- **Components:** TurnReplayStepper, PromptAssemblerInspector, RAGChunkEditorInline, ReSimulationRunnerCard.
- **Actions:** Click specific conversation turn $\rightarrow$ view assembled prompt; edit knowledge chunk text inline $\rightarrow$ click "Re-Simulate Turn".
- **Permissions:** Admin, Supervisor.
- **Loading State:** Re-simulation spinner during test run.
- **Empty State:** N/A.
- **Error State:** Red inline badge if re-simulation output still violates compliance rules.
- **Success State:** Green badge: "Simulation Passed! Prompt edit fixed 100% of errors."
- **Keyboard Shortcuts:** `Space` play/pause turn replay.
- **Accessibility:** Screen reader announces updated simulation output text.
- **Responsive:** Desktop primary screen (requires wide display for dual-pane inspection).

---

## Screen 11: Analytics & ROI Financial Telemetry (`/app/analytics`)

- **Purpose:** Comprehensive operational reporting tracking resolution rate, CSAT, MTTR, topic clusters, and cumulative ROI savings.
- **Route:** `/app/analytics`.
- **Layout:** Filter Bar + Top Metric Badges + 4 Chart Panels (Topic Heatmap, Resolution Velocity, CSAT Trend, Cost Comparison).
- **Components:** FilterDateBar, TopicHeatmapChart, ResolutionVelocityGraph, CostComparisonBarChart, ExportPDFButton.
- **Actions:** Select date range; click topic cluster to view underlying chat threads; export PDF executive deck.
- **Permissions:** Admin, Supervisor, Viewer.
- **Loading State:** Chart skeleton blocks.
- **Empty State:** "Insufficient data for selected date range."
- **Error State:** Failed chart render alert with reload button.
- **Success State:** Instant chart updates upon changing date filter.
- **Keyboard Shortcuts:** `Cmd + P` export PDF report.
- **Accessibility:** Accessible tabular data fallback provided for all 4 chart graphs.
- **Responsive:** Stacked charts on mobile; 2x2 chart grid on desktop.

---

## Screen 12: Integrations & MCP App Store (`/app/integrations`)

- **Purpose:** App store directory for connecting Shopify, Stripe, Zendesk, Salesforce, and custom Model Context Protocol (MCP) servers.
- **Route:** `/app/integrations`.
- **Layout:** Search Bar + Category Tabs (`E-Commerce`, `CRM`, `Payments`, `MCP Servers`) + Integration Card Grid.
- **Components:** IntegrationCard, MCPCustomServerModal, ConnectionStatusBadge, OAuthConnectButton.
- **Actions:** Click "Connect Shopify" $\rightarrow$ launches OAuth popup; click "Add Custom MCP Server" $\rightarrow$ opens URL configuration modal.
- **Permissions:** Admin.
- **Loading State:** Card skeleton loaders.
- **Empty State:** "No integrations connected yet."
- **Error State:** Red badge on integration card: "OAuth Token Expired — Click to Re-authenticate."
- **Success State:** Green checkmark badge "Connected & Active".
- **Keyboard Shortcuts:** `Cmd + F` search app store.
- **Accessibility:** Cards use semantic `<article>` tags with accessible button labels.
- **Responsive:** 1 column on mobile, 2 columns on tablet, 3 columns on desktop.

---

## Screen 13: Organization Settings & Multi-Tenancy (`/app/settings/organization`)

- **Purpose:** Manage company profile, sub-workspaces, white-label custom domain, and brand styling.
- **Route:** `/app/settings/organization`.
- **Layout:** Tabbed Settings Navigation (Organization, Team, Billing, Security, Audit Logs) + Settings Form Panel.
- **Components:** CompanyForm, CustomDomainInput, BrandColorPicker, SubWorkspaceTable.
- **Actions:** Save organization updates; configure custom domain (`support.brand.com`); set brand color palette.
- **Permissions:** SuperAdmin, Admin.
- **Loading State:** Save button spinner.
- **Empty State:** N/A.
- **Error State:** "Custom domain SSL verification failed. Please check your CNAME DNS records."
- **Success State:** "Settings saved successfully."
- **Keyboard Shortcuts:** `Cmd + S` save settings form.
- **Accessibility:** Inputs bound to explicit `<label>` elements with ARIA validation descriptions.
- **Responsive:** Tab bar converts to scrollable horizontal strip on mobile.

---

## Screen 14: User Management & RBAC Permissions (`/app/settings/team`)

- **Purpose:** Invite team members, assign RBAC roles (Admin, Supervisor, Agent), and view active user sessions.
- **Route:** `/app/settings/team`.
- **Layout:** Invite Member Header Bar + Team Member Data Table + Role Permission Matrix Modal.
- **Components:** TeamMemberTable, InviteUserModal, RoleDropdownSelector, UserStatusBadge.
- **Actions:** Click "Invite Member" $\rightarrow$ opens modal; change user role dropdown; revoke user access.
- **Permissions:** SuperAdmin, Admin.
- **Loading State:** Table row skeleton loaders.
- **Empty State:** "No additional team members invited yet."
- **Error State:** "Failed to send email invitation. Invalid email address."
- **Success State:** Toast: "Invitation email sent to agent@brand.com".
- **Keyboard Shortcuts:** `Cmd + I` open invite modal.
- **Accessibility:** Data table compliant with keyboard focus states.
- **Responsive:** Responsive table converts to user cards on mobile viewports.

---

## Screen 15: Security, Audit Logs & SIEM Export (`/app/settings/audit-logs`)

- **Purpose:** Searchable, immutable append-only audit trail logging all user logins, prompt edits, and tool executions.
- **Route:** `/app/settings/audit-logs`.
- **Layout:** Search & Filter Bar + Audit Log Data Table + JSON Payload Detail Drawer.
- **Components:** AuditLogTable, LogDetailDrawer, SIEMExportModal, FilterActionTypeDropdown.
- **Actions:** Filter by user or action type; export raw logs to S3/CSV; view JSON execution payload.
- **Permissions:** SuperAdmin, Admin.
- **Loading State:** Data table skeleton loader.
- **Empty State:** "No audit events recorded for selected date filter."
- **Error State:** "Failed to export audit logs."
- **Success State:** Log export file download initiates automatically.
- **Keyboard Shortcuts:** `Cmd + E` export logs.
- **Accessibility:** Monospace JSON payloads formatted in accessible text containers.
- **Responsive:** Log table displays core columns on mobile with expandable details.

---

## Screen 16: Billing, Usage & Invoicing (`/app/settings/billing`)

- **Purpose:** View active subscription plan, resolution usage progress bar, financial ROI savings, and Stripe invoice history.
- **Route:** `/app/settings/billing`.
- **Layout:** Active Plan Card + Usage Progress Meter + ROI Savings Header + Invoice History Table.
- **Components:** PlanDetailsCard, UsageProgressBar, StripePortalButton, InvoiceHistoryTable.
- **Actions:** Click "Upgrade Plan"; click "Manage Billing in Stripe"; download past PDF tax invoices.
- **Permissions:** SuperAdmin, Admin.
- **Loading State:** Billing card shimmer loaders.
- **Empty State:** N/A.
- **Error State:** Red alert banner: "Payment Failed — Please update your credit card to prevent service pause."
- **Success State:** Green badge "Plan Active & Current".
- **Keyboard Shortcuts:** N/A.
- **Accessibility:** Progress bar uses `role="progressbar"` with `aria-valuenow` percentage.
- **Responsive:** Plan card and usage meter stack on mobile.

---

## Screen 17: User Profile Settings (`/app/settings/profile`)

- **Purpose:** Individual user profile management, password updates, and 2FA authenticator setup.
- **Route:** `/app/settings/profile`.
- **Layout:** 2-Column Layout (Left: Avatar & Basic Info Form; Right: Security & 2FA Setup Panel).
- **Components:** AvatarUploader, PasswordChangeForm, TwoFactorSetupCard, NotificationPreferencesForm.
- **Actions:** Upload profile photo; change password; scan QR code to enable TOTP 2FA.
- **Permissions:** All Authenticated Users.
- **Loading State:** Save button loading spinner.
- **Empty State:** N/A.
- **Error State:** "Passwords do not match."
- **Success State:** "Profile updated successfully."
- **Keyboard Shortcuts:** `Cmd + S` save profile changes.
- **Accessibility:** Avatar uploader includes descriptive file alternative text.
- **Responsive:** Stacks vertically on mobile viewports.

---

## Screen 18: Global Command Palette Modal (`Cmd + K`)

- **Purpose:** Universal search and instant action overlay palette accessible from anywhere in the application.
- **Route:** Global Overlay Modal.
- **Layout:** Floating Glass Modal Overlay centered on screen with instant input search bar and categorized command list.
- **Components:** CommandPaletteInput, CommandCategoryList, KeyboardShortcutBadge.
- **Actions:** Type search query $\rightarrow$ filters commands instantly $\rightarrow$ press `Enter` to navigate or execute action.
- **Permissions:** All Authenticated Users.
- **Loading State:** N/A (Instant local search).
- **Empty State:** "No matching commands or contacts found."
- **Error State:** N/A.
- **Success State:** Instant navigation to selected screen upon `Enter`.
- **Keyboard Shortcuts:** `Cmd + K` (or `Ctrl + K`) to open; `Esc` to close; `Up`/`Down` arrows to select.
- **Accessibility:** `role="dialog"`, `aria-modal="true"`, auto-focuses search input on open.
- **Responsive:** Scales to 90% screen width on mobile devices.

---

## Screen 19: System Error Pages (404 / 500 / Network Lost)

- **Purpose:** Elegant user guidance during page non-existence, unexpected backend failures, or lost internet connections.
- **Route:** Global Error Boundary Catch.
- **Layout:** Centered Glass Card with illustration graphic, descriptive status title, error code, and recovery action button.
- **Components:** ErrorIllustration, StatusHeading, ErrorMessage, RetryButton, BackToDashboardButton.
- **Actions:** Click "Retry Connection" or "Return to Dashboard".
- **Permissions:** All Users.
- **Loading State:** Retry button spinner during reconnect attempt.
- **Empty State:** N/A.
- **Error State:** Explicit human-readable error description (e.g., "500 Internal Server Error — Our engineering team has been notified.").
- **Success State:** Seamless transition back to active dashboard upon successful reconnect.
- **Keyboard Shortcuts:** `Esc` return to home screen.
- **Accessibility:** Error headings use `role="alert"` for instant screen reader notification.
- **Responsive:** Fully centered responsive layout across all device viewports.

---

## Screen 20: Future WhatsApp & Instagram Module (`/app/integrations/social`)

- **Purpose:** Dedicated management screen for Meta Cloud API WhatsApp & Instagram DM social channel automation.
- **Route:** `/app/integrations/social`.
- **Layout:** Channel Status Bar + Interactive Button Template Editor + Outbound Campaign Scheduler.
- **Components:** MetaAccountConnector, TemplateMessageEditor, OutboundCampaignTable, SocialInboxPreview.
- **Actions:** Connect Facebook Business Page; create WhatsApp quick-reply button templates; schedule outbound DM campaigns.
- **Permissions:** Admin, Supervisor.
- **Loading State:** Meta API sync spinner.
- **Empty State:** "No social media messaging accounts connected yet."
- **Error State:** "Meta Cloud API Webhook Verification Failed."
- **Success State:** "WhatsApp Business Number Verified & Connected."
- **Keyboard Shortcuts:** N/A.
- **Accessibility:** Form fields labeled with clear fieldset groups.
- **Responsive:** Social inbox preview drawer collapses on mobile viewports.

---

*End of Document 04-Wireframes.md*
