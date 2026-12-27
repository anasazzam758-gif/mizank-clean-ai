import { NextResponse } from "next/server";
import { db } from "@/db";
import { users, sessions } from "@/db/schema";
import { desc, gt } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth/session";

export async function GET() {
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (currentUser.role !== "SUPER_ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const allUsers = await db
    .select()
    .from(users)
    .orderBy(desc(users.createdAt));

  const activeSessions = await db
    .select({ userId: sessions.userId })
    .from(sessions)
    .where(gt(sessions.expiresAt, new Date()));

  const activeUserIds = new Set(activeSessions.map((s) => s.userId));

  return NextResponse.json({
    users: allUsers.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      hasGoogle: Boolean(u.googleId),
      isActiveNow: activeUserIds.has(u.id),
      createdAt: u.createdAt,
    })),
  });
}
