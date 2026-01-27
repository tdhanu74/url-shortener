import express from "express";
import { rateLimit } from "express-rate-limit";
import { prisma } from "./util/client";
import route from "./controller/route";
import dotenv from "dotenv";
import cluster from "cluster";
import { availableParallelism } from "os";
import logger from "./util/logger";

if (cluster.isPrimary) {
  const numOfCPUs = availableParallelism();
  for (let i = 0; i < numOfCPUs; i++) {
    cluster.fork();
  }
  cluster.on("exit", (worker, code, signal) => {
    logger
      .child({ workerProcessId: worker.process.pid })
      .warn(`Worker Process Died with exit code (${code})`);
  });
} else {
  dotenv.config({ path: ".env" });

  const app = express();
  const limiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    limit: 20,
    legacyHeaders: false,
    standardHeaders: "draft-8",
  });

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(limiter);

  app.use(route);

  app.listen(process.env.PORT, () => {
    logger.info("Starting on port:", process.env.PORT);
  });
}
