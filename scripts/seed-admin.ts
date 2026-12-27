import { db, sql } from "../src/db";
import { users } from "../src/db/schema";
import { eq } from "drizzle-orm";
import { hashPassword } from "../src/lib/auth/password";

async function main() {
  // 1. إنشاء الجداول الجديدة فقط بدون لمس الجداول القديمة (مثل foods)
  await sql`
    CREATE TABLE IF NOT EXISTS mizan_users (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      name text NOT NULL,
      email text NOT NULL UNIQUE,
      password_hash text,
      google_id text UNIQUE,
      role text NOT NULL DEFAULT 'USER',
      daily_calorie_target integer NOT NULL DEFAULT 2000,
      created_at timestamp NOT NULL DEFAULT now()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS mizan_sessions (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id uuid NOT NULL REFERENCES mizan_users(id) ON DELETE CASCADE,
      token_hash text NOT NULL UNIQUE,
      expires_at timestamp NOT NULL,
      created_at timestamp NOT NULL DEFAULT now()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS mizan_meals (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id uuid NOT NULL REFERENCES mizan_users(id) ON DELETE CASCADE,
      name text NOT NULL,
      grams integer NOT NULL DEFAULT 100,
      calories integer NOT NULL,
      protein real NOT NULL,
      carbs real NOT NULL,
      fat real NOT NULL,
      logged_at timestamp NOT NULL DEFAULT now()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS mizan_ai_messages (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id uuid NOT NULL REFERENCES mizan_users(id) ON DELETE CASCADE,
      role text NOT NULL,
      content text NOT NULL,
      meal_card_json text,
      created_at timestamp NOT NULL DEFAULT now()
    );
  `;

  console.log("✓ Tables ready (existing foods table untouched)");

  // 2. إنشاء أو تحديث حساب الأدمن
  const email = (process.env.ADMIN_EMAIL || "admin@mizan.app").toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME || "Admin";

  if (!password || password.length < 8) {
    console.error("Please set ADMIN_PASSWORD (min 8 chars) in .env.local");
    process.exit(1);
  }

  const passwordHash = await hashPassword(password);
  const existing = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (existing.length > 0) {
    await db
      .update(users)
      .set({ passwordHash, role: "SUPER_ADMIN", name })
      .where(eq(users.email, email));
    console.log(`✓ Updated SUPER_ADMIN account: ${email}`);
  } else {
    await db.insert(users).values({
      name,
      email,
      passwordHash,
      role: "SUPER_ADMIN",
    });
    console.log(`✓ Created SUPER_ADMIN account: ${email}`);
  }
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });