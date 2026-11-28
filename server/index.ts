import express from "express";
import type { NextFunction, Request, Response } from "express";
import { handleContact, type ContactPayload } from "./contact.js";

const app = express();
const port = Number(process.env.PORT ?? 8787);
const allowed = (process.env.ALLOWED_ORIGIN ?? "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.disable("x-powered-by");
app.use(express.json({ limit: "16kb" }));

app.use((req: Request, res: Response, next: NextFunction) => {
  const origin = req.headers.origin;
  if (origin && allowed.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  }

  if (req.method === "OPTIONS") {
    res.sendStatus(204);
    return;
  }

  next();
});

app.get("/health", (_req: Request, res: Response) => {
  res.json({ ok: true });
});

app.post("/api/contact", async (req: Request, res: Response) => {
  const ip = req.ip ?? req.socket.remoteAddress ?? "unknown";
  const result = await handleContact(req.body as ContactPayload, ip);
  res.status(result.status).json(result.body);
});

app.use((_req: Request, res: Response) => {
  res.status(404).json({ ok: false, error: "مسیر پیدا نشد." });
});

app.listen(port, () => {
  console.log(`contact API on http://localhost:${port}`);
});
