import type { MenuTab } from "@/types";

/** Sent when something outside the menu (a service card) picks a category. */
export const MENU_CATEGORY_EVENT = "grilli:menu-category";

const MENU_HASH = /^#menu-(all|breakfast|appetizers|mains|drinks)$/;

/** "#menu-breakfast" becomes "breakfast"; anything else becomes null. */
export function categoryFromHash(hash: string): MenuTab | null {
  const match = MENU_HASH.exec(hash);
  return match ? (match[1] as MenuTab) : null;
}

/** Shows a category in the menu, puts it in the address (so the link can be shared) and scrolls to the menu. */
export function selectMenuCategory(category: MenuTab) {
  window.history.replaceState(null, "", `#menu-${category}`);
  window.dispatchEvent(new CustomEvent<MenuTab>(MENU_CATEGORY_EVENT, { detail: category }));

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("menu")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
}
