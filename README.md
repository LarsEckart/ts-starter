# ts-starter

A TypeScript project scaffold using Bun, tslog, oxfmt, and oxlint.

## Tech Stack

- **Runtime & Package Manager**: [Bun](https://bun.sh) - Runs TypeScript natively, installs packages, bundles, and tests
- **Testing**: [bun test](https://bun.sh/docs/cli/test) - Bun's built-in, Jest-compatible test runner
- **Building**: [bun build](https://bun.sh/docs/bundler) - Bun's built-in bundler
- **Typechecking**: [TypeScript 7](https://devblogs.microsoft.com/typescript/) - Native (Go) compiler via `tsc --noEmit` (Bun runs TS without typechecking, so this stays a separate step)
- **Logging**: [tslog](https://github.com/fullstack-build/tslog) - Powerful TypeScript logger
- **Formatting**: [oxfmt](https://oxc.rs/) - Fast code formatter from oxc
- **Linting**: [oxlint](https://oxc.rs/) - Fast linter from oxc

## Getting Started

Requires [Bun](https://bun.sh) 1.4+.

```bash
# Install dependencies
bun install

# Run in development mode (with watch)
bun dev

# Run once
bun start

# Build for production
bun run build
```

## Scripts

| Script               | Description                           |
| -------------------- | ------------------------------------- |
| `bun dev`            | Run with file watching                |
| `bun start`          | Run the application                   |
| `bun run build`      | Bundle to `dist/` with `bun build`    |
| `bun run lint`       | Lint code with oxlint                 |
| `bun run lint:fix`   | Lint and auto-fix issues              |
| `bun run format`     | Format code with oxfmt                |
| `bun run format:check` | Check formatting without changes    |
| `bun run check`      | Run format check, lint, and typecheck |
| `bun test`           | Run tests                             |
| `bun test --watch`   | Run tests in watch mode               |

## Project Structure

```
├── src/
│   ├── index.ts        # Application entry point
│   ├── index.test.ts   # Example test (bun:test)
│   └── logger.ts       # tslog configuration
├── oxlint.json         # oxlint configuration
├── tsconfig.json       # TypeScript configuration
└── package.json
```

## Logging

The project uses tslog with a pre-configured logger. Example usage:

```typescript
import { log, createLogger } from "./logger";

// Use the main logger
log.info("Hello world");

// Create a child logger for a module
const myLogger = createLogger("my-module");
myLogger.debug("Module initialized");

// Log with structured data
log.info("User action", { userId: "123", action: "login" });
```

## License

MIT
