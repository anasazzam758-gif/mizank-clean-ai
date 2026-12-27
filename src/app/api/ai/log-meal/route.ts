import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { meals } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth/session";

const mealSchema = z
  .object({
    name: z.string().min(1).max(200),
    grams: z.number().min(1).max(5000),
    calories: z.number().min(0).max(10000),
    protein: z.number().min(0).max(1000),
    carbs: z.number().min(0).max(1000),
    fat: z.number().min(0).max(1000),
  })
  .strict();

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = mealSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid meal data" }, { status: 400 });
  }

  const [saved] = await db
    .insert(meals)
    .values({
      userId: user.id,
      name: parsed.data.name,
      grams: Math.round(parsed.data.grams),
      calories: Math.round(parsed.data.calories),
      protein: parsed.data.protein,
      carbs: parsed.data.carbs,
      fat: parsed.data.fat,
    })
    .returning();

  return NextResponse.json({ meal: saved }, { status: 201 });
}
