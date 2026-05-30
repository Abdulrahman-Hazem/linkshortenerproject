# Link Shortener Project - LLM Agent Instructions

This document contains instructions for LLM coding agents working on the Link Shortener project. These standards ensure consistency, maintainability, and code quality across the entire codebase.

## Table of Contents

1. [Quick Reference](#quick-reference)
2. [Critical GUID for LLMs](#critical-guid-for-llms)
3. [Project Overview](#project-overview)
4. [Tech Stack](#tech-stack)
5. [Common Tasks](#common-tasks)
6. [Code Review Checklist](#code-review-checklist)

## Quick Reference

**Project**: Link Shortener - A full-stack Next.js application for creating and managing shortened URLs  
**Main Branch**: `main`  
**Node Version**: 20+  
**Package Manager**: npm  
**Language**: TypeScript with strict mode enabled

### Essential Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint

# Generate database migrations
npm run drizzle:generate

# Run database migrations
npm run drizzle:migrate
```

## Project Overview

The Link Shortener is a modern web application that allows users to create shortened URLs with custom slugs, track click analytics, and manage their link portfolio.

### Key Features

- User authentication via Clerk
- Create and manage shortened links
- Custom slug support
- Click analytics tracking
- Dark mode support
- Responsive design

### Database Schema

- **users**: Managed by Clerk (no local user table)
- **links**: Short link definitions with metadata
- **analytics**: Click tracking and statistics (optional future feature)

## Tech Stack

### Core

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript 5 (strict mode)
- **Runtime**: Node.js

### Frontend

- **UI Library**: React 19
- **Styling**: Tailwind CSS 4 + PostCSS
- **Component Library**: shadcn/ui + Radix UI
- **Icons**: Lucide React
- **Utilities**: clsx, class-variance-authority

### Backend

- **ORM**: Drizzle ORM
- **Database**: Neon PostgreSQL (serverless)
- **Authentication**: Clerk
- **API**: Next.js API routes

### Development

- **Linter**: ESLint 9
- **Type Checker**: TypeScript 5
- **Bundler**: Next.js (Turbopack)

## Critical GUID for LLMs

⚠️ **IMPORTANT INSTRUCTION** ⚠️

**ALWAYS refer to the relevant .md file BEFORE generating any code.**

Before writing any code or making changes:

1. Identify which area of the project you're working on (components, database, styling, auth, etc.)
2. Locate and read the corresponding `.md` file in the project (see [Standards Documentation](#standards-documentation) below)
3. Follow the patterns, conventions, and guidelines specified in that file
4. Apply the standards consistently throughout your implementation

This ensures code consistency, maintainability, and adherence to project standards across the entire codebase.

## Standards Documentation

Documentation files in `/docs` directory provide detailed guidelines for specific areas:

- **[shadcn-ui-standards.md](/docs/shadcn-ui-standards.md)** - UI component standards, shadcn/ui usage guidelines, component composition, and why custom components are prohibited
- **[clerk-auth-routing.md](/docs/clerk-auth-routing.md)** - Clerk authentication, route protection, and user navigation patterns (sign-in/sign-up modals, dashboard redirect logic)

## Common Tasks

### Creating a New Component

```typescript
// 1. Create file in appropriate location
// components/links/LinkCard.tsx

'use client'; // Only if needed

interface LinkCardProps {
  readonly id: number;
  readonly slug: string;
  readonly title?: string;
  readonly onClick: () => void;
}

// 2. Type the component properly
export default function LinkCard({
  id,
  slug,
  title,
  onClick,
}: LinkCardProps) {
  return (
    <div
      onClick={onClick}
      className="p-4 rounded-lg bg-white hover:shadow-md transition-shadow cursor-pointer dark:bg-slate-800"
    >
      <h3 className="font-semibold text-lg">{title || slug}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">/{slug}</p>
    </div>
  );
}
```

**Checklist:**

- [ ] Component file in correct location
- [ ] Props interface with readonly and explicit types
- [ ] Default export
- [ ] Tailwind classes with dark mode
- [ ] No prop drilling (use context if needed)

### Creating a Database Service

```typescript
// db/services/links.ts

import { db } from "@/db";
import { links } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export interface CreateLinkInput {
  slug: string;
  originalUrl: string;
  userId: string;
  title?: string;
}

export async function createLink(
  input: CreateLinkInput,
): Promise<typeof links.$inferSelect> {
  try {
    const [link] = await db
      .insert(links)
      .values({
        slug: input.slug,
        originalUrl: input.originalUrl,
        userId: input.userId,
        title: input.title,
      })
      .returning();

    return link;
  } catch (error) {
    console.error("Error creating link:", error);
    throw error;
  }
}
```

**Checklist:**

- [ ] Input interface for function parameters
- [ ] Proper return type annotation
- [ ] Try-catch error handling
- [ ] Consistent naming (snake_case for DB, camelCase for TS)
- [ ] Type-safe queries with Drizzle

### Creating a Protected API Route

```typescript
// app/api/links/route.ts

import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { createLink } from "@/db/services/links";

export async function POST(request: NextRequest) {
  // 1. Check authentication
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // 2. Parse request
    const data = await request.json();

    // 3. Validate input
    if (!data.slug || !data.originalUrl) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // 4. Process
    const link = await createLink({
      slug: data.slug,
      originalUrl: data.originalUrl,
      userId,
    });

    // 5. Return success
    return NextResponse.json(link, { status: 201 });
  } catch (error) {
    console.error("Error creating link:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
```

**Checklist:**

- [ ] Check authentication with `auth()`
- [ ] Return 401 if not authenticated
- [ ] Parse and validate request body
- [ ] Use database services
- [ ] Return appropriate status codes
- [ ] Handle errors properly

### Creating a Page with Data Fetching

```typescript
// app/dashboard/links/page.tsx

import { currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { getLinksByUserId } from '@/db/services/links';
import { LinkList } from '@/components/links/LinkList';

export const metadata = {
  title: 'My Links',
  description: 'Manage your shortened links',
};

export default async function LinksPage() {
  // 1. Check authentication (server-side)
  const user = await currentUser();

  if (!user) {
    redirect('/sign-in');
  }

  // 2. Fetch data on server
  const links = await getLinksByUserId(user.id);

  // 3. Return server-rendered component
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">My Links</h1>
      <LinkList links={links} />
    </div>
  );
}
```

**Checklist:**

- [ ] Check authentication
- [ ] Redirect if not authenticated
- [ ] Fetch data in server component
- [ ] Define metadata
- [ ] Use type-safe database functions
- [ ] Pass data to client components

## Code Review Checklist

Use this checklist when submitting or reviewing code:

### TypeScript & Type Safety

- [ ] No `any` types (unless documented)
- [ ] All functions have explicit return types
- [ ] All props are properly typed
- [ ] No unused imports or variables
- [ ] Proper error handling with try-catch

### React & Components

- [ ] Components are one per file
- [ ] Props are in interfaces/types
- [ ] Client components marked with `'use client'`
- [ ] Proper composition (no prop drilling)
- [ ] No console.logs or debugging code

### Styling

- [ ] Tailwind classes used (no custom CSS unless necessary)
- [ ] Dark mode support with `dark:` prefix
- [ ] Responsive design implemented
- [ ] Proper spacing and typography

### Database

- [ ] Database functions typed properly
- [ ] Error handling in queries
- [ ] Query parameters validated
- [ ] Authorization checks (ownership verification)
- [ ] Using snake_case for DB columns

### Next.js & Routes

- [ ] API routes return proper status codes
- [ ] Server components used by default
- [ ] Client boundary as low as possible
- [ ] Proper error handling
- [ ] Authentication checks in protected routes

### Authentication

- [ ] User is authenticated (401 if not)
- [ ] User owns resource before modifying (403 if not)
- [ ] No secret keys exposed
- [ ] Proper HTTP status codes

### General Code Quality

- [ ] Follows naming conventions
- [ ] Self-documenting code
- [ ] No magic numbers (use constants)
- [ ] Related functionality grouped
- [ ] Tests written if applicable

## Important Patterns

### Always Use These Patterns

1. **Path aliases for imports**

   ```typescript
   ✓ import { Button } from '@/components/ui/button';
   ✗ import { Button } from '../../components/ui/button';
   ```

2. **Explicit types everywhere**

   ```typescript
   ✓ const data: UserData = await fetchUser(id);
   ✗ const data = await fetchUser(id);
   ```

3. **Early returns for guard clauses**

   ```typescript
   ✓ if (!user) return null;
   ✗ if (user) { return <div>...</div>; } else { return null; }
   ```

4. **Type narrowing with type guards**

   ```typescript
   ✓ if (typeof value === 'string') { /* value is string */ }
   ✗ const str = value as string;
   ```

5. **Optional chaining and nullish coalescing**
   ```typescript
   ✓ const name = user?.profile?.name ?? 'Unknown';
   ✗ const name = user.profile.name || 'Unknown';
   ```

## Project Rules

### ✅ DO

- Use TypeScript strict mode
- Use async/await for asynchronous operations
- Return proper HTTP status codes from API routes
- Check authentication before protected operations
- Use environment variables for configuration
- Write self-documenting code
- Use Tailwind CSS for styling
- Use dark mode support
- Follow naming conventions strictly
- Keep components focused and small

### ❌ DON'T

- Don't use `any` type
- Don't mix Promise.then() with async/await
- Don't skip error handling
- Don't expose secret keys
- Don't hardcode values (use constants/env vars)
- Don't create deeply nested components
- Don't skip authentication checks
- Don't return inconsistent response formats
- Don't leave debugging code in commits
- Don't ignore TypeScript errors

## Last Updated

May 2026 - Link Shortener Project v0.1.0
