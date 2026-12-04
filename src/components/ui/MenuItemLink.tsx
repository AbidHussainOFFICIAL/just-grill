"use client";

import type { ReactNode } from "react";
import { selectMenuItem } from "@/lib/menu-category";
import type { MenuItem } from "@/types";

interface MenuItemLinkProps {
  item: Pick<MenuItem, "id" | "category">;
  className?: string;
  children: ReactNode;
}

/**
 * A link to one dish on the menu. Without JavaScript it is a plain link to "#menu-item-<id>"
 * (every dish is on the page under "All"); with it, the menu opens the dish's category, scrolls
 * to the dish and highlights it.
 */
export function MenuItemLink({ item, className, children }: MenuItemLinkProps) {
  return (
    <a
      href={`#menu-item-${item.id}`}
      className={className}
      onClick={(event) => {
        event.preventDefault();
        selectMenuItem(item);
      }}
    >
      {children}
    </a>
  );
}
