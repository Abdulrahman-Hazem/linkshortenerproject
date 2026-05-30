# shadcn/ui Component Standards

This document outlines mandatory standards for UI component usage across the Link Shortener project.

## Core Rule

**ALL UI elements MUST use shadcn/ui components. DO NOT create custom components.**

## shadcn/ui Component Library

The project includes the shadcn/ui component library integrated with:

- **Framework**: React 19 with Next.js
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **Primitives**: Radix UI (underlying library for shadcn/ui)

## Available Components

Common shadcn/ui components available for use:

- `Button` - Interactive buttons with variants
- `Card` - Container components
- `Input` - Form text inputs
- `Select` - Dropdown selections
- `Dialog` - Modal dialogs
- `Sheet` - Side panels
- `Dropdown Menu` - Menu components
- `Navigation Menu` - Navigation structures
- `Tabs` - Tabbed interfaces
- `Toast` - Notifications
- `Alert` - Alert messages
- `Checkbox` - Checkboxes
- `Radio Group` - Radio buttons
- `Label` - Form labels
- `Badge` - Status indicators

For the complete list, check the `components/ui/` directory.

## Usage Guidelines

### 1. Import from shadcn/ui

```typescript
// ✓ CORRECT
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// ✗ WRONG
import Button from "@/components/Button"; // custom component
import { Button as CustomButton } from "@/lib/Button"; // custom component
```

### 2. Compose Components

Use shadcn/ui components as building blocks. Compose them together rather than creating new custom ones:

```typescript
// ✓ CORRECT - Composing shadcn/ui components
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function LinkCard({ title, slug }: LinkCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title || slug}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-gray-600">/{slug}</p>
        <Button className="mt-4">Copy Link</Button>
      </CardContent>
    </Card>
  );
}

// ✗ WRONG - Creating custom component
export default function LinkCard({ title, slug }: LinkCardProps) {
  return (
    <div className="custom-link-card">
      <h3>{title || slug}</h3>
      <p>/{slug}</p>
      <button>Copy Link</button>
    </div>
  );
}
```

### 3. Use Variants and Props

shadcn/ui components have built-in variants. Use these instead of creating variations:

```typescript
// ✓ CORRECT - Use built-in variants
import { Button } from '@/components/ui/button';

<Button variant="default">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>

// ✗ WRONG - Custom variants
<button className="btn-primary">Primary</button>
<button className="btn-custom-style">Custom</button>
```

### 4. Styling with Tailwind

Extend shadcn/ui components using Tailwind classes:

```typescript
// ✓ CORRECT
import { Button } from '@/components/ui/button';

<Button className="w-full rounded-lg hover:shadow-lg transition-shadow">
  Submit
</Button>

// ✗ WRONG - Creating custom styled version
const CustomButton = styled.button`
  width: 100%;
  padding: 10px;
  border-radius: 8px;
`;
```

### 5. Dark Mode Support

shadcn/ui components include dark mode support. Extend with dark mode classes when needed:

```typescript
// ✓ CORRECT
<Button className="dark:bg-slate-800 dark:text-white">
  Dark Mode Button
</Button>

// ✗ WRONG - Creating separate component for dark mode
<DarkButton>{children}</DarkButton>
```

### 6. Form Components

For forms, use shadcn/ui form components or raw shadcn/ui inputs with proper labels:

```typescript
// ✓ CORRECT
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

<div className="space-y-4">
  <div>
    <Label htmlFor="slug">Custom Slug</Label>
    <Input id="slug" placeholder="my-link" />
  </div>
  <Button>Create Link</Button>
</div>

// ✗ WRONG - Custom form elements
<div className="form-group">
  <input className="custom-input" placeholder="my-link" />
  <button className="custom-button">Create Link</button>
</div>
```

### 7. Icons from Lucide React

Use Lucide React icons with shadcn/ui:

```typescript
// ✓ CORRECT
import { Button } from '@/components/ui/button';
import { Copy, Trash2 } from 'lucide-react';

<Button size="sm" variant="ghost">
  <Copy className="w-4 h-4" />
</Button>

<Button size="sm" variant="ghost">
  <Trash2 className="w-4 h-4 text-red-500" />
</Button>

// ✗ WRONG - Custom icons or separate icon libraries
<button>
  <svg>...</svg>
</button>
```

## When to Create a New Component

A new component file in `components/` (not custom UI) should only be created when:

1. It composes multiple shadcn/ui components together
2. It encapsulates complex logic or state management
3. It's reused across multiple pages
4. The shadcn/ui component doesn't exist

**Example:** A `LinkCard` component that uses `Card`, `Button`, and `Badge` is valid because it composes shadcn/ui components.

```typescript
// ✓ CORRECT - Composition of shadcn/ui components
// components/links/LinkCard.tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface LinkCardProps {
  readonly id: number;
  readonly slug: string;
  readonly title?: string;
  readonly clicks: number;
}

export default function LinkCard({ slug, title, clicks }: LinkCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title || slug}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-600">/{slug}</p>
          <Badge>{clicks} clicks</Badge>
        </div>
        <Button className="w-full">Copy Link</Button>
      </CardContent>
    </Card>
  );
}
```

## Code Review Checklist

When reviewing UI code, verify:

- [ ] All UI elements use shadcn/ui components
- [ ] No custom HTML buttons, inputs, or form elements
- [ ] No styled-components or custom CSS components
- [ ] Icons from Lucide React
- [ ] Proper use of component variants
- [ ] Dark mode support where applicable
- [ ] Consistent spacing and styling with Tailwind
- [ ] Accessibility features from Radix UI preserved

## Troubleshooting

### Component Not Found

If a component is not in `components/ui/`, add it using:

```bash
npx shadcn-ui@latest add component-name
```

### Need a Variation

Before creating a custom component:

1. Check if shadcn/ui has a variant (e.g., `variant="ghost"`)
2. Use Tailwind classes for customization
3. Compose existing components
4. Only create a wrapper if absolutely necessary

### Performance

shadcn/ui components are optimized for performance. No performance benefit from custom components unless they serve a specific architectural purpose (not styling).

## References

- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Radix UI Primitives](https://www.radix-ui.com)
- [Tailwind CSS Utilities](https://tailwindcss.com)
- [Lucide React Icons](https://lucide.dev)
