"use client";

import clsx from "clsx";
import Image from "next/image";
import { useEffect, useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/Button";
import { chefs } from "@/data/chefs";
import { dietLabels, menuItems, menuNote, menuTabs } from "@/data/menu";
import { formatPrice } from "@/lib/format";
import {
  categoryFromHash,
  itemFromHash,
  MENU_CATEGORY_EVENT,
  MENU_ITEM_EVENT,
  type MenuItemSelection,
} from "@/lib/menu-category";
import type { DietTag, MenuTab } from "@/types";

/** dish id -> the chef who picked it as their signature dish */
const chefPicks = new Map(chefs.map((chef) => [chef.signatureId, chef.name] as const));

/** Small round tag: the letters for the eye, the full words for screen readers. */
function DietBadge({ tag }: { tag: DietTag }) {
  return (
    <li className="grid size-7 place-items-center rounded-circle border border-line-ui text-[1.1rem] font-semibold text-fg-muted">
      <span aria-hidden="true">{tag}</span>
      <span className="sr-only">{dietLabels[tag]}</span>
    </li>
  );
}

export function Menu() {
  const [category, setCategory] = useState<MenuTab>("all");
  const [pendingItem, setPendingItem] = useState<number | null>(null);
  const [highlightedItem, setHighlightedItem] = useState<number | null>(null);

  // A service card, a chef's signature dish, or an address like /#menu-drinks or /#menu-item-6 can
  // choose what the menu shows.
  useEffect(() => {
    const apply = (hash: string) => {
      const itemId = itemFromHash(hash);
      const item = menuItems.find((entry) => entry.id === itemId);
      if (item) {
        setCategory(item.category);
        setPendingItem(item.id);
        return true;
      }

      const next = categoryFromHash(hash);
      if (next) {
        setCategory(next);
        return true;
      }
      return false;
    };

    if (apply(window.location.hash)) {
      document.getElementById("menu")?.scrollIntoView();
    }

    const onHashChange = () => {
      apply(window.location.hash);
    };
    const onCategory = (event: Event) => setCategory((event as CustomEvent<MenuTab>).detail);
    const onItem = (event: Event) => {
      const { id, category: itemCategory } = (event as CustomEvent<MenuItemSelection>).detail;
      setCategory(itemCategory);
      setPendingItem(id);
    };

    window.addEventListener("hashchange", onHashChange);
    window.addEventListener(MENU_CATEGORY_EVENT, onCategory);
    window.addEventListener(MENU_ITEM_EVENT, onItem);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener(MENU_CATEGORY_EVENT, onCategory);
      window.removeEventListener(MENU_ITEM_EVENT, onItem);
    };
  }, []);

  // Once the chosen dish is on screen: scroll to it and highlight it for a moment.
  useEffect(() => {
    if (pendingItem === null) return;

    const element = document.getElementById(`menu-item-${pendingItem}`);
    if (!element) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" });
    setHighlightedItem(pendingItem);
    setPendingItem(null);
  }, [pendingItem, category]);

  useEffect(() => {
    if (highlightedItem === null) return;
    const timer = window.setTimeout(() => setHighlightedItem(null), 2500);
    return () => window.clearTimeout(timer);
  }, [highlightedItem]);

  // On phones the tabs scroll sideways: keep the chosen tab in view (this only moves the tab row).
  useEffect(() => {
    const tab = document.getElementById(`menu-tab-${category}`);
    const list = tab?.parentElement;
    if (!tab || !list || list.scrollWidth <= list.clientWidth) return;

    list.scrollTo({
      left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [category]);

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

        {/* Phones: one row that scrolls sideways (the next tab peeks in). From 575px: centred, wrapping. */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="relative mb-8 flex [scrollbar-width:none] flex-nowrap gap-x-6 overflow-x-auto px-1 sm:flex-wrap sm:justify-center sm:gap-x-10 sm:overflow-visible [&::-webkit-scrollbar]:hidden"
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
                  "hover-underline shrink-0 px-1 py-4 t-label whitespace-nowrap trans-fast hover:text-gold-400 focus-visible:text-gold-400",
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

          <ul className="mb-12 grid gap-8 md:grid-cols-[1fr_1fr] md:gap-10 lg:relative lg:gap-x-24 lg:before:absolute lg:before:top-0 lg:before:left-1/2 lg:before:h-full lg:before:border-l lg:before:border-line-subtle xl:mb-14 xl:gap-x-50 xl:gap-y-14">
            {visibleItems.map((item, index) => {
              const pickedBy = chefPicks.get(item.id);
              const isHighlighted = item.id === highlightedItem;

              return (
                <li
                  key={`${category}-${item.id}`}
                  id={`menu-item-${item.id}`}
                  style={{ animationDelay: `${index * 60}ms` }}
                  className="[transform:translateY(20px)] animate-menu-in opacity-0"
                >
                  <div className="group flex items-start gap-4 sm:gap-5">
                    <figure
                      className={clsx(
                        "size-18 shrink-0 overflow-hidden rounded-card bg-gold-400 trans-fast sm:size-22",
                        isHighlighted && "ring-2 ring-gold-400 ring-offset-2 ring-offset-surface-1",
                      )}
                    >
                      <Image
                        src={item.image}
                        width={100}
                        height={100}
                        sizes="88px"
                        alt=""
                        className="size-full object-cover trans-base group-hover:scale-105 group-hover:opacity-70"
                      />
                    </figure>

                    <div className="min-w-0 flex-1">
                      {/* Name and badges on the left, price on the right: no leader lines. */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <h3
                            className={clsx(
                              "t-item-title trans-fast group-hover:text-gold-400",
                              isHighlighted && "text-gold-400",
                            )}
                          >
                            {item.title}
                          </h3>

                          {item.badge && (
                            <span className="bg-gold-400 px-3 py-0.5 t-label text-surface-0">
                              {item.badge}
                            </span>
                          )}

                          {pickedBy && (
                            <span className="border border-gold-400 px-3 py-0.5 t-label text-gold-400">
                              Chef&apos;s pick
                              <span className="sr-only"> chosen by {pickedBy}</span>
                            </span>
                          )}
                        </div>

                        <span className="shrink-0 t-item-title text-gold-400 tabular-nums">
                          {formatPrice(item.price)}
                        </span>
                      </div>

                      <p className="mt-2 t-small text-fg-muted">{item.description}</p>

                      {item.diet && (
                        <ul aria-label="Dietary information" className="mt-3 flex gap-2">
                          {item.diet.map((tag) => (
                            <DietBadge key={tag} tag={tag} />
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Key to the tags, and the allergy note. */}
        <div className="mx-auto max-w-measure text-center">
          <ul className="mb-3 flex flex-wrap justify-center gap-x-5 gap-y-1 t-small text-fg-muted">
            {(Object.keys(dietLabels) as DietTag[]).map((tag) => (
              <li key={tag}>
                <span className="inline font-semibold text-fg-body">{tag}</span> {dietLabels[tag]}
              </li>
            ))}
          </ul>

          <p className="t-small text-fg-muted">{menuNote}</p>
        </div>

        <Button href="#reservation" className="mx-auto mt-8">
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
