import { pgTable, text, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const affirmations = pgTable("affirmations", {
  id: serial("id").primaryKey(),
  text: text("text").notNull(),
});

export const insertAffirmationSchema = createInsertSchema(affirmations).pick({
  text: true,
});

export type Affirmation = typeof affirmations.$inferSelect;
export type InsertAffirmation = z.infer<typeof insertAffirmationSchema>;

export type CreateAffirmationRequest = InsertAffirmation;
export type AffirmationResponse = Affirmation;
