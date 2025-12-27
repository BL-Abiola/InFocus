'use server';
/**
 * @fileOverview Generates motivational quotes tailored to the user's current task or mood based on their task history.
 *
 * - generateContextualQuote - A function that generates a contextual quote.
 * - ContextualQuoteInput - The input type for the generateContextualQuote function.
 * - ContextualQuoteOutput - The return type for the generateContextualQuote function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContextualQuoteInputSchema = z.object({
  task: z.string().describe('The current task the user is working on.'),
  mood: z.string().describe('The current mood of the user.'),
  taskHistory: z.array(z.string()).describe('The history of tasks the user has completed.'),
});
export type ContextualQuoteInput = z.infer<typeof ContextualQuoteInputSchema>;

const ContextualQuoteOutputSchema = z.object({
  quote: z.string().describe('A motivational quote tailored to the user.'),
});
export type ContextualQuoteOutput = z.infer<typeof ContextualQuoteOutputSchema>;

export async function generateContextualQuote(input: ContextualQuoteInput): Promise<ContextualQuoteOutput> {
  return generateContextualQuoteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contextualQuotePrompt',
  input: {schema: ContextualQuoteInputSchema},
  output: {schema: ContextualQuoteOutputSchema},
  prompt: `You are a motivational quote generator. You will generate a quote tailored to the user's current task, mood, and task history.

Current Task: {{{task}}}
Current Mood: {{{mood}}}
Task History: {{#each taskHistory}}{{{this}}}, {{/each}}

Generate a motivational quote:
`,
});

const generateContextualQuoteFlow = ai.defineFlow(
  {
    name: 'generateContextualQuoteFlow',
    inputSchema: ContextualQuoteInputSchema,
    outputSchema: ContextualQuoteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
