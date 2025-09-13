import { Hono } from "hono";

export const transactionRoute = new Hono().get("/", (c) => {
  return c.text("sample");
});
