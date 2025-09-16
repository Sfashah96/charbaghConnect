"use server";

import { suggestTranslations, SuggestTranslationsInput } from "@/ai/flows/multilingual-support-suggestions";

export async function getTranslationSuggestions(input: SuggestTranslationsInput) {
  try {
    const suggestions = await suggestTranslations(input);
    return { success: true, data: suggestions };
  } catch (error) {
    console.error("Translation error:", error);
    return { success: false, error: "Failed to get translation suggestions." };
  }
}
