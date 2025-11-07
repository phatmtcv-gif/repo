# Cursor AI Development Guidelines

## Table of Contents
1. [Project Overview](#project-overview)
2. [Project Structure](#project-structure)
3. [Code Style & Formatting](#code-style--formatting)
4. [Component Development](#component-development)
5. [API & Data Fetching](#api--data-fetching)
6. [Styling Guidelines](#styling-guidelines)
7. [Internationalization (i18n)](#internationalization-i18n)
8. [State Management](#state-management)
9. [Routing](#routing)
10. [TypeScript Guidelines](#typescript-guidelines)
11. [Best Practices for Cursor AI](#best-practices-for-cursor-ai)
12. [Common Patterns](#common-patterns)

---

## Project Overview

This is a **React 19 + TypeScript + Vite** project for a medical appointment booking system (BacSiOi). The project uses:
- **UI Library**: Ant Design (antd) v5
- **State Management**: Jotai
- **Data Fetching**: SWR (stale-while-revalidate)
- **Routing**: React Router v6
- **Styling**: SCSS Modules
- **Internationalization**: React Intl
- **Package Manager**: pnpm
- **Build Tool**: Vite

---

## Project Structure

### Directory Organization

```
src/
├── assets/          # Static assets (images, icons)
│   ├── Icons/      # SVG icon components
│   └── images/     # Image files
├── atoms/          # Jotai state atoms
├── components/     # Reusable UI components
│   ├── App/        # App-level components
│   ├── Layout/     # Layout components
│   └── ui/         # Base UI components
├── hooks/          # Custom React hooks
│   ├── api/        # API-related hooks
│   ├── core/       # Core utility hooks
│   └── services/   # Service-specific hooks
├── i18n/           # Internationalization
├── pages/          # Page components (route-level)
├── styles/         # Global SCSS files
├── types/          # TypeScript type definitions
└── utils/          # Utility functions
```

### Path Aliases

**ALWAYS use path aliases** instead of relative imports:

```typescript
// ✅ CORRECT
import { ROUTES } from '@/utils';
import Button from 'components/ui/button/button';
import { useLogin } from 'hooks';

// ❌ WRONG
import { ROUTES } from '../../../utils';
import Button from '../../ui/button/button';
```

Available aliases:
- `@/*` → `src/*`
- `components/*` → `src/components/*`
- `hooks/*` → `src/hooks/*`
- `utils/*` → `src/utils/*`
- `pages/*` → `src/pages/*`
- `atoms/*` → `src/atoms/*`
- `assets/*` → `src/assets/*`
- `styles/*` → `src/styles/*`
- `i18n/*` → `src/i18n/*`

---

## Code Style & Formatting

### Prettier Configuration

The project uses Prettier with these settings:
- **Single quotes** for strings
- **Semicolons**: Required
- **Trailing commas**: None
- **Tab width**: 2 spaces
- **Print width**: 120 characters
- **JSX single quotes**: true

**Before committing, always run:**
```bash
pnpm run prettier:fix
pnpm run lint:fix
```

### Import Order

1. External libraries (React, antd, etc.)
2. Internal imports using path aliases
3. Relative imports
4. Type imports (use `import type` when possible)

```typescript
// ✅ CORRECT
import { useState, useEffect } from 'react';
import { Button, Form, Modal } from 'antd';
import { useIntl } from 'react-intl';

import { ROUTES } from '@/utils';
import Button from 'components/ui/button/button';
import { useLogin } from 'hooks';

import styles from './Component.module.scss';
import type { ComponentProps } from './types';
```

### Naming Conventions

- **Components**: PascalCase (e.g., `DoctorCard.tsx`)
- **Files**: Match component name (e.g., `DoctorCard.tsx`, `DoctorCard.module.scss`)
- **Hooks**: camelCase starting with `use` (e.g., `useLogin.ts`)
- **Utils**: camelCase (e.g., `fetch.ts`, `storage.ts`)
- **Types**: PascalCase (e.g., `User`, `AppointmentResponse`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `ROUTES`, `STORAGE_TOKEN`)

---

## Component Development

### Component Structure

```typescript
// ✅ CORRECT Component Structure
import { useState } from 'react';
import { useIntl } from 'react-intl';

import { ROUTES } from '@/utils';
import Button from 'components/ui/button/button';

import styles from './Component.module.scss';
import type { ComponentProps } from './types';

export default function Component({ prop1, prop2 }: ComponentProps) {
  const { formatMessage } = useIntl();
  const [state, setState] = useState<string>('');

  // Event handlers
  const handleClick = () => {
    // logic
  };

  return (
    <div className={styles.container}>
      {/* JSX */}
    </div>
  );
}
```

### Component Guidelines

1. **Use default exports** for components
2. **Use named exports** for utilities, types, and constants
3. **Always use TypeScript interfaces** for props
4. **Use SCSS Modules** for component styling (not inline styles)
5. **Extract complex logic** into custom hooks
6. **Keep components focused** - one component, one responsibility

### Ant Design Components

- **Always wrap Ant Design components** in custom UI components when you need consistent styling
- **Use Ant Design's ConfigProvider** theme tokens for customization
- **Prefer Ant Design components** over custom implementations when possible

Example:
```typescript
// ✅ Use custom Button wrapper
import Button from 'components/ui/button/button';

<Button variant="filled" buttonSize="large">Click me</Button>
```

---

## API & Data Fetching

### API Hooks Pattern

**ALWAYS use custom hooks** from `hooks/services/` for API calls:

```typescript
// ✅ CORRECT
import { useAppointments } from 'hooks/services/appointment/useAppointment';

const { data, isLoading, error } = useAppointments({ limit: 10 });
```

### SWR Configuration

- Use `useSWRInfinite` for paginated data
- Use `usePagination` hook for consistent pagination handling
- Configure SWR options in `hooks/services/` hooks

### API Error Handling

- Errors are handled globally via `useApiGlobalError`
- Use `useGetAPI` and `usePostAPI` hooks for API calls
- Never use `fetch` directly - use utility functions from `utils/fetch.ts`

```typescript
// ✅ CORRECT
import useGetAPI from 'hooks/api/useGetAPI';

const getApi = useGetAPI();
const data = await getApi<ResponseType>('/api/endpoint');
```

---

## Styling Guidelines

### SCSS Modules

**ALWAYS use SCSS Modules** for component styling:

```typescript
// Component.tsx
import styles from './Component.module.scss';

<div className={styles.container}>
```

```scss
// Component.module.scss
.container {
  padding: $space-md;
  background: $color-bg;
}
```

### SCSS Variables

**ALWAYS use variables** from `styles/_variables.scss`:

```scss
// ✅ CORRECT
.container {
  padding: $space-md;
  color: $text-primary;
  border-radius: $radius-lg;
  box-shadow: $shadow-card;
}

// ❌ WRONG
.container {
  padding: 16px;
  color: #212b36;
  border-radius: 16px;
}
```

### Available Variables

- **Colors**: `$primary-main`, `$text-primary`, `$text-secondary`, `$error-main`, etc.
- **Spacing**: `$space-xs`, `$space-sm`, `$space-md`, `$space-lg`, `$space-xl`
- **Radius**: `$radius-sm`, `$radius-md`, `$radius-lg`
- **Shadows**: `$shadow-card`, `$shadow-popup1`, `$shadow-popup2`
- **Screen sizes**: `$screen-sm`, `$screen-md`, `$screen-lg`, `$screen-xl`

### Responsive Design

Use SCSS variables for breakpoints:

```scss
.container {
  padding: $space-sm;

  @media (min-width: $screen-md) {
    padding: $space-md;
  }

  @media (min-width: $screen-lg) {
    padding: $space-lg;
  }
}
```

---

## Internationalization (i18n)

### Using Translations

**ALWAYS use `useIntl` hook** for translations:

```typescript
import { useIntl } from 'react-intl';

export default function Component() {
  const { formatMessage } = useIntl();

  return (
    <div>
      <h1>{formatMessage({ id: 'common.welcome' })}</h1>
    </div>
  );
}
```

### Translation Keys

- Use descriptive, hierarchical keys: `page.component.element`
- Example: `home.search.button`, `doctor.profile.name`

### Adding New Translations

1. Add translation strings in code using `formatMessage({ id: 'key' })`
2. Run `pnpm run i18n:extract` to extract keys
3. Update translation files in `src/i18n/compiled-lang/`

---

## State Management

### Jotai Atoms

- **Global state**: Use Jotai atoms in `src/atoms/`
- **Local state**: Use `useState` for component-specific state
- **Server state**: Use SWR (not Jotai)

```typescript
// ✅ CORRECT - Global state
import { useAtom } from 'jotai';
import { authAtom } from '@/atoms/AuthAtom';

const [user, setUser] = useAtom(authAtom);

// ✅ CORRECT - Local state
const [isOpen, setIsOpen] = useState(false);

// ✅ CORRECT - Server state
const { data } = useAppointments();
```

---

## Routing

### Route Definition

Routes are defined in `src/routes.tsx`. **DO NOT modify routes directly** unless adding new pages.

### Route Constants

**ALWAYS use route constants** from `@/utils`:

```typescript
import { ROUTES } from '@/utils';
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();
navigate(ROUTES.DOCTOR_PROFILE.replace(':id', doctorId));
```

### Protected Routes

Use `ProtectedRoute` component for authenticated routes:

```typescript
{
  path: ROUTES.MANAGEMENT,
  element: (
    <ProtectedRoute>
      <Management />
    </ProtectedRoute>
  )
}
```

---

## TypeScript Guidelines

### Type Definitions

- **Place types** in `src/types/` directory
- **Use interfaces** for object shapes
- **Use types** for unions, intersections, and computed types
- **Export types** from `types/index.ts` when shared

```typescript
// ✅ CORRECT
export interface User {
  id: string;
  name: string;
  email: string;
}

export type UserRole = 'patient' | 'doctor' | 'pharmacy';
```

### Type Safety

- **Never use `any`** - use `unknown` if type is truly unknown
- **Use type assertions sparingly** - prefer type guards
- **Enable strict mode** (already enabled in tsconfig)

---

## Best Practices for Cursor AI

### When Asking Cursor AI to Write Code

1. **Be specific about file locations**:
   ```
   "Add a new component at src/components/ui/Modal/Modal.tsx"
   ```

2. **Specify path aliases**:
   ```
   "Use @/utils for imports, not relative paths"
   ```

3. **Mention existing patterns**:
   ```
   "Follow the same pattern as DoctorCard component"
   ```

4. **Specify styling approach**:
   ```
   "Use SCSS modules and variables from _variables.scss"
   ```

5. **Request TypeScript types**:
   ```
   "Create TypeScript interfaces for all props"
   ```

### When Asking Cursor AI to Modify Code

1. **Provide context**:
   ```
   "In the Management component, add a new tab for prescriptions"
   ```

2. **Specify requirements**:
   ```
   "Add pagination using the usePagination hook, similar to ListDoctors"
   ```

3. **Mention dependencies**:
   ```
   "Use the useAppointments hook and display data in a table"
   ```

### Code Review Checklist for AI-Generated Code

Before accepting AI-generated code, verify:

- [ ] Uses path aliases (`@/`, `components/`, etc.) instead of relative imports
- [ ] Uses SCSS modules with variables from `_variables.scss`
- [ ] Uses `useIntl` for all user-facing text
- [ ] Uses proper TypeScript types (no `any`)
- [ ] Follows component structure pattern
- [ ] Uses custom hooks for API calls (not direct fetch)
- [ ] Uses route constants from `@/utils`
- [ ] Matches Prettier formatting (run `pnpm run prettier:fix`)
- [ ] No ESLint errors (run `pnpm run lint`)

---

## Common Patterns

### Form Handling with Ant Design

```typescript
import { Form } from 'antd';
import { useIntl } from 'react-intl';

export default function FormComponent() {
  const { formatMessage } = useIntl();
  const [form] = Form.useForm();

  const handleSubmit = async (values: FormValues) => {
    // Handle submission
  };

  return (
    <Form form={form} onFinish={handleSubmit}>
      <Form.Item
        name="field"
        label={formatMessage({ id: 'form.field.label' })}
        rules={[{ required: true }]}
      >
        <Input />
      </Form.Item>
    </Form>
  );
}
```

### Modal Pattern

```typescript
import { Modal } from 'antd';
import { useGetModalAtom } from '@/atoms/ModalAtom';
import { MODAL_TYPES } from '@/utils';

export default function MyModal() {
  const { isVisibleModal, closeModal } = useGetModalAtom();
  const isVisible = isVisibleModal === MODAL_TYPES.MY_MODAL;

  return (
    <Modal open={isVisible} onCancel={closeModal}>
      {/* Content */}
    </Modal>
  );
}
```

### Pagination Pattern

```typescript
import { usePagination } from 'hooks/core/usePagination';
import { getAPI } from '@/utils';

const { data, total, isLoading, loadMore, hasMore } = usePagination({
  endpoint: '/api/doctors',
  limit: 10,
  fetcher: (url) => getAPI<ResponseType>(url)
});
```

### Loading States

```typescript
import SpinLoading from 'components/ui/SpinLoading/SpinLoading';

if (isLoading) {
  return <SpinLoading />;
}
```

---

## Quick Reference

### Commands

```bash
# Development
pnpm dev                    # Start dev server

# Build
pnpm build                  # Production build
pnpm build:staging          # Staging build

# Code Quality
pnpm lint                   # Check linting
pnpm lint:fix               # Fix linting issues
pnpm prettier               # Check formatting
pnpm prettier:fix           # Fix formatting

# i18n
pnpm i18n:extract           # Extract translation keys
pnpm translate              # Translate keys
```

### File Naming

- Component: `ComponentName.tsx`
- Styles: `ComponentName.module.scss`
- Types: `componentName.ts` (in `types/` directory)
- Hooks: `useHookName.ts`
- Utils: `utilName.ts`

### Import Examples

```typescript
// Utils
import { ROUTES, getLocalStorage } from '@/utils';

// Components
import Button from 'components/ui/button/button';
import { AntdLayout } from 'components/Layout';

// Hooks
import { useLogin } from 'hooks';
import { useAppointments } from 'hooks/services/appointment/useAppointment';

// Types
import type { User } from '@/types/user';

// Styles
import styles from './Component.module.scss';
```

---

## Additional Notes

- **Never commit** without running `prettier:fix` and `lint:fix`
- **Always test** your changes in the browser before committing
- **Follow existing patterns** - consistency is key
- **Ask questions** if unsure about patterns or conventions
- **Update this guide** if you discover new patterns or best practices

---

**Last Updated**: 2024
**Project**: BacSiOi - Medical Appointment Booking System

