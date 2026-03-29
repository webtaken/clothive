"use client";

import { useCallback, useRef } from "react";
import { useDesignStore } from "@/stores/design-store";
import { buildPrompt } from "@/lib/prompts";
import { GarmentType } from "@/lib/constants";

export function useGeneration() {
  const {
    promptText,
    garmentType,
    selectedColors,
    style,
    generationStatus,
    setGenerationStatus,
    setCurrentPredictionId,
    setErrorMessage,
    addResult,
  } = useDesignStore();

  const pollingRef = useRef<NodeJS.Timeout | null>(null);

  const stopPolling = useCallback(() => {
    if (pollingRef.current) {
      clearInterval(pollingRef.current);
      pollingRef.current = null;
    }
  }, []);

  const pollPrediction = useCallback(
    (predictionId: string) => {
      setGenerationStatus("processing");

      pollingRef.current = setInterval(async () => {
        try {
          const res = await fetch(`/api/generate/${predictionId}`);
          const data = await res.json();

          if (data.status === "succeeded" && data.output) {
            stopPolling();
            setGenerationStatus("succeeded");
            const imageUrl = Array.isArray(data.output)
              ? data.output[1] || data.output[0]
              : data.output;
            addResult({
              id: predictionId,
              imageUrl,
              prompt: promptText,
              timestamp: Date.now(),
            });

            setTimeout(() => setGenerationStatus("idle"), 2000);
          } else if (data.status === "failed") {
            stopPolling();
            setGenerationStatus("failed");
            setErrorMessage(data.error || "Generation failed");
          }
        } catch {
          stopPolling();
          setGenerationStatus("failed");
          setErrorMessage("Failed to check generation status");
        }
      }, 1000);
    },
    [
      stopPolling,
      setGenerationStatus,
      addResult,
      setErrorMessage,
      promptText,
    ]
  );

  const generate = useCallback(
    async (imageBase64: string) => {
      setGenerationStatus("submitting");
      setErrorMessage(null);

      const prompt = buildPrompt({
        userPrompt: promptText,
        garmentType: garmentType as GarmentType,
        colors: selectedColors,
        style,
      });

      try {
        const res = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image: imageBase64, prompt }),
        });

        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || "Failed to start generation");
        }

        const { id } = await res.json();
        setCurrentPredictionId(id);
        pollPrediction(id);
      } catch (error) {
        setGenerationStatus("failed");
        setErrorMessage(
          error instanceof Error ? error.message : "Something went wrong"
        );
      }
    },
    [
      promptText,
      garmentType,
      selectedColors,
      style,
      setGenerationStatus,
      setErrorMessage,
      setCurrentPredictionId,
      pollPrediction,
    ]
  );

  return {
    generate,
    generationStatus,
    stopPolling,
  };
}
