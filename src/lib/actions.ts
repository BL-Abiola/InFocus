'use server';

import { generateContextualQuote, ContextualQuoteInput } from '@/ai/flows/contextual-quote-generation';
import { suggestTask, SuggestTaskInput } from '@/ai/flows/smart-task-suggestions';

export async function getAIQuote(input: ContextualQuoteInput) {
    try {
        const result = await generateContextualQuote(input);
        return result;
    } catch (error) {
        console.error('Error generating contextual quote:', error);
        // Provide a graceful fallback
        return { quote: "The secret of getting ahead is getting started.", author: "Mark Twain" };
    }
}

export async function getAITaskSuggestion(input: SuggestTaskInput) {
    try {
        const result = await suggestTask(input);
        return result;
    } catch (error) {
        console.error('Error suggesting task:', error);
        // Provide a graceful fallback
        return { suggestedTask: "Plan your next move" };
    }
}
