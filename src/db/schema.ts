import {
  pgTable,
  text,
  integer,
  real,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

// 1. Users table (supports both Email/Password and Google OAuth)
export const users = pgTable("mizan_users", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash"), // null if signed up with Google only
  googleId: text("google_id").unique(),
  role: text("role").notNull().default("USER"), // "USER" | "SUPER_ADMIN"
  dailyCalorieTarget: integer("daily_calorie_target").notNull().default(2000),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// 2. Sessions table (tracks who is currently logged in)
export const sessions = pgTable("mizan_sessions", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  tokenHash: text("token_hash").notNull().unique(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// 3. Logged Meals table (saved only when user clicks "Confirm & Log" in AI chat)
export const meals = pgTable("mizan_meals", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  grams: integer("grams").notNull().default(100),
  calories: integer("calories").notNull(),
  protein: real("protein").notNull(),
  carbs: real("carbs").notNull(),
  fat: real("fat").notNull(),
  loggedAt: timestamp("logged_at").defaultNow().notNull(),
});

// 4. AI Chat Messages table
export const aiMessages = pgTable("mizan_ai_messages", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  role: text("role").notNull(), // "user" | "assistant"
  content: text("content").notNull(),
  mealCardJson: text("meal_card_json"), // optional JSON string for structured meal card
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
