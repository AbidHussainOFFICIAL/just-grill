interface AboutBadgeProps {
  /** Position and stacking, for example "absolute -top-10 right-0 z-raised". */
  className?: string;
}

/**
 * The "Since 1950" seal: a ring of text that turns slowly around a still centre. It is drawn
 * as SVG (it used to be two images, and one of them misspelled "environment"), so it stays sharp
 * and uses the site's colours and fonts. 112px on phones, 133px from 575px.
 *
 * The outer element only carries the caller's position; the inner one is the badge itself.
 * (A `relative` on the same element as the caller's `absolute` used to win and push the badge
 * out of its corner.)
 */
export function AboutBadge({ className }: AboutBadgeProps) {
  return (
    <div className={className}>
      <div
        role="img"
        aria-label="Since 1950. Fresh environment, quality food."
        className="relative size-28 sm:size-[13.3rem]"
      >
        <svg
          viewBox="0 0 133 133"
          aria-hidden="true"
          className="absolute inset-0 size-full animate-spin-15"
        >
          <defs>
            {/* top arc runs left to right over the top; bottom arc runs left to right under the bottom,
                so both lines of text read upright */}
            <path id="about-badge-top" d="M 10.5 66.5 A 56 56 0 0 1 122.5 66.5" fill="none" />
            <path id="about-badge-bottom" d="M 4.5 66.5 A 62 62 0 0 0 128.5 66.5" fill="none" />
          </defs>

          <g
            className="fill-gold-400"
            fontSize="9"
            fontWeight="600"
            letterSpacing="2.2"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            <text>
              <textPath href="#about-badge-top" startOffset="50%" textAnchor="middle">
                FRESH ENVIRONMENT
              </textPath>
            </text>
            <text>
              <textPath href="#about-badge-bottom" startOffset="50%" textAnchor="middle">
                QUALITY FOOD
              </textPath>
            </text>
          </g>

          <circle cx="7.5" cy="66.5" r="1.6" className="fill-gold-400" />
          <circle cx="125.5" cy="66.5" r="1.6" className="fill-gold-400" />
        </svg>

        <svg viewBox="0 0 133 133" aria-hidden="true" className="absolute inset-0 size-full">
          <circle
            cx="66.5"
            cy="66.5"
            r="47"
            className="fill-surface-0 stroke-gold-400"
            strokeWidth="1"
          />

          <text
            x="66.5"
            y="58"
            textAnchor="middle"
            className="fill-fg-strong"
            fontSize="9"
            fontWeight="600"
            letterSpacing="2.5"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            SINCE
          </text>

          <text
            x="66.5"
            y="85"
            textAnchor="middle"
            className="fill-fg-strong"
            fontSize="30"
            style={{ fontFamily: "var(--font-forum)" }}
          >
            1950
          </text>
        </svg>
      </div>
    </div>
  );
}
