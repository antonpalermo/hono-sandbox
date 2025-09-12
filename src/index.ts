import debug from "debug";

import { Hono } from "hono";

export const app = new Hono().basePath("/api");
const log = debug("api");

app.get("/", (c) => {
  return c.text("sample");
});

Bun.serve({
  fetch: app.fetch,
});

log(`server started on http://localhost:3000`);
