import type { ServiceItem } from "@/types";

/** Each card opens its own category in the menu (see src/lib/menu-category.ts). */
export const services: ServiceItem[] = [
  {
    id: 1,
    title: "Breakfast",
    image: "/images/service-1.jpg",
    category: "breakfast",
    hours: "Daily · 8:00 – 11:00 am",
  },
  {
    id: 2,
    title: "Appetizers",
    image: "/images/service-2.jpg",
    category: "appetizers",
    hours: "Daily · 11:00 am – 10:00 pm",
  },
  {
    id: 3,
    title: "Drinks",
    image: "/images/service-3.jpg",
    category: "drinks",
    hours: "Daily · all day",
  },
];
