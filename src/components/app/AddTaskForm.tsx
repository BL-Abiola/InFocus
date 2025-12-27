"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Plus, Sparkles } from "lucide-react";
import type { TaskCategory } from "@/lib/types";
import { getAITaskSuggestion } from "@/lib/actions";

const categories: { value: TaskCategory; label: string }[] = [
  { value: "work", label: "Work" },
  { value: "personal", label: "Personal" },
  { value: "health", label: "Health" },
];

const formSchema = z.object({
  text: z.string().min(1, "Task cannot be empty.").max(100, "Task is too long."),
  category: z.enum(["work", "personal", "health"]),
});

type AddTaskFormProps = {
  onAddTask: (text: string, category: TaskCategory) => void;
  pastTasks: string;
};

export default function AddTaskForm({ onAddTask, pastTasks }: AddTaskFormProps) {
  const [isSuggesting, setIsSuggesting] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      text: "",
      category: "personal",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    onAddTask(values.text, values.category);
    form.reset();
  }

  const handleSuggestTask = async () => {
    setIsSuggesting(true);
    const timeOfDay = new Date().getHours() < 12 ? "morning" : new Date().getHours() < 18 ? "afternoon" : "evening";
    try {
        const suggestion = await getAITaskSuggestion({ timeOfDay, pastTasks });
        if (suggestion.suggestedTask) {
            form.setValue("text", suggestion.suggestedTask);
        }
    } finally {
        setIsSuggesting(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mb-6">
        <FormField
          control={form.control}
          name="text"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="sr-only">New Task</FormLabel>
              <FormControl>
                <Input placeholder="What's your main focus today?" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 sm:gap-2 space-y-2 sm:space-y-0">
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem className="sm:col-span-2">
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />
          <Button type="button" variant="secondary" onClick={handleSuggestTask} disabled={isSuggesting} className="w-full">
            <Sparkles className={`mr-2 h-4 w-4 text-accent-foreground/80 ${isSuggesting ? 'animate-spin' : ''}`} />
            Suggest
          </Button>
        </div>

        <Button type="submit" className="w-full font-headline font-bold">
          <Plus className="mr-2 h-4 w-4" />
          Add Task
        </Button>
      </form>
    </Form>
  );
}
