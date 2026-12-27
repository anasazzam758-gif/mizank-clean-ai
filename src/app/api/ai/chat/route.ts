import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { aiMessages, meals } from "@/db/schema";
import { eq, and, gte, asc } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth/session";
import { searchExistingFoods } from "@/lib/ai/nutrition-engine";
import { askMizanAI } from "@/lib/ai/gemini";

const chatSchema = z.object({ message: z.string().min(1).max(1500) }).strict();

async function getTodayTotals(userId: string) {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const todayMeals = await db
    .select()
    .from(meals)
    .where(and(eq(meals.userId, userId), gte(meals.loggedAt, startOfDay)));

  return todayMeals.reduce(
    (acc, m) => ({
      calories: acc.calories + m.calories,
      protein: Math.round((acc.protein + m.protein) * 10) / 10,
      carbs: Math.round((acc.carbs + m.carbs) * 10) / 10,
      fat: Math.round((acc.fat + m.fat) * 10) / 10,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const history = await db
    .select()
    .from(aiMessages)
    .where(eq(aiMessages.userId, user.id))
    .orderBy(asc(aiMessages.createdAt))
    .limit(30);

  const todayTotals = await getTodayTotals(user.id);

  return NextResponse.json({
    messages: history.map((m) => ({
      id: m.id,
      role: m.role,
      content: m.content,
      mealSuggestion: m.mealCardJson ? JSON.parse(m.mealCardJson) : null,
    })),
    todayTotals,
    dailyTarget: user.dailyCalorieTarget,
  });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const parsed = chatSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid message" }, { status: 400 });
    }

    const userMessage = parsed.data.message;

    // 1. Save user message
    await db.insert(aiMessages).values({
      userId: user.id,
      role: "user",
      content: userMessage,
    });

    // 2. Load recent history + today's totals + matching foods from Neon
    const history = await db
      .select({ role: aiMessages.role, content: aiMessages.content })
      .from(aiMessages)
      .where(eq(aiMessages.userId, user.id))
      .orderBy(asc(aiMessages.createdAt))
      .limit(10);

    const todayTotals = await getTodayTotals(user.id);
    const matchedFoods = await searchExistingFoods(userMessage);

    // 3. Call Mizan AI (Gemini)
    const aiRes = await askMizanAI({
      userMessage,
      history,
      matchedFoods,
      todayTotals,
      dailyTarget: user.dailyCalorieTarget,
    });

    // 4. Save assistant reply
    await db.insert(aiMessages).values({
      userId: user.id,
      role: "assistant",
      content: aiRes.reply,
      mealCardJson: aiRes.mealSuggestion ? JSON.stringify(aiRes.mealSuggestion) : null,
    });

    return NextResponse.json(aiRes);
  } catch (err) {
    console.error("AI Chat error:", err);
    return NextResponse.json({ error: "AI service error" }, { status: 500 });
  }
}
