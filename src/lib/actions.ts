'use server';

import { generateContextualQuote, ContextualQuoteInput } from '@/ai/flows/contextual-quote-generation';
import { suggestTasks, SuggestTasksInput } from '@/ai/flows/smart-task-suggestions';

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

export async function getAITaskSuggestions(input: SuggestTasksInput) {
    try {
        const result = await suggestTasks(input);
        return result;
    } catch (error) {
        console.error('Error suggesting tasks:', error);
        // Provide a graceful fallback
        return { suggestedTasks: ["Plan your next move", "Review your goals", "Take a short break"] };
    }
}
