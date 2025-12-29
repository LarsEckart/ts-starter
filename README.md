# ts-starter

A TypeScript project scaffold using Bun, tslog, oxfmt, and oxlint.

## Tech Stack

- **Runtime**: [Bun](https://bun.sh) - Fast JavaScript runtime & package manager
- **Logging**: [tslog](https://github.com/fullstack-build/tslog) - Powerful TypeScript logger
- **Formatting**: [oxfmt](https://oxc.rs/) - Fast code formatter from oxc
- **Linting**: [oxlint](https://oxc.rs/) - Fast linter from oxc

## Getting Started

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

| Script          | Description                          |
| --------------- | ------------------------------------ |
| `bun dev`       | Run with file watching               |
| `bun start`     | Run the application                  |
| `bun run build` | Build for production                 |
| `bun run lint`  | Lint code with oxlint                |
| `bun run lint:fix` | Lint and auto-fix issues          |
| `bun run format`| Format code with oxfmt               |
| `bun run format:check` | Check formatting without changes |
| `bun run check` | Run format check, lint, and typecheck |
| `bun test`      | Run tests                            |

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
