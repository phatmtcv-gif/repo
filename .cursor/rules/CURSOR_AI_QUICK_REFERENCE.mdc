# Cursor AI Quick Reference Guide

## 🚀 Quick Start for Cursor AI

When asking Cursor AI to write code, always include these context clues:

### Essential Context Phrases

```
"Use path aliases (@/, components/, hooks/) instead of relative imports"
"Use SCSS modules with variables from _variables.scss"
"Use useIntl hook for all text content"
"Follow the same pattern as [existing component name]"
"Use TypeScript interfaces, no any types"
```

---

## 📁 Path Aliases (MUST USE)

```typescript
// ✅ CORRECT
import { ROUTES } from '@/utils';
import Button from 'components/ui/button/button';
import { useLogin } from 'hooks';

// ❌ WRONG
import { ROUTES } from '../../../utils';
```

**Available aliases:**
- `@/*` → `src/*`
- `components/*`, `hooks/*`, `utils/*`, `pages/*`, `atoms/*`, `assets/*`, `styles/*`, `i18n/*`

---

## 🎨 Styling Rules

```scss
// ✅ ALWAYS use variables
.container {
  padding: $space-md;        // NOT: 16px
  color: $text-primary;     // NOT: #212b36
  border-radius: $radius-lg; // NOT: 16px
}
```

**Common variables:**
- Spacing: `$space-xs`, `$space-sm`, `$space-md`, `$space-lg`, `$space-xl`
- Colors: `$primary-main`, `$text-primary`, `$text-secondary`, `$error-main`
- Radius: `$radius-sm`, `$radius-md`, `$radius-lg`

---

## 🌐 Internationalization

```typescript
// ✅ ALWAYS use useIntl
import { useIntl } from 'react-intl';

const { formatMessage } = useIntl();
<h1>{formatMessage({ id: 'common.welcome' })}</h1>
```

**Never hardcode text** - always use translation keys.

---

## 🔌 API Calls

```typescript
// ✅ Use custom hooks
import { useAppointments } from 'hooks/services/appointment/useAppointment';

// ❌ Never use fetch directly
```

---

## 📦 Component Structure

```typescript
import { useState } from 'react';
import { useIntl } from 'react-intl';

import { ROUTES } from '@/utils';
import Button from 'components/ui/button/button';

import styles from './Component.module.scss';
import type { ComponentProps } from './types';

export default function Component({ prop1 }: ComponentProps) {
  const { formatMessage } = useIntl();
  const [state, setState] = useState<string>('');

  return <div className={styles.container}>...</div>;
}
```

---

## ✅ Pre-Commit Checklist

Before committing, run:
```bash
pnpm run prettier:fix
pnpm run lint:fix
```

Check:
- [ ] Path aliases used (no relative imports)
- [ ] SCSS variables used (no hardcoded values)
- [ ] useIntl for all text
- [ ] TypeScript types (no `any`)
- [ ] SCSS modules (not inline styles)

---

## 🎯 Common Patterns

### Form
```typescript
const [form] = Form.useForm();
<Form form={form} onFinish={handleSubmit}>
```

### Modal
```typescript
const { isVisibleModal, closeModal } = useGetModalAtom();
const isVisible = isVisibleModal === MODAL_TYPES.MY_MODAL;
```

### Pagination
```typescript
const { data, loadMore, hasMore } = usePagination({
  endpoint: '/api/endpoint',
  fetcher: (url) => getAPI(url)
});
```

---

## 📝 Naming Conventions

- Components: `PascalCase.tsx`
- Styles: `ComponentName.module.scss`
- Hooks: `useHookName.ts`
- Utils: `utilName.ts`
- Constants: `UPPER_SNAKE_CASE`

---

## 🔍 When Asking Cursor AI

**Good prompts:**
- "Add a button component at `src/components/ui/Button/Button.tsx` using SCSS modules and variables"
- "Create a form following the same pattern as LoginModal, using useIntl for labels"
- "Add pagination to ListDoctors using the usePagination hook"

**Bad prompts:**
- "Add a button" (too vague)
- "Create a form" (missing context)
- "Add pagination" (no location specified)

---

**See `CURSOR_AI_GUIDELINES.md` for complete documentation.**

