"use client";

import { useState } from "react";
import { HexColorPicker } from "react-colorful";
import { useDesignStore } from "@/stores/design-store";
import { COLOR_PRESETS } from "@/lib/constants";

export function ColorPalette() {
  const selectedColors = useDesignStore((s) => s.selectedColors);
  const toggleColor = useDesignStore((s) => s.toggleColor);
  const [showCustom, setShowCustom] = useState(false);
  const [customColor, setCustomColor] = useState("#6b5ce7");

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">
        Colors{" "}
        <span className="text-muted-foreground">
          ({selectedColors.length}/3)
        </span>
      </label>
      <div className="flex flex-wrap gap-2">
        {COLOR_PRESETS.map((color) => {
          const isSelected = selectedColors.includes(color.name);
          return (
            <button
              key={color.hex}
              onClick={() => toggleColor(color.name)}
              title={color.name}
              className={`w-7 h-7 rounded-full border-2 transition-transform hover:scale-110 ${
                isSelected
                  ? "border-foreground scale-110 ring-2 ring-primary/30"
                  : "border-border"
              }`}
              style={{ backgroundColor: color.hex }}
            />
          );
        })}
        <button
          onClick={() => setShowCustom(!showCustom)}
          className="w-7 h-7 rounded-full border-2 border-dashed border-border flex items-center justify-center text-xs hover:border-foreground transition-colors"
          title="Custom color"
        >
          +
        </button>
      </div>
      {showCustom && (
        <div className="pt-2 space-y-2">
          <HexColorPicker color={customColor} onChange={setCustomColor} />
          <button
            onClick={() => {
              toggleColor(customColor);
              setShowCustom(false);
            }}
            className="text-xs px-3 py-1 sketchy-border hover:bg-secondary transition-colors"
          >
            Add {customColor}
          </button>
        </div>
      )}
    </div>
  );
}
