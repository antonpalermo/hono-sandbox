import dotenv from "dotenv";
import { defineConfig } from "drizzle-kit";

dotenv.config({
  path: `.env.${process.env.NODE_ENV}`,
});

console.log(process.env.DATABASE_URL);

export default defineConfig({
  out: "./migrations",
  schema: "./src/database/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
