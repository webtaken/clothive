"use client";

import { useDesignStore } from "@/stores/design-store";

export function PromptInput() {
  const promptText = useDesignStore((s) => s.promptText);
  const setPromptText = useDesignStore((s) => s.setPromptText);

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Describe your design</label>
      <textarea
        value={promptText}
        onChange={(e) => setPromptText(e.target.value)}
        placeholder="e.g. flowing summer dress with floral pattern..."
        className="w-full h-20 px-3 py-2 text-sm bg-background sketchy-border resize-none focus:outline-none focus:ring-2 focus:ring-primary/30"
      />
    </div>
  );
}
