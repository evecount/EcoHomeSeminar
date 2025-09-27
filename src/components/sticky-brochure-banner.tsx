
"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface StickyBrochureBannerProps {
  show: boolean;
  onOpenDialog: () => void;
}

export function StickyBrochureBanner({ show, onOpenDialog }: StickyBrochureBannerProps) {
  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 right-0 z-40 transform transition-transform duration-300 ease-in-out",
        show ? "translate-y-0" : "translate-y-full"
      )}
    >
      <div className="container mx-auto p-4">
        <div className="bg-primary/95 backdrop-blur-sm text-primary-foreground rounded-lg shadow-2xl p-4 flex items-center justify-between">
          <div>
            <h4 className="font-headline font-bold text-lg">Interested to learn more?</h4>
            <p className="text-sm opacity-90">Download our free brochure for full details.</p>
          </div>
          <Button
            onClick={onOpenDialog}
            className="bg-accent text-accent-foreground hover:bg-accent/90 flex-shrink-0"
          >
            Download Brochure
          </Button>
        </div>
      </div>
    </div>
  );
}
