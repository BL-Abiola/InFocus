
"use client";

import { useState, useEffect } from "react";
import type { Task, TaskCategory } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/app/Header";
import QuoteDisplay from "@/components/app/QuoteDisplay";
import AddTaskForm from "@/components/app/AddTaskForm";
import TaskList from "@/components/app/TaskList";
import DailySummary from "@/components/app/DailySummary";
import Onboarding from "@/components/app/Onboarding";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { playCompletionSound } from "@/lib/sounds";

const MAX_TASKS = 5;

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [userName, setUserName] = useState<string | null>(null);
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true);
    try {
      const storedTasks = localStorage.getItem("zenith-focus-tasks");
      if (storedTasks) {
        setTasks(JSON.parse(storedTasks));
      }
      const storedName = localStorage.getItem("zenith-focus-user");
      if (storedName) {
        setUserName(storedName);
        setIsOnboarded(true);
      }
    } catch (error) {
      console.error("Failed to parse data from localStorage", error);
    }
  }, []);

  useEffect(() => {
    if (isClient) {
      try {
        localStorage.setItem("zenith-focus-tasks", JSON.stringify(tasks));
        if (userName) {
          localStorage.setItem("zenith-focus-user", userName);
        }
      } catch (error) {
        console.error("Failed to save data to localStorage", error);
      }
    }
  }, [tasks, userName, isClient]);

  const completedTasks = tasks.filter((task) => task.completed);
  const totalTasks = tasks.length;
  const taskHistory = completedTasks.map(t => t.text);

  const handleOnboardingComplete = (name: string) => {
    setUserName(name);
    setIsOnboarded(true);
  };

  const handleAddTask = (text: string, category: TaskCategory) => {
    if (totalTasks >= MAX_TASKS) {
      toast({
        title: "Focus is key!",
        description: `Maximum ${MAX_TASKS} tasks allowed for better focus.`,
        variant: "destructive",
      });
      return;
    }
    const newTask: Task = {
      id: crypto.randomUUID(),
      text,
      category,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prevTasks) => [newTask, ...prevTasks]);
    toast({
      title: "Success",
      description: "Task added successfully.",
    });
  };

  const handleToggleComplete = (id: string) => {
    let taskToComplete: Task | undefined;
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id === id) {
          const updatedTask = { ...task, completed: !task.completed };
          if (updatedTask.completed) {
            taskToComplete = updatedTask;
          }
          return updatedTask;
        }
        return task;
      })
    );

    if (taskToComplete) {
      playCompletionSound(taskToComplete.category);
      toast({
        title: "Great job!",
        description: "Task marked as complete.",
      });
    } else {
       toast({
        title: "Back to it!",
        description: "Task re-opened.",
      });
    }
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    toast({
      title: "Task removed.",
      variant: "default",
    });
  };

  const handleReorderTask = (id: string, direction: "up" | "down") => {
    const index = tasks.findIndex((task) => task.id === id);
    if (index === -1) return;

    const newTasks = [...tasks];
    const newIndex = direction === "up" ? index - 1 : index + 1;

    if (newIndex < 0 || newIndex >= newTasks.length) return;

    const [removed] = newTasks.splice(index, 1);
    newTasks.splice(newIndex, 0, removed);
    setTasks(newTasks);
  };
  
  if (!isClient) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
        <div className="w-full h-screen" />
      </div>
    );
  }

  if (!isOnboarded) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <main className="flex h-screen w-full flex-col bg-background font-body">
      <div className="w-full h-full">
        <Card className="shadow-2xl rounded-none h-full flex flex-col transform transition-all duration-300 border-0">
          <Header userName={userName} />
          <CardContent className="p-6 flex-grow overflow-hidden flex flex-col">
            <QuoteDisplay taskHistory={taskHistory} currentTaskText={tasks.find(t => !t.completed)?.text} />
            <AddTaskForm onAddTask={handleAddTask} pastTasks={tasks.map(t => t.text).join(', ')} />
            <TaskList
              tasks={tasks}
              onToggleComplete={handleToggleComplete}
              onDelete={handleDeleteTask}
              onReorder={handleReorderTask}
            />
          </CardContent>
          <CardFooter className="flex-col gap-4 text-center text-xs text-muted-foreground p-6 border-t">
            <p>
              <span className="font-bold">{completedTasks.length}</span> of{" "}
              <span className="font-bold">{totalTasks}</span> tasks completed (max {MAX_TASKS})
            </p>
            {completedTasks.length > 0 && <DailySummary completedTasks={completedTasks} />}
          </CardFooter>
        </Card>
      </div>
    </main>
  );
}
