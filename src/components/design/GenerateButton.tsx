"use client";

import { useDesignStore } from "@/stores/design-store";
import { Button } from "@/components/ui/button";

interface GenerateButtonProps {
  onGenerate: () => void;
}

export function GenerateButton({ onGenerate }: GenerateButtonProps) {
  const generationStatus = useDesignStore((s) => s.generationStatus);
  const errorMessage = useDesignStore((s) => s.errorMessage);

  const isLoading =
    generationStatus === "submitting" || generationStatus === "processing";

  const statusText: Record<string, string> = {
    idle: "Enhance with AI",
    submitting: "Sending sketch...",
    processing: "AI is designing...",
    succeeded: "Done!",
    failed: "Try again",
  };

  return (
    <div className="space-y-2">
      <Button
        onClick={onGenerate}
        disabled={isLoading}
        className="w-full h-12 text-base font-medium sketchy-border bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
      >
        {isLoading && (
          <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        )}
        {statusText[generationStatus]}
      </Button>
      {errorMessage && (
        <p className="text-sm text-destructive">{errorMessage}</p>
      )}
    </div>
  );
}
