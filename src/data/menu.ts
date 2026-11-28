import type { MenuCategory, MenuItem, MenuTab } from "@/types";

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

export const menuItems: MenuItem[] = [
  {
    id: 1,
    title: "Greek Salad",
    price: "$25.50",
    badge: "Seasonal",
    category: "appetizers",
    description: "Tomatoes, green bell pepper, sliced cucumber onion, olives, and feta cheese.",
    image: "/images/menu-1.png",
  },
  {
    id: 2,
    title: "Lasagne",
    price: "$40.00",
    category: "mains",
    description: "Vegetables, cheeses, ground meats, tomato sauce, seasonings and spices",
    image: "/images/menu-2.png",
  },
  {
    id: 3,
    title: "Butternut Pumpkin",
    price: "$10.00",
    category: "appetizers",
    description: "Roasted butternut pumpkin soup with toasted seeds and a drizzle of olive oil.",
    image: "/images/menu-3.png",
  },
  {
    id: 4,
    title: "Tokusen Wagyu",
    price: "$39.00",
    badge: "New",
    category: "mains",
    description: "Vegetables, cheeses, ground meats, tomato sauce, seasonings and spices.",
    image: "/images/menu-4.png",
  },
  {
    id: 5,
    title: "Olivas Rellenas",
    price: "$25.00",
    category: "appetizers",
    description:
      "Avocados with crab meat, red onion, crab salad stuffed red bell pepper and green bell pepper.",
    image: "/images/menu-5.png",
  },
  {
    id: 6,
    title: "Opu Fish",
    price: "$49.00",
    category: "mains",
    description: "Vegetables, cheeses, ground meats, tomato sauce, seasonings and spices",
    image: "/images/menu-6.png",
  },
  {
    id: 7,
    title: "Honey Berry Pancakes",
    price: "$12.00",
    category: "breakfast",
    description: "A tall stack of buttermilk pancakes with fresh berries and warm honey.",
    image: "/images/menu-7.png",
  },
  {
    id: 8,
    title: "Blueberry Stack",
    price: "$10.00",
    category: "breakfast",
    description: "Lighter pancakes with blueberries, mint and a thread of honey.",
    image: "/images/menu-8.png",
  },
  {
    id: 9,
    title: "Winter Spritz",
    price: "$11.00",
    badge: "New",
    category: "drinks",
    description: "Blood orange, sparkling wine and rosemary, served over crushed ice.",
    image: "/images/menu-9.png",
  },
  {
    id: 10,
    title: "Evergreen Cooler",
    price: "$9.00",
    category: "drinks",
    description: "Pine syrup, lime and berries topped with soda, without alcohol.",
    image: "/images/menu-10.png",
  },
];
