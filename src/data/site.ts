/**
 * Central place for site-wide content. Values are still the template's dummy
 * data; replace them here and every section updates.
 */
import { formatTime } from "@/lib/hours";

/** One placeholder number (a fictional UK range) used everywhere on the site. Replace it with the real one. */
const phone = { label: "+44 20 7946 0123", href: "tel:+442079460123" } as const;

/** When lunch and dinner are served. The booking form's times and the Contact Us hours are both built from these. */
const serviceWindows = {
  lunch: { open: "11:00", close: "14:30" },
  dinner: { open: "17:00", close: "22:00" },
} as const;

const range = (window: { open: string; close: string }) =>
  `${formatTime(window.open)} – ${formatTime(window.close)}`;

export const siteConfig = {
  name: "Grilli",
  /**
   * Public address of the site. Uses NEXT_PUBLIC_SITE_URL when set (for example a custom domain),
   * otherwise the Vercel production domain, otherwise localhost.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  /**
   * The demo has placeholder content, so search engines are told to stay away.
   * Set NEXT_PUBLIC_ALLOW_INDEXING=true when the real content goes live.
   */
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
  title: "Grilli - Amazing & Delicious Food",
  description: "This is a Restaurant Website made by Abid Hussain",

  address: {
    inline: "Restaurant St, Delicious City, London 9578, UK",
    lines: ["Restaurant St, Delicious City,", "London 9578, UK"] as const,
  },

  /** One number everywhere: the top bar, the story, the booking panel, the menu and the footer. */
  phones: { topbar: phone, booking: phone, story: phone },

  serviceWindows,

  emails: {
    booking: { label: "booking@grilli.com", href: "mailto:booking@grilli.com" },
  },

  /**
   * Opening hours as data: the "Open now" label in the top bar is worked out from these
   * (in the restaurant's own time zone, not the visitor's). The text lines in `hours` below
   * should say the same thing.
   */
  openingHours: { timeZone: "Europe/London", open: "08:00", close: "22:00" },

  /** Prices are stored as plain numbers and shown with this currency (see src/lib/format.ts). */
  currency: "GBP",
  locale: "en-GB",

  hours: {
    topbar: "Daily : 8.00 am to 10.00 pm",
    navbar: "Open daily : 8.00 am - 10.00 pm",
    footer: "Open : 08:00 am - 10:00 pm",
    lunch: { days: "Monday to Sunday", time: range(serviceWindows.lunch) },
    dinner: { days: "Monday to Sunday", time: range(serviceWindows.dinner) },
  },

  credit: {
    year: 2024,
    name: "Abid Hussain",
    url: "https://github.com/AbidHussainOFFICIAL",
  },
} as const;
