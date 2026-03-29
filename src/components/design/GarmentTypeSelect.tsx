"use client";

import { useDesignStore } from "@/stores/design-store";
import { GARMENT_TYPES, GarmentType } from "@/lib/constants";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function GarmentTypeSelect() {
  const garmentType = useDesignStore((s) => s.garmentType);
  const setGarmentType = useDesignStore((s) => s.setGarmentType);

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Garment type</label>
      <Select
        value={garmentType}
        onValueChange={(v) => setGarmentType(v as GarmentType)}
      >
        <SelectTrigger className="w-full sketchy-border-light">
          <SelectValue placeholder="Select a type..." />
        </SelectTrigger>
        <SelectContent>
          {GARMENT_TYPES.map((type) => (
            <SelectItem key={type.value} value={type.value}>
              {type.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
