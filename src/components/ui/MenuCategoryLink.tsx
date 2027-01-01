"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { selectMenuCategory } from "@/lib/menu-category";
import type { MenuTab } from "@/types";

interface MenuCategoryLinkProps extends Pick<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "aria-hidden" | "aria-label" | "tabIndex"
> {
  category: MenuTab;
  className?: string;
  children: ReactNode;
}

/**
 * A link that opens one category of the menu. Without JavaScript it is a plain link to
 * "#menu-<category>"; with it, the menu switches to that tab and the page scrolls there.
 */
export function MenuCategoryLink({
  category,
  className,
  children,
  ...rest
}: MenuCategoryLinkProps) {
  return (
    <a
      href={`#menu-${category}`}
      className={className}
      onClick={(event) => {
        event.preventDefault();
        selectMenuCategory(category);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
