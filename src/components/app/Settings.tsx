
"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Settings as SettingsIcon, Monitor, Sun, Moon, RotateCw } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function Settings() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleReset = () => {
    try {
      localStorage.removeItem("infocus-tasks");
      localStorage.removeItem("infocus-user");
      window.location.reload();
    } catch (error) {
      console.error("Failed to reset app state:", error);
    }
  };

  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" disabled>
        <SettingsIcon className="h-5 w-5" />
      </Button>
    );
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon">
          <SettingsIcon className="h-5 w-5" />
          <span className="sr-only">Settings</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
        </DialogHeader>
        <div className="py-4 space-y-6">
            <div>
                <h3 className="mb-4 text-lg font-medium">Appearance</h3>
                <RadioGroup value={theme} onValueChange={setTheme} className="space-y-1">
                    <Label className="flex items-center gap-2 rounded-lg p-2 hover:bg-accent cursor-pointer">
                        <RadioGroupItem value="light" id="light" />
                        <Sun className="h-5 w-5" />
                        <span>Light</span>
                    </Label>
                    <Label className="flex items-center gap-2 rounded-lg p-2 hover:bg-accent cursor-pointer">
                        <RadioGroupItem value="dark" id="dark" />
                        <Moon className="h-5 w-5" />
                        <span>Dark</span>
                    </Label>
                    <Label className="flex items-center gap-2 rounded-lg p-2 hover:bg-accent cursor-pointer">
                        <RadioGroupItem value="system" id="system" />
                        <Monitor className="h-5 w-5" />
                        <span>System</span>
                    </Label>
                </RadioGroup>
            </div>
            <Separator />
            <div>
                <h3 className="mb-4 text-lg font-medium">Reset Application</h3>
                <p className="text-sm text-muted-foreground mb-4">
                    This will delete all your tasks and reset your name. This action cannot be undone.
                </p>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" className="w-full sm:w-auto">
                        <RotateCw className="mr-2 h-4 w-4" />
                        Reset and Start Over
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This will permanently delete all your data from this browser.
                        You cannot undo this action.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={handleReset}>Continue</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
