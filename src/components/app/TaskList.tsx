"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import TaskItem from "./TaskItem";
import type { Task } from "@/lib/types";

type TaskListProps = {
  tasks: Task[];
  onToggleComplete: (id: string) => void;
  onDelete: (id:string) => void;
  onReorder: (id: string, direction: "up" | "down") => void;
};

export default function TaskList({ tasks, onToggleComplete, onDelete, onReorder }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-10 flex-grow flex items-center justify-center">
        <p>No tasks yet. Add one to get started!</p>
      </div>
    );
  }
  return (
    <ScrollArea className="w-full pr-3 flex-grow">
      <div className="space-y-2">
        {tasks.map((task, index) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggleComplete={onToggleComplete}
            onDelete={onDelete}
            onReorder={onReorder}
            isFirst={index === 0}
            isLast={index === tasks.length - 1}
          />
        ))}
      </div>
    </ScrollArea>
  );
}
