"use client";

import { useRef, type PointerEvent } from "react";

/** How far a finger must travel sideways to change the slide. */
const SWIPE_DISTANCE = 50;

/**
 * Handlers that turn a sideways swipe on a touch screen into "next" or "previous". Spread them
 * on the element that holds the slides; give it `touch-pan-y` so up-and-down scrolling still works.
 */
export function useSwipe(onNext: () => void, onPrevious: () => void) {
  const start = useRef<{ x: number; y: number } | null>(null);

  return {
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType === "touch") start.current = { x: event.clientX, y: event.clientY };
    },
    onPointerUp: (event: PointerEvent<HTMLElement>) => {
      const origin = start.current;
      start.current = null;
      if (!origin) return;

      const dx = event.clientX - origin.x;
      const dy = event.clientY - origin.y;

      if (Math.abs(dx) >= SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (dx < 0) onNext();
        else onPrevious();
      }
    },
    onPointerCancel: () => {
      start.current = null;
    },
  };
}
