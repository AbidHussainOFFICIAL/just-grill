import { siteConfig } from "@/data/site";
import { buildSlots } from "@/lib/reservation-slots";
import type { SelectOption } from "@/types";

/** Bigger parties are asked to phone. */
export const MAX_GUESTS = 12;

/** How far ahead a table can be requested. */
export const MAX_DAYS_AHEAD = 90;

/** A table for today must be at least this many minutes away (so the kitchen can plan). */
export const MIN_LEAD_MINUTES = 60;

export const personOptions: SelectOption[] = Array.from({ length: MAX_GUESTS }, (_, index) => ({
  value: String(index + 1),
  label: index === 0 ? "1 guest" : `${index + 1} guests`,
}));

/** Bookable times, grouped by service. They come from siteConfig.serviceWindows. */
export const timeGroups = [
  { label: "Lunch", slots: buildSlots(siteConfig.serviceWindows.lunch) },
  { label: "Dinner", slots: buildSlots(siteConfig.serviceWindows.dinner) },
];

export const timeOptions = timeGroups.flatMap((group) => group.slots);

/** Placeholder wording: replace it with the restaurant's real booking policy before launch. */
export const reservationNotes = {
  confirm: "We confirm every booking by phone or email, usually within a few hours.",
  policy:
    "We hold your table for 15 minutes. To change or cancel, please call or email us as early as you can.",
  walkIns: "Breakfast and drinks: walk-ins are welcome.",
};
