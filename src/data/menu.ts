import type { DietTag, MenuCategory, MenuItem, MenuTab } from "@/types";

export const menuCategories: { slug: MenuCategory; label: string }[] = [
  { slug: "breakfast", label: "Breakfast" },
  { slug: "appetizers", label: "Appetizers" },
  { slug: "mains", label: "Main Courses" },
  { slug: "drinks", label: "Drinks" },
];

/** The tab row above the menu: "All" first, then every category. */
export const menuTabs: { slug: MenuTab; label: string }[] = [
  { slug: "all", label: "All" },
  ...menuCategories,
];

export const dietLabels: Record<DietTag, string> = {
  V: "Vegetarian",
  VG: "Vegan",
  GF: "Gluten free",
};

/**
 * Placeholder wording: replace it with the restaurant's real allergen policy before launch, and
 * check the dietary tags below with the kitchen. A tag is a promise to the guest.
 */
export const menuNote =
  "Please tell us about any allergies or dietary needs when you book or order. Our kitchen handles all the major allergens, so we cannot promise that any dish is completely free of them. Ask your server for the full allergen information.";

/**
 * The dishes, in menu order (this is also the order shown under "All"). Each photo shows its dish.
 * Prices are plain numbers in the site's currency. The chefs' signature dishes (src/data/chefs.ts) point at these ids.
 */
export const menuItems: MenuItem[] = [
  {
    id: 1,
    title: "Honey Berry Pancakes",
    price: 9,
    category: "breakfast",
    diet: ["V"],
    description: "A tall stack of buttermilk pancakes with fresh berries and warm honey.",
    image: "/images/menu-7.png",
  },
  {
    id: 2,
    title: "Strawberry Honey Stack",
    price: 8,
    category: "breakfast",
    diet: ["V"],
    description: "A shorter stack with strawberries, mint and a thread of warm honey.",
    image: "/images/menu-8.png",
  },
  {
    id: 3,
    title: "Palak Paneer",
    price: 9.5,
    badge: "New",
    category: "appetizers",
    diet: ["V", "GF"],
    description: "Paneer cubes in a smooth spiced spinach sauce, finished with a swirl of cream.",
    image: "/images/menu-4.png",
  },
  {
    id: 4,
    title: "Salmon & Spinach Rice Bowl",
    price: 11.5,
    category: "appetizers",
    diet: ["GF"],
    description: "Fresh salmon with wilted spinach and steamed jasmine rice, dressed with lime.",
    image: "/images/menu-5.png",
  },
  {
    id: 5,
    title: "Lemon Prawn Rice Bowl",
    price: 12,
    category: "appetizers",
    diet: ["GF"],
    description:
      "King prawns with peas, rocket and steamed rice, finished with lemon and olive oil.",
    image: "/images/menu-6.png",
  },
  {
    id: 6,
    title: "Spiced Fish Curry",
    price: 18.5,
    category: "mains",
    diet: ["GF"],
    description:
      "Tender white fish in a slow-cooked tomato and coconut curry with fresh chilli and coriander.",
    image: "/images/menu-1.png",
  },
  {
    id: 7,
    title: "Prawn & Mushroom Noodles",
    price: 16,
    category: "mains",
    description: "Wok-tossed egg noodles with king prawns, mushrooms, carrot and Thai basil.",
    image: "/images/menu-2.png",
  },
  {
    id: 8,
    title: "Chicken Biryani",
    price: 17,
    category: "mains",
    diet: ["GF"],
    description:
      "Fragrant basmati rice layered with marinated chicken, saffron and whole spices, served with lemon.",
    image: "/images/menu-3.png",
  },
  {
    id: 9,
    title: "Winter Spritz",
    price: 9.5,
    badge: "Seasonal",
    category: "drinks",
    diet: ["VG", "GF"],
    description: "Blood orange, sparkling wine and rosemary, served over crushed ice.",
    image: "/images/menu-9.png",
  },
  {
    id: 10,
    title: "Evergreen Cooler",
    price: 6.5,
    badge: "New",
    category: "drinks",
    diet: ["VG", "GF"],
    description: "Pine syrup, lime and berries topped with soda, without alcohol.",
    image: "/images/menu-10.png",
  },
];
