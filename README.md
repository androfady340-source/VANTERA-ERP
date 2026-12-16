# VANTERA ERP

React + TypeScript + Vite enterprise workspace foundation using Supabase Auth and Postgres.

## Setup
1. Install Node.js 20.19+ or 22.12+.
2. Copy .env.example to .env.local and set the Supabase project URL and publishable/anon key.
3. Run npm install, then npm run dev.

Registration uses Supabase Auth metadata: company_name, full_name, business_type, country. Email confirmation follows the project's existing Auth settings. No service-role key is used in the browser.

The database has a multi-tenant company/profile model and initial operational tables for inventory, customers, suppliers, products, sales orders, purchasing and tasks. The 14 module tiles are navigation foundations, not yet complete production ERP modules. Never use placeholder totals as live financial reporting.