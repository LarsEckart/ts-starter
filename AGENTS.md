# CLAUDE.md

Project guidelines for AI assistants.

## Project Overview

TypeScript project using pnpm + tsx for execution, vitest for testing, tsup for building, with tslog for logging, oxfmt for formatting, and oxlint for linting.

## Commands

- `pnpm dev` - Run with watch mode
- `pnpm start` - Run the app
- `pnpm build` - Build to dist/
- `pnpm lint` - Lint with oxlint
- `pnpm lint:fix` - Lint and auto-fix
- `pnpm format` - Format with oxfmt
- `pnpm check` - Full check (format + lint + typecheck)
- `pnpm test` - Run tests
- `pnpm test:watch` - Run tests in watch mode

## Code Style

- Use oxfmt for formatting (run `pnpm format` before committing)
- Use oxlint for linting
- Strict TypeScript settings enabled
- Use the configured tslog logger from `src/logger.ts`
- Use `@/*` path alias for imports from src/

## Project Structure

- `src/` - Source code
- `src/logger.ts` - Configured tslog instance
- `dist/` - Build output (gitignored)
