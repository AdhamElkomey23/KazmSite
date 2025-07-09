import { pgTable, text, serial, integer, boolean, timestamp, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

// Admin users table
export const admins = pgTable("admins", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Uploaded images table
export const uploadedImages = pgTable("uploaded_images", {
  id: serial("id").primaryKey(),
  filename: text("filename").notNull(),
  originalName: text("original_name").notNull(),
  path: text("path").notNull(),
  size: integer("size").notNull(),
  mimeType: text("mime_type").notNull(),
  category: text("category").notNull(), // 'hotel', 'experience', 'destination', 'general'
  pageId: text("page_id"), // specific page/item this image belongs to
  sectionId: text("section_id"), // specific section within the page (hero, gallery, amenities, etc.)
  description: text("description"),
  uploadedBy: integer("uploaded_by").references(() => admins.id),
  uploadedAt: timestamp("uploaded_at").defaultNow(),
});

// Experiences pricing table
export const experiences = pgTable("experiences", {
  id: serial("id").primaryKey(),
  title: text("title").notNull().unique(),
  category: text("category").notNull(),
  pricePerPerson: decimal("price_per_person", { precision: 10, scale: 2 }).notNull(),
  priceFor2: decimal("price_for_2", { precision: 10, scale: 2 }),
  priceFor3: decimal("price_for_3", { precision: 10, scale: 2 }),
  priceFor4: decimal("price_for_4", { precision: 10, scale: 2 }),
  priceFor5: decimal("price_for_5", { precision: 10, scale: 2 }),
  priceFor6: decimal("price_for_6", { precision: 10, scale: 2 }),
  priceFor7: decimal("price_for_7", { precision: 10, scale: 2 }),
  priceFor8: decimal("price_for_8", { precision: 10, scale: 2 }),
  duration: text("duration").notNull(),
  maxGuests: integer("max_guests").notNull().default(8),
  minAge: integer("min_age").notNull().default(12),
  difficulty: text("difficulty").notNull().default('Easy'),
  summary: text("summary").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url"),
  videoUrl: text("video_url"),
  mediaType: text("media_type").notNull().default('image'), // 'image' or 'video'
  eco: boolean("eco").notNull().default(false),
  luxury: boolean("luxury").notNull().default(false),
  wellness: boolean("wellness").notNull().default(false),
  isActive: boolean("is_active").notNull().default(true),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Schema definitions
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertAdminSchema = createInsertSchema(admins).pick({
  username: true,
  password: true,
  email: true,
});

export const insertImageSchema = createInsertSchema(uploadedImages).omit({
  id: true,
  uploadedAt: true,
});

export const insertExperienceSchema = createInsertSchema(experiences).omit({
  id: true,
  updatedAt: true,
});

export const updateExperienceSchema = createInsertSchema(experiences).omit({
  id: true,
}).partial();

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertAdmin = z.infer<typeof insertAdminSchema>;
export type Admin = typeof admins.$inferSelect;
export type InsertImage = z.infer<typeof insertImageSchema>;
export type UploadedImage = typeof uploadedImages.$inferSelect;
export type InsertExperience = z.infer<typeof insertExperienceSchema>;
export type UpdateExperience = z.infer<typeof updateExperienceSchema>;
export type Experience = typeof experiences.$inferSelect;
