
"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { type LucideIcon } from "lucide-react";

interface InteractiveTooltipProps {
  children: React.ReactNode;
  title: string;
  description: string;
  icon: LucideIcon;
  position?: "top" | "bottom" | "left" | "right";
}

export function InteractiveTooltip({
  children,
  title,
  description,
  icon: Icon,
  position = "top",
}: InteractiveTooltipProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  React.useEffect(() => {
    // Automatically open the tooltip after a short delay to allow for animation
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const positionClasses = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-3",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-3",
    left: "right-full top-1/2 -translate-y-1/2 mr-3",
    right: "left-full top-1/2 -translate-y-1/2 ml-3",
  };

  return (
    <div className="relative w-full group">
      {/* The main content that triggers the tooltip */}
      <div className="relative z-40">{children}</div>

      {/* Pulsing glow effect */}
      <div
        className={cn(
          "absolute inset-0 z-30 rounded-xl border-2 border-dashed border-accent/80 transition-opacity duration-500",
          "animate-[pulse_4s_cubic-bezier(0.4,0,0.6,1)_infinite]",
          isOpen ? "opacity-100" : "opacity-0"
        )}
      />
      
      {/* Hover overlay */}
      <div className="absolute inset-0 z-30 rounded-xl bg-accent/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />


      {/* Tooltip content */}
      <div
        className={cn(
          "absolute z-[60] w-72 rounded-lg bg-background p-4 shadow-2xl transition-all duration-300 ease-in-out",
          "transform-gpu",
          positionClasses[position],
          isOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-2 pointer-events-none"
        )}
      >
        <div className="flex items-start gap-4">
          <div className="mt-1 flex-shrink-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/20 text-accent">
              <Icon className="h-5 w-5" />
            </div>
          </div>
          <div>
            <h4 className="font-headline text-lg font-bold text-foreground">
              {title}
            </h4>
            <p className="mt-1 text-sm text-muted-foreground">
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

    