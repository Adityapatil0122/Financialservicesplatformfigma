import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-f6a873c0/health", (c) => {
  return c.json({ status: "ok" });
});

app.post("/make-server-f6a873c0/leads", async (c) => {
  try {
    const body = await c.req.json();
    const { name, phone, email, service, message } = body;
    if (!name || !phone || !service) {
      return c.json({ error: "Missing required fields" }, 400);
    }
    const id = `lead:${Date.now()}:${phone}`;
    await kv.set(id, JSON.stringify(body));
    return c.json({ success: true, id });
  } catch (error) {
    console.error("Error saving lead:", error);
    return c.json({ error: "Failed to save lead" }, 500);
  }
});

Deno.serve(app.fetch);