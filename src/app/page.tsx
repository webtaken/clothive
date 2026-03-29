"use client";

import { useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import { Sidebar } from "@/components/layout/Sidebar";
import { useGeneration } from "@/hooks/useGeneration";
import type { SketchCanvasHandle } from "@/components/ink-canvas/InkCanvasAdapter";

const SketchCanvas = dynamic(
  () => import("@/components/ink-canvas/InkCanvasAdapter"),
  { ssr: false, loading: () => <CanvasPlaceholder /> }
);

function CanvasPlaceholder() {
  return (
    <div className="flex items-center justify-center h-full bg-white">
      <p className="text-muted-foreground animate-pulse">
        Loading canvas...
      </p>
    </div>
  );
}

export default function Home() {
  const canvasRef = useRef<SketchCanvasHandle>(null);
  const { generate } = useGeneration();

  const handleGenerate = useCallback(async () => {
    if (!canvasRef.current) return;

    const base64 = await canvasRef.current.exportToBase64();
    if (!base64) {
      alert("Draw something on the canvas first!");
      return;
    }

    generate(base64);
  }, [generate]);

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <header className="flex items-center justify-between px-5 py-3 border-b border-border bg-card/30">
        <div className="flex items-center gap-2">
          <span className="text-2xl">&#9986;</span>
          <h1 className="text-xl font-bold tracking-tight">Clothive</h1>
        </div>
        <p className="text-xs text-muted-foreground hidden sm:block">
          Sketch &rarr; AI &rarr; Fashion Design
        </p>
      </header>

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Canvas area */}
        <main className="flex-1 min-w-0">
          <SketchCanvas ref={canvasRef} />
        </main>

        {/* Sidebar */}
        <div className="w-[340px] shrink-0 hidden md:block">
          <Sidebar onGenerate={handleGenerate} />
        </div>
      </div>
    </div>
  );
}
