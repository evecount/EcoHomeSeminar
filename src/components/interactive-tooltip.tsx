
"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { type LucideIcon } from "lucide-react";

interface InteractiveTooltipProps {
  children: React.ReactNode;
  title: string;
  description: string;
  icon: LucideIcon;
  position?: "top" | "bottom" | "left" | "right"; // Position is no longer used but kept for API compatibility
}

export function InteractiveTooltip({
  children,
  title,
  description,
  icon: Icon,
}: InteractiveTooltipProps) {
  return (
    <div className="relative w-full group overflow-hidden rounded-xl">
      {/* The main content */}
      <div className="relative z-10">{children}</div>

      {/* Overlay container - hidden by default, visible on group hover */}
      <div
        className={cn(
          "absolute inset-0 z-20 transition-opacity duration-300 ease-in-out opacity-0 group-hover:opacity-100",
          "flex items-center justify-center p-6",
          "bg-background/80 backdrop-blur-sm"
        )}
      >
        <div className="text-center max-w-md">
           <div className="flex justify-center mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-accent">
              <Icon className="h-6 w-6" />
            </div>
          </div>
          <h4 className="font-headline text-xl font-bold text-foreground mb-2">
            {title}
          </h4>
          <p className="text-sm text-muted-foreground">
            {description}
          </p>
        </div>
      </div>
      
      {/* Pulsing glow effect */}
      <div
        className={cn(
          "absolute inset-0 z-0 rounded-xl border-2 border-dashed border-accent/80 transition-opacity duration-500",
          "animate-[pulse_4s_cubic-bezier(0.4,0,0.6,1)_infinite]",
          "opacity-0 group-hover:opacity-100"
        )}
      />
    </div>
  );
}
