import app from "./app.js";
import config from "./config/config.js";
import connectDB from "./config/db.js";
import logger from "./utils/logger.js";

let server;

// Establish database connection and start listening on the configured port
connectDB()
  .then(() => {
    server = app.listen(config.port, () => {
      logger.info(
        `Server running in ${config.env} mode on port ${config.port}`,
      );
    });
  })
  .catch((err) => {
    logger.error(`Database connection failed: ${err.message}`);
  });

const exitHandler = () => {
  if (server) {
    server.close(() => {
      logger.info("Server connection closed gracefully");
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
};

const unexpectedErrorHandler = (error) => {
  logger.error(error);
  exitHandler();
};

// Handle process-wide exception events
process.on("uncaughtException", unexpectedErrorHandler);
process.on("unhandledRejection", unexpectedErrorHandler);

process.on("SIGTERM", () => {
  logger.info("SIGTERM signal received. Shutting down gracefully...");
  if (server) {
    server.close();
  }
});
