import { siteConfig } from "@/data/site";
import type { EventItem } from "@/types";

/** Private dining: the events section ends with it, and the "Why choose us" section points to it. */
export const privateDining = { capacity: 30, subject: "Private dining enquiry" } as const;

export const privateDiningEnquiryHref = `${siteConfig.emails.booking.href}?subject=${encodeURIComponent(privateDining.subject)}`;

/**
 * PLACEHOLDER evenings (invented: replace them with what the restaurant really runs).
 * Regular nights (every Thursday, the first Friday...) never go out of date. A one-off event gets
 * `endsOn: "YYYY-MM-DD"` and disappears by itself after that day (the page is rebuilt every day,
 * see src/app/page.tsx). If no event is left, the whole section is hidden.
 */
export const events: EventItem[] = [
  {
    id: 1,
    title: "Wine & Small Plates Night",
    schedule: "Every Thursday · 7:00 pm",
    price: "£35 per person",
    description:
      "Four small plates from the kitchen, each paired with a glass chosen by our sommelier.",
    image: "/images/event-1.jpg",
    imageAlt: "A table set with small plates, a carafe of red wine and glasses of juice",
  },
  {
    id: 2,
    title: "Street Food Supper Club",
    schedule: "First Friday of the month · 7:30 pm",
    price: "£28 per person",
    description: "A shared feast of flatbreads, curries and chutneys from the open kitchen.",
    image: "/images/event-2.jpg",
    imageAlt: "Two filled flatbreads on a dark plate",
  },
  {
    id: 3,
    title: "Sunday Soup & Bread Class",
    schedule: "Every Sunday · 11:00 am",
    price: "£40 per person",
    description:
      "Learn two seasonal soups and a loaf with our head pastry chef, then sit down and eat them.",
    image: "/images/event-3.jpg",
    imageAlt: "A bowl of steaming vegetable soup",
  },
];
