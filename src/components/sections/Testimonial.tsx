"use client";

import clsx from "clsx";
import { Icon } from "@/components/ui/Icon";
import { SlideControls } from "@/components/ui/SlideControls";
import { testimonials } from "@/data/testimonial";
import { useSlider } from "@/hooks/useSlider";
import { useSwipe } from "@/hooks/useSwipe";

/** Time each review stays up: longer than a hero slide, because there is more to read. */
const TESTIMONIAL_INTERVAL_MS = 9000;

export function Testimonial() {
  const slider = useSlider(testimonials.length);
  const swipe = useSwipe(slider.next, slider.prev);
  const { current, canAutoplay, isRunning, userPaused } = slider;
  const total = testimonials.length;

  return (
    <section
      className="section static bg-[url('/images/testimonial-bg.jpg')] bg-cover bg-center bg-no-repeat pb-[calc(var(--spacing-overlap)+var(--section-space))] text-center"
      aria-roledescription="carousel"
      aria-label="Guest reviews"
      // Autoplay pauses while keyboard focus is inside; the pointer pauses it over the controls.
      onFocus={(event) => {
        if (event.target.matches(":focus-visible")) slider.setFocusPaused(true);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) slider.setFocusPaused(false);
      }}
    >
      <div className="container-x">
        <div className="font-forum text-[7rem] leading-[0.7em] text-fg-strong" aria-hidden="true">
          &ldquo;
        </div>

        {/* All the reviews share one grid cell, so the section is as tall as the longest one and never jumps. */}
        <div aria-live={isRunning ? "off" : "polite"} className="grid touch-pan-y" {...swipe}>
          {testimonials.map((item, index) => {
            const isActive = index === current;

            return (
              <figure
                key={item.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${total}`}
                className={clsx(
                  "trans-slow [grid-area:1/1]",
                  isActive ? "visible opacity-100" : "invisible opacity-0",
                )}
              >
                <blockquote className="t-subheading lg:mx-auto lg:max-w-quote">
                  {item.quote}
                </blockquote>

                <p className="mt-6 flex items-center justify-center gap-1 text-gold-400">
                  {Array.from({ length: 5 }, (_, star) => (
                    <Icon
                      key={star}
                      name="star"
                      size={20}
                      className={star < item.rating ? "fill-gold-400" : undefined}
                    />
                  ))}
                  <span className="sr-only">Rated {item.rating} out of 5</span>
                </p>

                <figcaption className="mt-4 t-label text-gold-400 [--ls:var(--tracking-link)]">
                  {item.name}
                  <span className="inline text-fg-muted">
                    {" "}
                    ·{" "}
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-inline"
                      >
                        {item.source}
                      </a>
                    ) : (
                      item.source
                    )}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>

        <SlideControls
          count={total}
          current={current}
          canAutoplay={canAutoplay}
          isRunning={isRunning}
          userPaused={userPaused}
          durationMs={TESTIMONIAL_INTERVAL_MS}
          groupLabel="reviews"
          itemLabel="review"
          onSelect={slider.goTo}
          onToggle={slider.toggleAutoplay}
          onProgressEnd={slider.onProgressEnd}
          onHoverChange={slider.setHoverPaused}
          className="mt-8 justify-center"
        />
      </div>
    </section>
  );
}
