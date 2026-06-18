# ts-starter

A TypeScript project scaffold using pnpm, tsx, vitest, tslog, oxfmt, and oxlint.

## Tech Stack

- **Package Manager**: [pnpm](https://pnpm.io) - Fast, disk space efficient package manager
- **Runtime**: [tsx](https://github.com/privatenumber/tsx) - TypeScript execution via esbuild
- **Testing**: [vitest](https://vitest.dev) - Fast Vite-native test framework
- **Building**: [tsup](https://tsup.egoist.dev) - Bundle TypeScript with esbuild
- **Logging**: [tslog](https://github.com/fullstack-build/tslog) - Powerful TypeScript logger
- **Formatting**: [oxfmt](https://oxc.rs/) - Fast code formatter from oxc
- **Linting**: [oxlint](https://oxc.rs/) - Fast linter from oxc

## Getting Started

```bash
# Install dependencies
pnpm install

# Run in development mode (with watch)
pnpm dev

# Run once
pnpm start

# Build for production
pnpm build
```

## Scripts

| Script              | Description                          |
| ------------------- | ------------------------------------ |
| `pnpm dev`          | Run with file watching               |
| `pnpm start`        | Run the application                  |
| `pnpm build`        | Build for production                 |
| `pnpm lint`         | Lint code with oxlint                |
| `pnpm lint:fix`     | Lint and auto-fix issues             |
| `pnpm format`       | Format code with oxfmt               |
| `pnpm format:check` | Check formatting without changes     |
| `pnpm check`        | Run format check, lint, and typecheck |
| `pnpm test`         | Run tests                            |
| `pnpm test:watch`   | Run tests in watch mode              |

## Project Structure

```
├── src/
│   ├── index.ts        # Application entry point
│   ├── index.test.ts   # Example test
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
