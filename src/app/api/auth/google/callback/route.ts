import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { createSession } from "@/lib/auth/session";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const cookieStore = await cookies();
  const savedState = cookieStore.get("google_oauth_state")?.value;
  cookieStore.delete("google_oauth_state");

  if (!code || !state || state !== savedState) {
    return NextResponse.redirect(`${appUrl}/sign-in?error=oauth_state`);
  }

  try {
    // 1. Exchange authorization code for access token
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID!,
        client_secret: process.env.GOOGLE_CLIENT_SECRET!,
        redirect_uri: `${appUrl}/api/auth/google/callback`,
        grant_type: "authorization_code",
      }),
    });

    if (!tokenRes.ok) {
      return NextResponse.redirect(`${appUrl}/sign-in?error=oauth_token`);
    }
    const tokenData = await tokenRes.json();

    // 2. Fetch Google user profile
    const profileRes = await fetch(
      "https://www.googleapis.com/oauth2/v2/userinfo",
      {
        headers: { Authorization: `Bearer ${tokenData.access_token}` },
      }
    );
    const profile = await profileRes.json();
    const email = String(profile.email || "").toLowerCase().trim();
    const googleId = String(profile.id || "");
    const name = String(profile.name || email.split("@")[0]);

    if (!email) {
      return NextResponse.redirect(`${appUrl}/sign-in?error=no_email`);
    }

    // 3. Find existing user or create a new one
    let [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (!user) {
      const [created] = await db
        .insert(users)
        .values({
          name,
          email,
          googleId,
          role: "USER",
        })
        .returning();
      user = created;
    } else if (!user.googleId) {
      await db.update(users).set({ googleId }).where(eq(users.id, user.id));
    }

    // 4. Create session cookie & redirect
    await createSession(user.id);
    return NextResponse.redirect(
      user.role === "SUPER_ADMIN" ? `${appUrl}/admin` : `${appUrl}/ai-assistant`
    );
  } catch (err) {
    console.error("Google OAuth error:", err);
    return NextResponse.redirect(`${appUrl}/sign-in?error=oauth_failed`);
  }
}
