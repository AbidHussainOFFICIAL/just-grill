import type { ChefItem } from "@/types";

/**
 * Placeholder team (invented names and backgrounds): replace with the real people.
 * `signatureId` is the id of a dish in src/data/menu.ts; that dish gets a "Chef's pick" badge on the menu.
 * Add a portrait with `image: "/images/chef-marco.jpg"` (3:4, about 700 x 934) and the card shows the
 * photo instead of the initials panel.
 */
export const chefs: ChefItem[] = [
  {
    id: 1,
    name: "Marco Bellini",
    role: "Executive Chef",
    background: "Trained in Naples and London · at Grilli since 2012",
    bio: "Grew up in the family dining room and runs the kitchen over open fire.",
    signatureId: 6,
  },
  {
    id: 2,
    name: "Elena Rossi",
    role: "Head Pastry Chef",
    background: "Trained in Turin · at Grilli since 2016",
    bio: "Bakes everything in house, from the morning pancakes to the evening sweets.",
    signatureId: 1,
  },
  {
    id: 3,
    name: "Daniel Okafor",
    role: "Sous Chef",
    background: "Trained in Lagos and Manchester · at Grilli since 2018",
    bio: "Runs the pass and the grill, and tastes every sauce before service.",
    signatureId: 8,
  },
];
