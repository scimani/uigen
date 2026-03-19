# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run setup          # First-time setup: install deps, generate Prisma client, run migrations
npm run dev            # Start dev server with Turbopack (http://localhost:3000)
npm run build          # Production build
npm run test           # Run all tests with Vitest
npx vitest run <file>  # Run a single test file
npm run db:reset       # Reset database (destructive)
npx prisma migrate dev # Apply schema changes and regenerate client
npx prisma studio      # Open Prisma DB GUI
```

## Environment

Create a `.env` file:
```
ANTHROPIC_API_KEY=""   # If empty, a mock provider is used (generates demo components)
JWT_SECRET=""          # Defaults to "development-secret-key" if unset
```

Database is SQLite at `prisma/dev.db`, auto-created on first migration.

## Architecture

UIGen is an AI-powered React component generator. Users describe components in chat; Claude generates code in real-time via streaming. Components are rendered live in an iframe with no disk writes.

### Data Flow

1. User sends a message → `ChatInterface` → `useChat()` (Vercel AI SDK) → `POST /api/chat`
2. API route creates a `VirtualFileSystem` from serialized state, streams `streamText()` with two tools: `str_replace_editor` (create/edit/view files) and `file_manager` (rename/delete)
3. Client receives tool calls → `FileSystemProvider.handleToolCall()` mutates in-memory FS → increments `refreshTrigger`
4. `PreviewFrame` detects trigger → recompiles JSX via Babel Standalone → generates iframe HTML with an esm.sh import map → re-renders live preview
5. On stream completion, API persists messages + serialized FS to the DB project record

### Key Abstractions

**`VirtualFileSystem`** (`src/lib/file-system.ts`): In-memory Map-based file tree. Serialized to JSON for DB persistence and passed in every API request body. Never writes to disk.

**`FileSystemContext`** (`src/lib/contexts/file-system-context.tsx`): Holds the FS instance, exposes mutation helpers, and owns `refreshTrigger` that drives preview re-renders.

**`ChatContext`** (`src/lib/contexts/chat-context.tsx`): Wraps Vercel AI SDK's `useChat()`, injects serialized file system into every request body, and routes tool call results to `FileSystemContext`.

**`jsx-transformer.ts`** (`src/lib/transform/jsx-transformer.ts`): Runs Babel Standalone in the browser to compile JSX → ES6, detects bare imports, and builds an esm.sh import map for the iframe.

**`provider.ts`** (`src/lib/provider.ts`): Returns a real `claude-haiku-4-5` model if `ANTHROPIC_API_KEY` is set, otherwise a mock `LanguageModelV1` that generates static demo components — useful for development without an API key.

### Authentication

JWT stored in an httpOnly cookie (`auth-token`, 7-day expiry). All auth logic lives in server actions (`src/actions/index.ts`). Anonymous users can use the app fully; their work is tracked in `sessionStorage` via `anon-work-tracker.ts` and converted to a real project on sign-up.

### Routing

- `/` — Home: redirects authenticated users to their first project (or creates one); shows anonymous UI otherwise
- `/[projectId]` — Project page: server-side auth check, loads project from DB, renders `MainContent`
- `/api/chat` — Streaming AI endpoint; max duration 120s

### `node-compat.cjs`

Required on startup via `NODE_OPTIONS`. Deletes `localStorage`/`sessionStorage` globals that Node 25+ exposes, which would otherwise break SSR `typeof` checks. All `package.json` run scripts include this via `cross-env`.

### Styling & UI

Tailwind CSS v4, Radix UI primitives, `cn()` utility from `src/lib/utils.ts`. Path alias `@/` maps to `src/`.
