import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const snippets = pgTable("snippets", {
  id: serial("id").primaryKey(),
  pseudocode: text("pseudocode").notNull(),
  pythonCode: text("python_code"),
  output: text("output"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertSnippetSchema = createInsertSchema(snippets).omit({ 
  id: true, 
  createdAt: true 
});

export type Snippet = typeof snippets.$inferSelect;
export type InsertSnippet = z.infer<typeof insertSnippetSchema>;

export type TranslateRequest = {
  pseudocode: string;
};

export type TranslateResponse = {
  pythonCode: string;
};

export type ExecuteRequest = {
  pythonCode: string;
};

export type ExecuteResponse = {
  output: string;
  error?: string;
};
