"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Task } from "@/lib/types";
import { CheckCircle2 } from "lucide-react";

type DailySummaryProps = {
  completedTasks: Task[];
};

export default function DailySummary({ completedTasks }: DailySummaryProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm">
          View Daily Summary
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">
            Today's Accomplishments
          </DialogTitle>
          <DialogDescription>
            You did a great job today! Here's what you completed.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-60 w-full pr-4">
          <div className="space-y-3 py-4">
            {completedTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center gap-3 p-3 bg-secondary rounded-lg"
              >
                <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                <p className="text-sm text-secondary-foreground">{task.text}</p>
              </div>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
