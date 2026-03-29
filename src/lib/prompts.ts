import { GarmentType } from "./constants";

interface PromptOptions {
  userPrompt: string;
  garmentType?: GarmentType;
  colors?: string[];
  style?: string;
}

export function buildPrompt({
  userPrompt,
  garmentType,
  colors,
  style,
}: PromptOptions): string {
  const parts: string[] = [];

  parts.push("A professional fashion design illustration");

  if (garmentType) {
    parts.push(`of a ${garmentType}`);
  }

  if (style) {
    parts.push(`in ${style} style`);
  }

  if (colors && colors.length > 0) {
    parts.push(`in ${colors.join(" and ")} colors`);
  }

  if (userPrompt.trim()) {
    parts.push(`, ${userPrompt.trim()}`);
  }

  parts.push(
    ". Clean lines, fashion sketch style, detailed garment construction, studio quality, white background"
  );

  return parts.join(" ");
}
