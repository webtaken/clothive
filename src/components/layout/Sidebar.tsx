"use client";

import { PromptInput } from "@/components/design/PromptInput";
import { GarmentTypeSelect } from "@/components/design/GarmentTypeSelect";
import { ColorPalette } from "@/components/design/ColorPalette";
import { GenerateButton } from "@/components/design/GenerateButton";
import { ResultGallery } from "@/components/design/ResultGallery";

interface SidebarProps {
  onGenerate: () => void;
}

export function Sidebar({ onGenerate }: SidebarProps) {
  return (
    <aside className="w-full h-full flex flex-col bg-card/50 border-l sketchy-border-light overflow-hidden">
      <div className="p-4 border-b border-border">
        <h2 className="text-lg font-bold tracking-tight">Design Controls</h2>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        <GarmentTypeSelect />
        <PromptInput />
        <ColorPalette />
        <GenerateButton onGenerate={onGenerate} />
        <div className="border-t border-border pt-4">
          <ResultGallery />
        </div>
      </div>
    </aside>
  );
}
