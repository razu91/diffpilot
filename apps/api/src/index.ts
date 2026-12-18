import { app } from "./app.js";
import { env } from "./config/env.js";

const server = app.listen(env.API_PORT, env.API_HOST, () => {
  console.log(
    `DiffPilot API is running at http://${env.API_HOST}:${env.API_PORT}`,
  );
});

server.on("error", (error) => {
  console.error("Failed to start DiffPilot API:", error);
  process.exitCode = 1;
});
