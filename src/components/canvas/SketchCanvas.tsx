"use client";

import { useCallback, forwardRef, useImperativeHandle, useRef } from "react";
import { Excalidraw } from "@excalidraw/excalidraw";
import { exportToBlob } from "@excalidraw/utils";
import "@excalidraw/excalidraw/index.css";
import { blobToBase64 } from "@/lib/canvas-export";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ExcalidrawAPI = any;

export interface SketchCanvasHandle {
  exportToBase64: () => Promise<string | null>;
}

const SketchCanvas = forwardRef<SketchCanvasHandle>(function SketchCanvas(
  _props,
  ref
) {
  const excalidrawAPIRef = useRef<ExcalidrawAPI>(null);

  const handleAPIReady = useCallback((api: ExcalidrawAPI) => {
    excalidrawAPIRef.current = api;
  }, []);

  useImperativeHandle(ref, () => ({
    exportToBase64: async () => {
      const api = excalidrawAPIRef.current;
      if (!api) return null;

      const elements = api.getSceneElements();
      if (elements.length === 0) return null;

      const blob = await exportToBlob({
        elements,
        appState: {
          ...api.getAppState(),
          exportBackground: true,
          viewBackgroundColor: "#ffffff",
        },
        files: api.getFiles(),
        getDimensions: () => ({ width: 512, height: 512, scale: 1 }),
      });

      return blobToBase64(blob);
    },
  }));

  return (
    <div className="excalidraw-wrapper h-full w-full">
      <Excalidraw
        excalidrawAPI={handleAPIReady}
        initialData={{
          appState: {
            viewBackgroundColor: "#ffffff",
            currentItemStrokeWidth: 2,
            currentItemRoughness: 1,
          },
        }}
        UIOptions={{
          canvasActions: {
            loadScene: false,
            saveToActiveFile: false,
          },
        }}
      />
    </div>
  );
});

export default SketchCanvas;
