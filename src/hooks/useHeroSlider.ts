export { useSlider as useHeroSlider } from "./useSlider";

/**
 * Time each hero slide stays up (the "hero slide 7s" motion token). The progress line and the
 * slow zoom use the same time, and the progress line is what moves the slider on, so the line
 * and the slide can never disagree.
 */
export const HERO_INTERVAL_MS = 7000;
