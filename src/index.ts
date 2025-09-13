import debug from "debug";
import app from "@/app";

const log = debug("api");

Bun.serve({
  fetch: app.fetch,
});

log(`server started on http://localhost:3000`);
