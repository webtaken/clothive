export const GARMENT_TYPES = [
  { value: "dress", label: "Dress" },
  { value: "top", label: "Top / Blouse" },
  { value: "bottom", label: "Bottom / Pants" },
  { value: "skirt", label: "Skirt" },
  { value: "outerwear", label: "Outerwear / Jacket" },
  { value: "jumpsuit", label: "Jumpsuit" },
  { value: "swimwear", label: "Swimwear" },
  { value: "accessories", label: "Accessories" },
] as const;

export type GarmentType = (typeof GARMENT_TYPES)[number]["value"];

export const COLOR_PRESETS = [
  { name: "Black", hex: "#1a1a1a" },
  { name: "White", hex: "#f5f5f5" },
  { name: "Navy", hex: "#1e3a5f" },
  { name: "Red", hex: "#c0392b" },
  { name: "Burgundy", hex: "#6b2737" },
  { name: "Forest Green", hex: "#2d5a27" },
  { name: "Blush Pink", hex: "#e8a0bf" },
  { name: "Gold", hex: "#c9a227" },
  { name: "Lavender", hex: "#9b8ec4" },
  { name: "Cream", hex: "#f5e6d3" },
  { name: "Coral", hex: "#e17055" },
  { name: "Teal", hex: "#2d8b8b" },
] as const;

export const STYLE_PRESETS = [
  "casual",
  "formal",
  "streetwear",
  "bohemian",
  "minimalist",
  "vintage",
  "avant-garde",
  "sporty",
] as const;

export type StylePreset = (typeof STYLE_PRESETS)[number];
