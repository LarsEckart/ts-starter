# CLAUDE.md

Project guidelines for AI assistants.

## Project Overview

TypeScript project using Bun runtime with tslog for logging, oxfmt for formatting, and oxlint for linting.

## Commands

- `bun dev` - Run with watch mode
- `bun start` - Run the app
- `bun run build` - Build to dist/
- `bun run lint` - Lint with oxlint
- `bun run lint:fix` - Lint and auto-fix
- `bun run format` - Format with oxfmt
- `bun run check` - Full check (format + lint + typecheck)
- `bun test` - Run tests

## Code Style

- Use oxfmt for formatting (run `bun run format` before committing)
- Use oxlint for linting
- Strict TypeScript settings enabled
- Use the configured tslog logger from `src/logger.ts`
- Use `@/*` path alias for imports from src/

## Project Structure

- `src/` - Source code
- `src/logger.ts` - Configured tslog instance
- `dist/` - Build output (gitignored)
