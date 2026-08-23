# CLAUDE.md

Project guidelines for AI assistants.

## Project Overview

TypeScript project using Bun as runtime, package manager, bundler (`bun build`), and test runner (`bun test`), with tslog for logging, oxfmt for formatting, oxlint (plus the vendored anti-slop plugin) for linting, and TypeScript 7 (`tsc --noEmit`) for typechecking.

## Commands

- `bun dev` - Run with watch mode
- `bun start` - Run the app
- `bun run build` - Bundle to dist/
- `bun run lint` - Lint with oxlint
- `bun run lint:fix` - Lint and auto-fix
- `bun run format` - Format with oxfmt
- `bun run check` - Full check (format + lint + typecheck)
- `bun test` - Run tests
- `bun test --watch` - Run tests in watch mode

## Code Style

- Use oxfmt for formatting (run `bun run format` before committing)
- Use oxlint for linting; config lives in `oxlint.config.ts`
- The vendored anti-slop plugin (`tools/oxlint/anti-slop/`) bans patterns like chained type assertions, `unknown` params/returns, and module mocking; type assertions need a `SAFETY:` comment
- Strict TypeScript settings enabled
- Tests use the built-in `bun:test` module (`import { describe, expect, it } from "bun:test"`)
- Use the configured tslog logger from `src/logger.ts`
- Use `@/*` path alias for imports from src/

## Project Structure

- `src/` - Source code
- `src/logger.ts` - Configured tslog instance
- `tools/oxlint/anti-slop/` - Vendored oxlint plugin (don't lint/format, but do maintain)
- `dist/` - Build output (gitignored)
