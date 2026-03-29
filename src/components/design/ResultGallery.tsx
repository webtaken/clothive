"use client";

import { useDesignStore } from "@/stores/design-store";
import { ResultCard } from "./ResultCard";

export function ResultGallery() {
  const results = useDesignStore((s) => s.results);
  const removeResult = useDesignStore((s) => s.removeResult);

  if (results.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground text-sm">
        <p>Your AI-enhanced designs will appear here.</p>
        <p className="mt-1">Draw a sketch and click &quot;Enhance&quot;!</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium">
        Generated Designs ({results.length})
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {results.map((result) => (
          <ResultCard key={result.id} result={result} onRemove={removeResult} />
        ))}
      </div>
    </div>
  );
}
