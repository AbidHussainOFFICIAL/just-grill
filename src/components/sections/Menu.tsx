"use client";

import clsx from "clsx";
import Image from "next/image";
import { useEffect, useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/Button";
import { menuItems, menuTabs } from "@/data/menu";
import { categoryFromHash, MENU_CATEGORY_EVENT } from "@/lib/menu-category";
import type { MenuTab } from "@/types";

export function Menu() {
  const [category, setCategory] = useState<MenuTab>("all");

  // A service card, or an address like /#menu-breakfast, can choose the category.
  useEffect(() => {
    const fromAddress = categoryFromHash(window.location.hash);
    if (fromAddress) {
      setCategory(fromAddress);
      document.getElementById("menu")?.scrollIntoView();
    }

    const onHashChange = () => {
      const next = categoryFromHash(window.location.hash);
      if (next) setCategory(next);
    };
    const onSelect = (event: Event) => setCategory((event as CustomEvent<MenuTab>).detail);

    window.addEventListener("hashchange", onHashChange);
    window.addEventListener(MENU_CATEGORY_EVENT, onSelect);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener(MENU_CATEGORY_EVENT, onSelect);
    };
  }, []);

  const visibleItems =
    category === "all" ? menuItems : menuItems.filter((item) => item.category === category);

  // Arrow keys move between tabs, Home and End jump to the first and last (the tabs pattern).
  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();

    const index = menuTabs.findIndex((tab) => tab.slug === category);
    const last = menuTabs.length - 1;
    const nextIndex =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? last
          : (index + (event.key === "ArrowRight" ? 1 : -1) + menuTabs.length) % menuTabs.length;

    const next = menuTabs[nextIndex];
    if (!next) return;

    setCategory(next.slug);
    document.getElementById(`menu-tab-${next.slug}`)?.focus();
  };

  return (
    <section className="section" aria-label="menu" id="menu">
      <div className="container-x">
        <p className="section-subtitle text-center">Special Selection</p>

        <h2 className="mb-6 text-center t-heading">Delicious Menu</h2>

        <div
          role="tablist"
          aria-label="Menu categories"
          className="mb-8 flex flex-wrap justify-center gap-x-6 gap-y-1 sm:gap-x-10"
          onKeyDown={onTabKeyDown}
        >
          {menuTabs.map((tab) => {
            const isSelected = tab.slug === category;

            return (
              <button
                key={tab.slug}
                id={`menu-tab-${tab.slug}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="menu-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setCategory(tab.slug)}
                className={clsx(
                  "hover-underline px-1 py-4 t-label trans-fast hover:text-gold-400 focus-visible:text-gold-400",
                  isSelected
                    ? "text-gold-400 after:[transform:scaleX(1)] after:opacity-100"
                    : "text-fg-body",
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div role="tabpanel" id="menu-panel" aria-labelledby={`menu-tab-${category}`}>
          <p className="sr-only" aria-live="polite">
            {visibleItems.length} dishes shown
          </p>

          <ul className="mb-12 grid gap-10 md:grid-cols-[1fr_1fr] lg:relative lg:gap-x-24 lg:before:absolute lg:before:top-0 lg:before:left-1/2 lg:before:h-full lg:before:border-l lg:before:border-line-subtle xl:mb-14 xl:gap-x-50 xl:gap-y-14">
            {visibleItems.map((item, index) => (
              <li
                key={`${category}-${item.id}`}
                style={{ animationDelay: `${index * 60}ms` }}
                className="[transform:translateY(20px)] animate-menu-in opacity-0"
              >
                <div className="group flex items-start gap-5">
                  <figure className="aspect-square shrink-0 overflow-hidden rounded-card bg-gold-400">
                    <Image
                      src={item.image}
                      width={100}
                      height={100}
                      sizes="100px"
                      alt=""
                      className="size-full object-cover trans-base group-hover:scale-105 group-hover:opacity-70"
                    />
                  </figure>

                  <div>
                    <div className="sm:flex sm:items-center sm:justify-start sm:gap-4">
                      <h3 className="t-item-title trans-fast group-hover:text-gold-400">
                        {item.title}
                      </h3>

                      {item.badge && (
                        <span className="mt-3 max-w-max bg-gold-400 px-3 t-label text-surface-0 sm:mt-0">
                          {item.badge}
                        </span>
                      )}

                      <span className="my-3 t-item-title text-gold-400 tabular-nums sm:relative sm:flex sm:grow sm:items-center sm:gap-4 sm:before:h-2 sm:before:grow sm:before:border-y sm:before:border-line-subtle">
                        {item.price}
                      </span>
                    </div>

                    <p className="t-small text-fg-muted">{item.description}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-center">
          During winter daily from <span className="inline-block text-gold-400">7:00 pm</span> to{" "}
          <span className="inline-block text-gold-400">9:00 pm</span>
        </p>

        <Button href="#reservation" className="mx-auto mt-6">
          Reserve A Table
        </Button>

        <Image
          src="/images/shape-5.png"
          width={921}
          height={1036}
          alt=""
          className="absolute top-0 left-0 z-behind block w-[70%] max-w-max animate-move"
        />
        <Image
          src="/images/shape-6.png"
          width={343}
          height={345}
          alt=""
          className="absolute right-0 bottom-0 z-behind block w-[70%] max-w-max animate-move"
        />
      </div>
    </section>
  );
}
