# Clerk Authentication & Routing Standards

Guidelines for authentication and user routing in the Link Shortener project using Clerk.

## Authentication Rules

### Clerk is the Single Source of Truth

- **Clerk only**: All authentication must go through Clerk
- **No alternatives**: Do not implement custom auth, OAuth alternatives, or other auth methods
- **Complete integration**: Use Clerk for all user identity and session management

## Route Protection

### Dashboard Route Protection

The `/dashboard` route is **protected** and must enforce authentication:

```typescript
// ✓ Good - app/dashboard/layout.tsx
import { currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await currentUser();

  if (!user) {
    redirect('/sign-in');
  }

  return <div>{children}</div>;
}
```

**Rules:**

- All routes under `/dashboard` require authentication
- Unauthenticated users are redirected to `/sign-in`
- Check happens in layout or page component before rendering
- Use `currentUser()` from `@clerk/nextjs/server` (server-side only)

### Homepage Redirect Logic

**Logged-in users accessing the homepage must be redirected to the dashboard:**

```typescript
// ✓ Good - app/page.tsx
import { currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function HomePage() {
  const user = await currentUser();

  // Redirect authenticated users to dashboard
  if (user) {
    redirect('/dashboard');
  }

  return (
    <div>
      {/* Public homepage content */}
    </div>
  );
}
```

**Rules:**

- Check authentication on the public homepage
- Redirect to `/dashboard` if user is authenticated
- Allow unauthenticated users to see public content
- No circular redirects

## Sign In & Sign Up Modal

### Modal Configuration

All Clerk sign-in and sign-up flows should launch as **modals**, not full-page redirects:

```typescript
// ✓ Good - Using Clerk modal components
import { SignIn, SignUp } from '@clerk/nextjs';

export function AuthModal({ type }: { type: 'sign-in' | 'sign-up' }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-slate-900 rounded-lg p-8 max-w-md w-full">
        {type === 'sign-in' ? (
          <SignIn
            appearance={{
              elements: {
                rootBox: 'w-full',
                card: 'shadow-none border-0',
              },
            }}
          />
        ) : (
          <SignUp
            appearance={{
              elements: {
                rootBox: 'w-full',
                card: 'shadow-none border-0',
              },
            }}
          />
        )}
      </div>
    </div>
  );
}
```

**Rules:**

- Always use Clerk's `<SignIn />` and `<SignUp />` components
- Render as modals (not full pages)
- Customize appearance to match app theme
- Keep modal styling consistent across the app
- Close modal on successful authentication

### Redirect After Authentication

- Set `redirectUrl` to navigate to dashboard after login
- Use `/dashboard` as the default redirect destination

```typescript
// ✓ Good - Redirect to dashboard after auth
<SignIn redirectUrl="/dashboard" />
<SignUp redirectUrl="/dashboard" />
```

## User Context in Components

### Server Components

Use `currentUser()` for server-side authentication checks:

```typescript
// ✓ Good - Server component
import { currentUser } from '@clerk/nextjs/server';

export default async function Dashboard() {
  const user = await currentUser();

  if (!user) {
    redirect('/sign-in');
  }

  return <div>Welcome, {user.firstName}</div>;
}
```

### Client Components

Use `useUser()` hook for client-side user access:

```typescript
// ✓ Good - Client component
'use client';

import { useUser } from '@clerk/nextjs';

export function UserProfile() {
  const { user, isSignedIn } = useUser();

  if (!isSignedIn) return null;

  return <div>{user?.firstName}</div>;
}
```

## API Route Protection

All API routes that modify user data must be protected:

```typescript
// ✓ Good - Protected API route
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Process request with authenticated user
  return NextResponse.json({ success: true });
}
```

**Rules:**

- Check authentication with `auth()` from `@clerk/nextjs/server`
- Return 401 if not authenticated
- Verify user owns resource before allowing mutations
- Always validate ownership in API routes

## Environment Configuration

Required environment variables in `.env.local`:

```bash
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_publishable_key
CLERK_SECRET_KEY=your_secret_key
```

**Rules:**

- `NEXT_PUBLIC_*` prefix only for public keys
- Secret keys are server-side only
- Never expose secret keys in client code
- Set up in Clerk dashboard first

## Session Management

- Sessions are managed automatically by Clerk
- No need for custom session storage
- User is automatically logged out when session expires
- Use `<UserButton />` for user menu and logout

```typescript
// ✓ Good - User button in header
import { UserButton } from '@clerk/nextjs';

export function Header() {
  return (
    <header>
      <h1>My App</h1>
      <UserButton afterSignOutUrl="/" />
    </header>
  );
}
```

## Security Best Practices

- ✅ Always check authentication before protected operations
- ✅ Verify user ownership before allowing mutations
- ✅ Use proper HTTP status codes (401, 403)
- ✅ Never expose user data to unauthorized users
- ✅ Keep secret keys in server-side environment variables
- ✅ Validate all user input on the server
- ✅ Use HTTPS in production

## Clerk Integration Checklist

When adding authentication to a new route:

- [ ] Wrap app with `<ClerkProvider>` in root layout
- [ ] Add `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` to `.env.local`
- [ ] Add `CLERK_SECRET_KEY` to `.env.local`
- [ ] Check authentication in protected routes
- [ ] Use modals for sign-in/sign-up UI
- [ ] Redirect authenticated users from public pages
- [ ] Use `currentUser()` in server components
- [ ] Use `useUser()` in client components
- [ ] Verify ownership in API routes
- [ ] Return proper HTTP status codes
- [ ] Test authentication flow in dev environment

## No Alternative Auth Methods

🚫 **Do NOT:**

- Implement custom password authentication
- Use any other OAuth provider (GitHub, Google, etc.)
- Use JWT tokens directly for authentication
- Store user data in local database separately from Clerk
- Skip authentication checks on protected routes
- Return user data without verifying authentication
- Mix Clerk with other auth libraries

All authentication flows must go through Clerk's managed solution.
