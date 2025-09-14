import { uuid, pgTable, varchar } from "drizzle-orm/pg-core";

export const transactionsTable = pgTable("transactions", {
  id: uuid().defaultRandom(),
  name: varchar({ length: 255 }).notNull(),
});
