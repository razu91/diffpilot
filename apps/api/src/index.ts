import express from "express";
import { z } from "zod";

const envSchema = z.object({
    API_HOST: z.string().default("127.0.0.1"),
    API_PORT: z.coerce.number().int().positive().default(4000),
});

const env = envSchema.parse(process.env);

const app = express();

app.disable("x-powered-by");

app.use(express.json({limit: "1mb"}));

app.get("/api/health", (req, res) => {
    res.status(200).json({ 
        status: "ok",
        service: "diffpilot-api",
    });
});

app.listen(env.API_PORT, env.API_HOST, () => {
    console.log(
        `DiffPilot API is running at http://${env.API_HOST}:${env.API_PORT}`
    );
});