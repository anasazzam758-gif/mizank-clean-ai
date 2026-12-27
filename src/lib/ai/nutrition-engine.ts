import { sql } from "@/db";

export interface FoodItem {
  nameEn: string;
  nameAr: string;
  caloriesPer100g: number;
  proteinPer100g: number;
  carbsPer100g: number;
  fatPer100g: number;
}

export interface CalculatedMeal {
  name: string;
  grams: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

/**
 * Deterministic nutrition math (never guessed by the LLM).
 */
export function calculateForGrams(food: FoodItem, grams: number, isAr: boolean): CalculatedMeal {
  const factor = Math.max(1, grams) / 100;
  return {
    name: isAr && food.nameAr ? food.nameAr : food.nameEn,
    grams: Math.round(grams),
    calories: Math.round(food.caloriesPer100g * factor),
    protein: Math.round(food.proteinPer100g * factor * 10) / 10,
    carbs: Math.round(food.carbsPer100g * factor * 10) / 10,
    fat: Math.round(food.fatPer100g * factor * 10) / 10,
  };
}

/**
 * Searches your existing 572-food `foods` table in Neon safely.
 * If the table doesn't exist yet in a fresh DB, returns an empty array gracefully.
 */
export async function searchExistingFoods(query: string): Promise<FoodItem[]> {
  try {
    const clean = query.trim();
    if (!clean) return [];
    const pattern = `%${clean}%`;
    const rows = await sql`
      SELECT
        COALESCE(name_en, name, '') AS name_en,
        COALESCE(name_ar, name_en, name, '') AS name_ar,
        COALESCE(calories_per_100g, calories, 0) AS calories,
        COALESCE(protein_per_100g, protein, 0) AS protein,
        COALESCE(carbs_per_100g, carbs, 0) AS carbs,
        COALESCE(fat_per_100g, fat, 0) AS fat
      FROM foods
      WHERE name_en ILIKE ${pattern} OR name_ar ILIKE ${pattern}
      LIMIT 5
    `;

    return (rows as Record<string, unknown>[]).map((r) => ({
      nameEn: String(r.name_en || ""),
      nameAr: String(r.name_ar || ""),
      caloriesPer100g: Number(r.calories || 0),
      proteinPer100g: Number(r.protein || 0),
      carbsPer100g: Number(r.carbs || 0),
      fatPer100g: Number(r.fat || 0),
    }));
  } catch {
    // Gracefully fallback if `foods` table schema differs or is not seeded yet
    return [];
  }
}
