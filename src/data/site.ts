/**
 * Central place for site-wide content. Values are still the template's dummy
 * data; replace them here and every section updates.
 */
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

  phones: {
    topbar: { label: "+1 123 456 7890", href: "tel:+11234567890" },
    booking: { label: "+88-123-123456", href: "tel:+88123123456" },
    story: { label: "+80 (400) 123 4567", href: "tel:+804001234567" },
  },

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
    lunch: { days: "Monday to Sunday", time: "11.00 am - 2.30pm" },
    dinner: { days: "Monday to Sunday", time: "05.00 pm - 10.00pm" },
  },

  credit: {
    year: 2024,
    name: "Abid Hussain",
    url: "https://github.com/AbidHussainOFFICIAL",
  },
} as const;
