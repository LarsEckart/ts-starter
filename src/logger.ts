import { Logger, type ILogObj } from "tslog";

export const log: Logger<ILogObj> = new Logger({
  name: "ts-starter",
  prettyLogTemplate: "{{dateIsoStr}} {{logLevelName}} [{{name}}] {{fileNameWithLine}}\t",
  prettyLogTimeZone: "local",
  minLevel: 0, // 0=silly, 1=trace, 2=debug, 3=info, 4=warn, 5=error, 6=fatal
});

// Create child loggers for different modules
export function createLogger(name: string): Logger<ILogObj> {
  return log.getSubLogger({ name });
}
