import { NextResponse } from "next/server";
import { sql } from "@/db";

export async function GET() {
  let foodsCount = 0;
  let categoriesCount = 0;
  let mealsLoggedCount = 0;

  try {
    const foodRows = await sql`SELECT COUNT(*)::int AS count FROM foods`;
    foodsCount = Number((foodRows as { count: number }[])[0]?.count || 0);
  } catch {
    foodsCount = 0;
  }

  try {
    const catRows = await sql`SELECT COUNT(DISTINCT category_id)::int AS count FROM foods`;
    categoriesCount = Number((catRows as { count: number }[])[0]?.count || 0);
  } catch {
    try {
      const catRows2 = await sql`SELECT COUNT(*)::int AS count FROM categories`;
      categoriesCount = Number((catRows2 as { count: number }[])[0]?.count || 0);
    } catch {
      categoriesCount = 0;
    }
  }

  try {
    const mealRows = await sql`SELECT COUNT(*)::int AS count FROM mizan_meals`;
    mealsLoggedCount = Number((mealRows as { count: number }[])[0]?.count || 0);
  } catch {
    mealsLoggedCount = 0;
  }

  return NextResponse.json(
    {
      foodsCount,
      categoriesCount,
      mealsLoggedCount,
      nutrientsTracked: 4, // السعرات، البروتين، الكربوهيدرات، الدهون
    },
    { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } }
  );
}