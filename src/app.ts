import { Hono } from "hono";
import { logger } from "hono/logger";
import { secureHeaders } from "hono/secure-headers";

import { transactionRoute } from "@/routes/transaction";

const app = new Hono().basePath("/api");

app.use(secureHeaders());
app.use("*", logger());

app.route("/transactions", transactionRoute);

export default app;
