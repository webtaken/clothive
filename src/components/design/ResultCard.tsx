"use client";

import { GeneratedResult } from "@/stores/design-store";
import { Download, Trash2 } from "lucide-react";

interface ResultCardProps {
  result: GeneratedResult;
  onRemove: (id: string) => void;
}

export function ResultCard({ result, onRemove }: ResultCardProps) {
  const handleDownload = async () => {
    const response = await fetch(result.imageUrl);
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `clothive-${result.id}.jpg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="sketchy-border overflow-hidden bg-card">
      <div className="relative aspect-square">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={result.imageUrl}
          alt={result.prompt}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-2 space-y-1">
        <p className="text-xs text-muted-foreground line-clamp-2">
          {result.prompt}
        </p>
        <div className="flex gap-2">
          <button
            onClick={handleDownload}
            className="flex items-center justify-center gap-1.5 text-xs px-2 py-1.5 sketchy-border-light hover:bg-secondary transition-colors flex-1"
          >
            <Download className="w-3.5 h-3.5" />
            JPG
          </button>
          <button
            onClick={() => onRemove(result.id)}
            className="flex items-center justify-center text-xs px-2 py-1.5 sketchy-border-light hover:bg-destructive/10 transition-colors text-destructive"
            aria-label="Remove"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
