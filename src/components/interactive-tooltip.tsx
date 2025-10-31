
"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { type LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

type TooltipCard = {
  title: string;
  description: string;
};

interface InteractiveTooltipProps {
  children: React.ReactNode;
  title: string;
  icon: LucideIcon;
  description: string | TooltipCard[];
}

export function InteractiveTooltip({
  children,
  title,
  description,
  icon: Icon,
}: InteractiveTooltipProps) {
  const isComplexDescription = Array.isArray(description);

  return (
    <div className="relative w-full group overflow-hidden rounded-xl">
      <div className="relative z-10">{children}</div>

      <div
        className={cn(
          "absolute inset-0 z-40 transition-opacity duration-300 ease-in-out opacity-0 group-hover:opacity-100",
          "flex items-center justify-center p-4 sm:p-6",
          "bg-accent/90 backdrop-blur-sm"
        )}
      >
        <div className="text-center w-full max-w-md">
           <div className="flex justify-center mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background/20 text-accent-foreground">
              <Icon className="h-6 w-6" />
            </div>
          </div>
          <h4 className="font-headline text-xl font-bold text-accent-foreground mb-2">
            {title}
          </h4>

          {isComplexDescription ? (
             <div className="grid sm:grid-cols-2 gap-2 sm:gap-4 text-left">
                {(description as TooltipCard[]).map((card, index) => (
                    <Card key={index} className="bg-card/80 border-border/60">
                        <CardHeader className="p-3 sm:p-4">
                            <CardTitle className="text-sm font-semibold tracking-normal text-accent-foreground">{card.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-3 sm:p-4 pt-0">
                            <p className="text-xs text-muted-foreground">{card.description}</p>
                        </CardContent>
                    </Card>
                ))}
             </div>
          ) : (
            <p className="text-sm text-accent-foreground/90">
              {description}
            </p>
          )}
        </div>
      </div>
      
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
