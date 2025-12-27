"use client";

import { useState, useEffect, useCallback } from "react";
import { getAIQuote } from "@/lib/actions";
import { Skeleton } from "@/components/ui/skeleton";

type Mood = "motivated" | "tired" | "neutral" | "stressed";

type Quote = {
  quote: string;
  author?: string;
};

type QuoteDisplayProps = {
  taskHistory: string[];
  currentTaskText?: string;
};

export default function QuoteDisplay({ taskHistory, currentTaskText }: QuoteDisplayProps) {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [mood, setMood] = useState<Mood>("neutral");
  const [isLoading, setIsLoading] = useState(true);

  const fetchQuote = useCallback(async () => {
    setIsLoading(true);
    try {
      const result = await getAIQuote({
        task: currentTaskText || "planning the day",
        mood,
        taskHistory,
      });
      setQuote(result);
    } catch (error) {
      console.error(error);
      setQuote({
        quote: "The secret of getting ahead is getting started.",
        author: "Mark Twain",
      });
    } finally {
      setIsLoading(false);
    }
  }, [mood, taskHistory, currentTaskText]);

  useEffect(() => {
    fetchQuote();
  }, [fetchQuote]);

  return (
    <div className="bg-muted p-5 rounded-xl text-center mb-6">
      {isLoading ? (
        <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4 mx-auto" />
            <Skeleton className="h-3 w-1/4 mx-auto mt-2" />
        </div>
      ) : (
        <>
          <p className="italic text-foreground/80 text-sm">
            "{quote?.quote}"
          </p>
          {quote?.author && (
            <p className="mt-2 font-semibold text-muted-foreground text-xs">
              - {quote.author}
            </p>
          )}
        </>
      )}
    </div>
  );
}
