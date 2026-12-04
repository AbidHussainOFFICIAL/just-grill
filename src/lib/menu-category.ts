import type { MenuCategory, MenuTab } from "@/types";

/** Sent when something outside the menu (a service card) picks a category. */
export const MENU_CATEGORY_EVENT = "grilli:menu-category";

/** Sent when something outside the menu (a chef's signature dish) points at one dish. */
export const MENU_ITEM_EVENT = "grilli:menu-item";

export interface MenuItemSelection {
  id: number;
  category: MenuCategory;
}

const CATEGORY_HASH = /^#menu-(all|breakfast|appetizers|mains|drinks)$/;
const ITEM_HASH = /^#menu-item-(\d+)$/;

/** "#menu-breakfast" becomes "breakfast"; anything else becomes null. */
export function categoryFromHash(hash: string): MenuTab | null {
  const match = CATEGORY_HASH.exec(hash);
  return match ? (match[1] as MenuTab) : null;
}

/** "#menu-item-6" becomes 6; anything else becomes null. */
export function itemFromHash(hash: string): number | null {
  const match = ITEM_HASH.exec(hash);
  return match ? Number(match[1]) : null;
}

/** Shows a category in the menu, puts it in the address (so the link can be shared) and scrolls to the menu. */
export function selectMenuCategory(category: MenuTab) {
  window.history.replaceState(null, "", `#menu-${category}`);
  window.dispatchEvent(new CustomEvent<MenuTab>(MENU_CATEGORY_EVENT, { detail: category }));

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("menu")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
}

/** Opens the dish's category in the menu, scrolls to the dish and highlights it for a moment. */
export function selectMenuItem(item: MenuItemSelection) {
  window.history.replaceState(null, "", `#menu-item-${item.id}`);
  window.dispatchEvent(new CustomEvent<MenuItemSelection>(MENU_ITEM_EVENT, { detail: item }));
}
