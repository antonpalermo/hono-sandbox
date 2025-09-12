import { describe, expect, it } from "bun:test";
import { app } from "./index";

describe("server", () => {
  it("should run with flying clours", async () => {
    const res = await app.request("/api");
    expect(res.status).toBe(200);
  });
});
