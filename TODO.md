# Inventory Application Development TODO

## 1. Install Dependencies
- [ ] Install Prisma ORM and PostgreSQL driver: `npm install prisma @prisma/client pg`
- [ ] Install shadcn/ui for UI components: Initialize shadcn/ui and add components like Button, Input, Table, etc.

## 2. Set Up Prisma
- [x] Initialize Prisma: `npx prisma init`
- [x] Define database schema in `prisma/schema.prisma` with models: Category, Item, IncomingGoods, OutgoingGoods, Transaction
- [ ] Run Prisma migration: `npx prisma migrate dev --name init`

## 3. Create API Routes
- [x] Create `app/api/categories/route.ts` for CRUD on categories
- [x] Create `app/api/items/route.ts` for CRUD on items
- [x] Create `app/api/incoming/route.ts` for incoming goods
- [x] Create `app/api/outgoing/route.ts` for outgoing goods
- [x] Create `app/api/transactions/route.ts` for POS transactions
- [x] Create `app/api/reports/stock-opname/route.ts` for stock opname report
- [x] Create `app/api/reports/profit-loss/route.ts` for profit loss report

## 4. Build Frontend Pages
- [x] Update `app/page.tsx` to dashboard with overview
- [x] Create `app/categories/page.tsx` for category management
- [x] Create `app/items/page.tsx` for item management
- [x] Create `app/incoming/page.tsx` for incoming goods
- [x] Create `app/outgoing/page.tsx` for outgoing goods
- [x] Create `app/transactions/page.tsx` for POS
- [x] Create `app/reports/page.tsx` for reports overview
- [x] Create `app/reports/stock-opname/page.tsx` for stock opname
- [x] Create `app/reports/profit-loss/page.tsx` for profit loss

## 5. Implement UI Components
- [x] Create reusable components in `components/` directory (e.g., forms, tables)
- [x] Style with Tailwind CSS

## 6. Followup Steps
- [ ] Seed initial data if needed
- [ ] Test CRUD operations and reports
- [x] Run the app locally: `npm run dev`
- [x] Verify database connection and functionality
