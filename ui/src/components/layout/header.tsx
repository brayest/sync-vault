"use client";

import { Bell, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  title: string;
  description?: string;
}

export function Header({ title, description }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
      <div className="flex h-16 items-center justify-between px-6">
        <div>
          <h1 className="text-xl font-semibold text-slate-100">{title}</h1>
          {description && (
            <p className="text-sm text-muted">{description}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" title="Refresh">
            <RefreshCw className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" title="Notifications">
            <Bell className="h-5 w-5" />
          </Button>
          <div className="ml-2 flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5">
            <div className="h-2 w-2 rounded-full bg-success" />
            <span className="text-sm text-slate-300">Connected</span>
          </div>
        </div>
      </div>
    </header>
  );
}
