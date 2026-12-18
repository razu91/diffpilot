import express, { type Express } from "express";
import { errorHandler } from "./middleware/error-handler.js";
import { notFoundHandler } from "./middleware/not-found.js";
import { healthRouter } from "./modules/health/health.route.js";

export const app: Express = express();

app.disable("x-powered-by");

app.use(express.json({ limit: "1mb" }));

app.use("/api/health", healthRouter);

app.use(notFoundHandler);
app.use(errorHandler);
