import { create } from "zustand";
import { GarmentType } from "@/lib/constants";

export type GenerationStatus =
  | "idle"
  | "submitting"
  | "processing"
  | "succeeded"
  | "failed";

export interface GeneratedResult {
  id: string;
  imageUrl: string;
  prompt: string;
  timestamp: number;
}

interface DesignState {
  // Prompt & settings
  promptText: string;
  garmentType: GarmentType | "";
  selectedColors: string[];
  style: string;

  // Generation
  generationStatus: GenerationStatus;
  currentPredictionId: string | null;
  errorMessage: string | null;

  // Results
  results: GeneratedResult[];

  // Actions
  setPromptText: (text: string) => void;
  setGarmentType: (type: GarmentType | "") => void;
  toggleColor: (color: string) => void;
  setStyle: (style: string) => void;
  setGenerationStatus: (status: GenerationStatus) => void;
  setCurrentPredictionId: (id: string | null) => void;
  setErrorMessage: (message: string | null) => void;
  addResult: (result: GeneratedResult) => void;
  removeResult: (id: string) => void;
  reset: () => void;
}

const initialState = {
  promptText: "",
  garmentType: "" as const,
  selectedColors: [] as string[],
  style: "",
  generationStatus: "idle" as const,
  currentPredictionId: null,
  errorMessage: null,
  results: [] as GeneratedResult[],
};

export const useDesignStore = create<DesignState>((set) => ({
  ...initialState,

  setPromptText: (text) => set({ promptText: text }),
  setGarmentType: (type) => set({ garmentType: type }),
  toggleColor: (color) =>
    set((state) => ({
      selectedColors: state.selectedColors.includes(color)
        ? state.selectedColors.filter((c) => c !== color)
        : state.selectedColors.length < 3
          ? [...state.selectedColors, color]
          : state.selectedColors,
    })),
  setStyle: (style) => set({ style }),
  setGenerationStatus: (status) => set({ generationStatus: status }),
  setCurrentPredictionId: (id) => set({ currentPredictionId: id }),
  setErrorMessage: (message) => set({ errorMessage: message }),
  addResult: (result) =>
    set((state) => ({ results: [result, ...state.results] })),
  removeResult: (id) =>
    set((state) => ({ results: state.results.filter((r) => r.id !== id) })),
  reset: () => set(initialState),
}));
