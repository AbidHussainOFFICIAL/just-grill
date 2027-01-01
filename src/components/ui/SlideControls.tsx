"use client";

import clsx from "clsx";
import type { CSSProperties } from "react";
import { Icon } from "./Icon";

interface SlideControlsProps {
  count: number;
  current: number;
  canAutoplay: boolean;
  isRunning: boolean;
  userPaused: boolean;
  /** How long each item stays up, in milliseconds (also the length of the progress line) */
  durationMs: number;
  /** Words for screen readers: "slideshow" and "slide", or "reviews" and "review" */
  groupLabel?: string;
  itemLabel?: string;
  onSelect: (index: number) => void;
  onToggle: () => void;
  onProgressEnd: () => void;
  onHoverChange: (hovering: boolean) => void;
  /** Alignment and spacing from the parent */
  className?: string;
}

/**
 * A pause and play button plus one thin progress line per item. The lines are also the buttons
 * that jump to an item. The active line fills over `durationMs`; when it is full, the slider moves on.
 * Used by the hero and by the guest reviews.
 */
export function SlideControls({
  count,
  current,
  canAutoplay,
  isRunning,
  userPaused,
  durationMs,
  groupLabel = "slideshow",
  itemLabel = "slide",
  onSelect,
  onToggle,
  onProgressEnd,
  onHoverChange,
  className,
}: SlideControlsProps) {
  const durationStyle: CSSProperties = { animationDuration: `${durationMs}ms` };

  return (
    <div
      className={clsx("flex items-center", className)}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
    >
      {canAutoplay && (
        <button
          type="button"
          onClick={onToggle}
          aria-label={userPaused ? `Play ${groupLabel}` : `Pause ${groupLabel}`}
          className="grid size-11 place-items-center text-fg-body trans-fast hover:text-gold-400 focus-visible:text-gold-400"
        >
          <Icon name={userPaused ? "play" : "pause"} size={16} />
        </button>
      )}

      <div role="group" aria-label={`Choose a ${itemLabel}`} className="flex">
        {Array.from({ length: count }, (_, index) => {
          const state = index === current ? "active" : index < current ? "done" : "todo";

          return (
            <button
              key={index}
              type="button"
              onClick={() => onSelect(index)}
              aria-label={`Show ${itemLabel} ${index + 1} of ${count}`}
              aria-current={state === "active" ? "true" : undefined}
              className="grid h-11 w-10 items-center"
            >
              <span className="relative mx-1 block h-0.5 overflow-hidden bg-fg-strong/30">
                <span
                  style={state === "active" && canAutoplay ? durationStyle : undefined}
                  onAnimationEnd={state === "active" ? onProgressEnd : undefined}
                  className={clsx(
                    "absolute inset-0 origin-left bg-gold-400",
                    state === "todo" && "[transform:scaleX(0)]",
                    state === "done" && "[transform:scaleX(1)]",
                    state === "active" &&
                      (canAutoplay
                        ? clsx(
                            "animate-hero-progress",
                            !isRunning && "[animation-play-state:paused]",
                          )
                        : "[transform:scaleX(1)]"),
                  )}
                />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
