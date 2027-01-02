import { privateDining, privateDiningEnquiryHref } from "@/data/events";
import type { FeatureItem } from "@/types";

/**
 * PLACEHOLDER reasons to choose the restaurant. Every one must be true (and provable) before launch:
 * check the hygiene rating on ratings.food.gov.uk and link to your own rating page, and only keep a claim
 * the kitchen can stand behind.
 */
export const features: FeatureItem[] = [
  {
    id: 1,
    title: "Cooked to Order",
    text: "Every dish is made when you order it, from ingredients delivered that morning.",
    icon: "salad",
    href: "#menu",
    linkLabel: "See the menu",
  },
  {
    id: 2,
    title: "Five-Star Hygiene",
    text: "Rated 5 by the Food Standards Agency at our last inspection.",
    icon: "shield-check",
    href: "https://ratings.food.gov.uk",
    linkLabel: "Check our rating",
    external: true,
  },
  {
    id: 3,
    title: "Family-Run Since 1950",
    text: "Three generations in the same kitchen, cooking over the same open fire.",
    icon: "chef-hat",
    href: "#about",
    linkLabel: "Our story",
  },
  {
    id: 4,
    title: "Private Dining & Parties",
    text: `Birthdays, anniversaries and company dinners for up to ${privateDining.capacity} guests.`,
    icon: "party-popper",
    href: privateDiningEnquiryHref,
    linkLabel: "Enquire by email",
  },
];
