"use client";

import { useSyncExternalStore } from "react";
import { RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { ZOOM_DEFAULT, ZOOM_MAX, ZOOM_MIN, getServerZoom, getZoom, setZoom, stepZoom, subscribeZoom } from "@/lib/zoom";

const btn =
  "flex h-full items-center justify-center px-2 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 focus-visible:rounded-md focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent aria-disabled:cursor-default aria-disabled:opacity-40 aria-disabled:hover:bg-transparent dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white";

export function ZoomControls() {
  const zoom = useSyncExternalStore(subscribeZoom, getZoom, getServerZoom);
  return (
    <div
      role="group"
      aria-label="Page zoom"
      className="hidden h-8 shrink-0 items-stretch overflow-hidden rounded-lg border border-neutral-200 bg-neutral-50 min-[375px]:flex dark:border-neutral-800 dark:bg-neutral-900"
    >
      <button type="button" aria-label="Zoom out" title="Zoom out" className={btn} aria-disabled={zoom <= ZOOM_MIN} onClick={() => setZoom(stepZoom(zoom, -1))}>
        <ZoomOut className="size-4" aria-hidden />
      </button>
      <output aria-live="polite" className="hidden w-12 items-center justify-center border-x border-neutral-200 text-xs font-medium text-neutral-700 tabular-nums sm:flex dark:border-neutral-800 dark:text-neutral-200">
        {zoom}%
      </output>
      <button type="button" aria-label="Zoom in" title="Zoom in" className={btn} aria-disabled={zoom >= ZOOM_MAX} onClick={() => setZoom(stepZoom(zoom, 1))}>
        <ZoomIn className="size-4" aria-hidden />
      </button>
      <button type="button" aria-label="Reset zoom" title="Reset zoom" className={`${btn} border-l border-neutral-200 dark:border-neutral-800`} onClick={() => setZoom(ZOOM_DEFAULT)}>
        <RotateCcw className="size-3.5" aria-hidden />
      </button>
    </div>
  );
}
