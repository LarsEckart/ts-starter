// oxlint-disable eslint/no-duplicate-imports -- A separate type-only import satisfies the configured import style.
// oxlint-disable import/no-named-export -- This module exposes its two logger utilities as its public API.
import type { ILogObj } from "tslog";
import { Logger } from "tslog";

// oxlint-disable eslint/sort-vars -- createLogger depends on log.
const log = new Logger<ILogObj>({
    // 0=silly, 1=trace, 2=debug, 3=info, 4=warn, 5=error, 6=fatal
    minLevel: 0,
    name: "ts-starter",
    // V5 groups the old flat prettyLog* keys under `pretty`.
    pretty: {
      template: "{{dateIsoStr}} {{logLevelName}} [{{name}}] {{fileNameWithLine}}\t",
      timeZone: "local",
    },
  }),
  // Create child loggers for different modules.
  createLogger = (name: string): Logger<ILogObj> => log.getSubLogger({ name });

export { createLogger, log };
