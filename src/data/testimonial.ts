import type { TestimonialItem } from "@/types";

/**
 * PLACEHOLDER reviews, invented to show the layout. Before launch, replace them with real reviews that
 * the guests allowed you to use, quoted as written, with the real source and star rating, and add the
 * link to each original review in `href`. In the UK, publishing invented or misleading reviews is
 * against the law (the Digital Markets, Competition and Consumers Act 2024), and showing an overall
 * rating that does not match your real reviews is too.
 */
export const testimonials: TestimonialItem[] = [
  {
    id: 1,
    quote:
      "The spiced fish curry was the best thing I ate all year, and the staff remembered our allergies without being asked.",
    name: "Priya S.",
    source: "Google review",
    rating: 5,
  },
  {
    id: 2,
    quote:
      "We booked a table for my parents' anniversary. The room is warm, the biryani was perfect and nobody rushed us.",
    name: "James O.",
    source: "Tripadvisor",
    rating: 5,
  },
  {
    id: 3,
    quote:
      "A lovely, unhurried dinner, and the best honey berry pancakes in London the next morning. Book ahead: weekends fill up fast.",
    name: "Amira K.",
    source: "Google review",
    rating: 4,
  },
];
