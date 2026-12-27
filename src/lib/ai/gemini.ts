import { CalculatedMeal, FoodItem } from "./nutrition-engine";

export interface AiChatReply {
  reply: string;
  mealSuggestion: CalculatedMeal | null;
}

export async function askMizanAI(params: {
  userMessage: string;
  history: { role: string; content: string }[];
  matchedFoods: FoodItem[];
  todayTotals: { calories: number; protein: number; carbs: number; fat: number };
  dailyTarget: number;
}): Promise<AiChatReply> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing in .env.local");
  }

  const dbContext =
    params.matchedFoods.length > 0
      ? `Verified Foods from Mizan DB (per 100g):\n${params.matchedFoods
          .map(
            (f) =>
              `- ${f.nameEn} (${f.nameAr}): ${f.caloriesPer100g} kcal | P: ${f.proteinPer100g}g | C: ${f.carbsPer100g}g | F: ${f.fatPer100g}g`
          )
          .join("\n")}`
      : "No exact DB food match found; use standard USDA / Levantine nutrition references accurately.";

  const systemInstruction = `You are Mizan AI, a friendly, concise bilingual (Arabic & English) nutrition & calorie tracking assistant.
Reply in the SAME language the user writes in (Arabic if Arabic, English if English).

User's Daily Target: ${params.dailyTarget} kcal
Consumed Today: ${params.todayTotals.calories} kcal (Protein: ${params.todayTotals.protein}g, Carbs: ${params.todayTotals.carbs}g, Fat: ${params.todayTotals.fat}g)

${dbContext}

RULES:
1. Always respond with valid JSON matching this exact schema:
{
  "reply": "Your helpful, concise response to the user",
  "mealSuggestion": null OR {
    "name": "Meal name in user's language",
    "grams": 150,
    "calories": 320,
    "protein": 28,
    "carbs": 20,
    "fat": 12
  }
}
2. Include "mealSuggestion" ONLY when the user mentions eating a meal/food or asks to calculate/log a specific food item. Otherwise set "mealSuggestion": null.
3. Keep numbers realistic and grounded in the verified DB values when provided.`;

  const contents = [
    ...params.history.slice(-6).map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    })),
    { role: "user", parts: [{ text: params.userMessage }] },
  ];

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemInstruction }] },
        contents,
        generationConfig: {
          temperature: 0.3,
          responseMimeType: "application/json",
        },
      }),
    }
  );

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini API error (${response.status}): ${errText}`);
  }

  const data = await response.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

  try {
    const parsed = JSON.parse(rawText);
    return {
      reply: String(parsed.reply || "تم استلام رسالتك."),
      mealSuggestion: parsed.mealSuggestion
        ? {
            name: String(parsed.mealSuggestion.name),
            grams: Math.round(Number(parsed.mealSuggestion.grams) || 100),
            calories: Math.round(Number(parsed.mealSuggestion.calories) || 0),
            protein: Math.round((Number(parsed.mealSuggestion.protein) || 0) * 10) / 10,
            carbs: Math.round((Number(parsed.mealSuggestion.carbs) || 0) * 10) / 10,
            fat: Math.round((Number(parsed.mealSuggestion.fat) || 0) * 10) / 10,
          }
        : null,
    };
  } catch {
    return { reply: rawText || "عذراً، حدث خطأ في قراءة الرد.", mealSuggestion: null };
  }
}