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
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Settings as SettingsIcon, Monitor, Sun, Moon } from "lucide-react";

export default function Settings() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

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
        <div className="py-4">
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
      </DialogContent>
    </Dialog>
  );
}
