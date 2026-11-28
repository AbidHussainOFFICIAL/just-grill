/**
 * The Our Story section. Placeholder copy: replace it with the real story before launch.
 * (The chef quote matches the executive chef in src/data/chefs.ts.)
 */
export const about = {
  subtitle: "Our Story",
  title: "Three Generations, One Open Fire",
  text: "Grilli opened in 1950 as a family kitchen with a wood fire, six tables and a handwritten recipe book that still sits by the stove. Three generations later, we still cook every dish to order and buy from the same neighbourhood growers and fishermen.",
  quote: {
    text: "We cook the way my grandmother did: slowly, over fire, for people we know.",
    author: "Marco Bellini, Executive Chef",
  },
  phoneLabel: "Book Through Call",
  cta: { label: "Meet Our Chefs", href: "#chefs" },
  banner: { src: "/images/about-banner.jpg", alt: "The dining room at Grilli, laid for dinner" },
  small: { src: "/images/about-abs-image.jpg", alt: "A chef plating a dish at the pass" },
} as const;
