// src/ai/flows/multilingual-support-suggestions.ts
'use server';

/**
 * @fileOverview A multilingual support AI agent that suggests translations for text in selected languages.
 *
 * - suggestTranslations - A function that suggests translations for a given text into user-selected languages.
 * - SuggestTranslationsInput - The input type for the suggestTranslations function.
 * - SuggestTranslationsOutput - The return type for the suggestTranslations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTranslationsInputSchema = z.object({
  text: z.string().describe('The text to translate.'),
  targetLanguages: z.array(z.string()).describe('A list of languages to translate the text into.'),
});
export type SuggestTranslationsInput = z.infer<
  typeof SuggestTranslationsInputSchema
>;

const SuggestTranslationsOutputSchema = z.object({
  english: z.string().optional().describe('The translated text in English.'),
  urdu: z.string().optional().describe('The translated text in Urdu.'),
  pashto: z.string().optional().describe('The translated text in Pashto.'),
  other: z.string().optional().describe('A JSON string containing translations for other requested languages. The keys are language names and values are the translations.'),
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
  prompt: `You are a translation expert. Translate the given text into the following languages: {{targetLanguages}}.

Text: {{{text}}}

Provide translations ONLY for the languages specified in the 'targetLanguages' list.
For the languages 'english', 'urdu', 'pashto', populate their respective fields in the output.
For any other languages, populate the 'other' field with a JSON string where keys are the language names and values are their translations. If no other languages are requested, 'other' should be null.
`,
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
