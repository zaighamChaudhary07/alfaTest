# Project Structure & Conventions

## Folder Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (dashboard)/        # Dashboard route group
│   │   ├── constants/      # Dashboard-specific data
│   │   │   └── dashboard.ts
│   │   ├── dashboard/      # Dashboard pages
│   │   │   ├── components/ # Page-specific components
│   │   │   ├── cards/      # Nested routes
│   │   │   └── page.tsx
│   │   ├── layout/         # Dashboard layout
│   │   │   ├── AppSidebar.tsx
│   │   │   └── header.tsx
│   │   └── layout.tsx
│   ├── globals.css
│   ├── layout.tsx          # Root layout
│   └── page.tsx
├── assets/                 # Static assets (images, icons)
├── components/
│   └── ui/                 # Shadcn/primitive UI components
├── hooks/                  # Custom React hooks
└── lib/                    # Utilities
    └── utils.ts
```

## Naming Conventions

- **Components**: PascalCase (e.g., `PaymentCard.tsx`, `CurrencySelect.tsx`)
- **Hooks**: camelCase with `use` prefix (e.g., `use-mobile.ts`, `use-on-click-outside.ts`)
- **Constants**: camelCase exports (e.g., `cashflowChartData`, `savingPlans`)
- **Files**: kebab-case for utilities, PascalCase for components

## Data Flow

- **Constants** (`app/(dashboard)/constants/dashboard.ts`): Centralized mock data for cashflow, saving plans, transactions
- **Components**: Import from `@/components/ui`, `@/lib/utils`, and constants
- **Assets**: Use direct imports for `next/image` (avoid barrel re-exports for images)

## Component Organization

- **Shared UI** (`components/ui/`): Reusable primitives (Button, Card, Table, etc.)
- **Feature components** (`app/(dashboard)/dashboard/components/`): Dashboard-specific (PaymentCard, Cashflow, etc.)
- **Layout** (`app/(dashboard)/layout/`): AppSidebar, Header

## Path Aliases

- `@/*` → `src/*`
