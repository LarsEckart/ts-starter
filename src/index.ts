import { log, createLogger } from "./logger";

// Main application logger
log.info("Application starting...");

// Example of creating a child logger for a specific module
const dbLogger = createLogger("database");
dbLogger.debug("Database module initialized");

// Demonstrate different log levels
log.silly("This is a silly log");
log.trace("This is a trace log");
log.debug("This is a debug log");
log.info("This is an info log");
log.warn("This is a warning log");
log.error("This is an error log");

// Example with structured data
log.info("User action", {
  action: "login",
  timestamp: new Date().toISOString(),
  userId: "123",
});

log.info("Application ready! 🚀");
