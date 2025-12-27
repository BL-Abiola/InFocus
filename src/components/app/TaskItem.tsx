"use client";

import {
  Briefcase,
  User,
  HeartPulse,
  Trash2,
  Check,
  Undo,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import type { Task, TaskCategory } from "@/lib/types";

type TaskItemProps = {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onReorder: (id: string, direction: "up" | "down") => void;
  isFirst: boolean;
  isLast: boolean;
};

const categoryIcons: Record<TaskCategory, React.ReactNode> = {
  work: <Briefcase className="h-4 w-4" />,
  personal: <User className="h-4 w-4" />,
  health: <HeartPulse className="h-4 w-4" />,
};

export default function TaskItem({
  task,
  onToggleComplete,
  onDelete,
  onReorder,
  isFirst,
  isLast,
}: TaskItemProps) {
  return (
    <TooltipProvider>
      <div
        className={cn(
          "flex items-center p-3 rounded-lg border transition-all duration-300 group",
          task.completed
            ? "bg-card/50 opacity-60"
            : "bg-card hover:bg-secondary/60 shadow-sm hover:shadow-md"
        )}
      >
        <Tooltip>
          <TooltipTrigger asChild>
            <div className={cn("mr-3 p-1.5 rounded-full flex-shrink-0", 
                task.category === 'work' && 'bg-blue-500/10 text-blue-500',
                task.category === 'personal' && 'bg-purple-500/10 text-purple-500',
                task.category === 'health' && 'bg-green-500/10 text-green-500',
            )}>
                {categoryIcons[task.category]}
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p className="capitalize">{task.category}</p>
          </TooltipContent>
        </Tooltip>
        
        <span
          className={cn(
            "flex-grow text-sm transition-colors",
            task.completed ? "line-through text-muted-foreground" : "text-card-foreground"
          )}
        >
          {task.text}
        </span>
        <div className="flex items-center space-x-0 ml-2 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onToggleComplete(task.id)}>
                {task.completed ? <Undo className="text-yellow-500" /> : <Check className="text-green-500"/>}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{task.completed ? "Mark as not done" : "Mark as complete"}</p>
            </TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onReorder(task.id, 'up')} disabled={isFirst}>
                <ArrowUp />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Move up</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onReorder(task.id, 'down')} disabled={isLast}>
                <ArrowDown />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Move down</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive/70 hover:text-destructive" onClick={() => onDelete(task.id)}>
                <Trash2 />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Delete task</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
    </TooltipProvider>
  );
}
