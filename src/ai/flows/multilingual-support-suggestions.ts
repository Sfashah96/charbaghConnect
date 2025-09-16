// src/ai/flows/multilingual-support-suggestions.ts
'use server';

/**
 * @fileOverview A multilingual support AI agent that suggests translations for text in English, Urdu, Pashto, and Dari.
 *
 * - suggestTranslations - A function that suggests translations for a given text.
 * - SuggestTranslationsInput - The input type for the suggestTranslations function.
 * - SuggestTranslationsOutput - The return type for the suggestTranslations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTranslationsInputSchema = z.object({
  text: z.string().describe('The text to translate.'),
});
export type SuggestTranslationsInput = z.infer<
  typeof SuggestTranslationsInputSchema
>;

const SuggestTranslationsOutputSchema = z.object({
  english: z.string().describe('The translated text in English.'),
  urdu: z.string().describe('The translated text in Urdu.'),
  pashto: z.string().describe('The translated text in Pashto.'),
  dari: z.string().describe('The translated text in Dari.'),
});
export type SuggestTranslationsOutput = z.infer<
  typeof SuggestTranslationsOutputSchema
>;

export async function suggestTranslations(
  input: SuggestTranslationsInput
): Promise<SuggestTranslationsOutput> {
  return suggestTranslationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTranslationsPrompt',
  input: {schema: SuggestTranslationsInputSchema},
  output: {schema: SuggestTranslationsOutputSchema},
  prompt: `You are a translation expert. Translate the given text into English, Urdu, Pashto, and Dari.

Text: {{{text}}}

Ensure that the translations are accurate and natural-sounding.

English:

Urdu:

Pashto: 

Dari: `,
});

const suggestTranslationsFlow = ai.defineFlow(
  {
    name: 'suggestTranslationsFlow',
    inputSchema: SuggestTranslationsInputSchema,
    outputSchema: SuggestTranslationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
