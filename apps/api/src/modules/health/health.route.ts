import { Router, type Router as ExpressRouter } from "express";
import { getHealthStatus } from "./health.service.js";

export const healthRouter: ExpressRouter = Router();

healthRouter.get("/", (_req, res) => {
  res.status(200).json(getHealthStatus());
});
