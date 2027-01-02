import type { IconName } from "@/components/ui/Icon";

export interface NavLink {
  label: string;
  href: string;
}

export interface HeroSlide {
  id: number;
  subtitle: string;
  titleLines: [string, string];
  text: string;
  image: string;
}

/** Menu categories. Each service card on the home page opens one of them. */
export type MenuCategory = "breakfast" | "appetizers" | "mains" | "drinks";

/** The menu tabs: every category, plus "all". */
export type MenuTab = "all" | MenuCategory;

export interface ServiceItem {
  id: number;
  title: string;
  image: string;
  /** The menu category this card opens */
  category: MenuCategory;
  /** When it is served, shown under the title */
  hours: string;
}

/** Short dietary tags shown on a dish: vegetarian, vegan, gluten free. */
export type DietTag = "V" | "VG" | "GF";

export interface MenuItem {
  id: number;
  title: string;
  /** In the site's currency (see siteConfig); shown with formatPrice() */
  price: number;
  description: string;
  image: string;
  category: MenuCategory;
  badge?: string;
  diet?: DietTag[];
}

export interface EventItem {
  id: number;
  title: string;
  description: string;
  /** When it happens, as the visitor reads it: "Every Thursday · 7:00 pm" */
  schedule: string;
  /** For example "£35 per person" */
  price?: string;
  image: string;
  imageAlt: string;
  /** One-off events only: the last day the event is shown (YYYY-MM-DD). Leave it out for regular nights. */
  endsOn?: string;
}

export interface FeatureItem {
  id: number;
  title: string;
  text: string;
  icon: IconName;
  /** Where the proof is: a section of the page, an email or an outside page */
  href: string;
  linkLabel: string;
  /** Outside pages open in a new tab */
  external?: boolean;
}

export interface ChefItem {
  id: number;
  name: string;
  role: string;
  /** Training and time at the restaurant, one short line */
  background: string;
  bio: string;
  /** The id of the dish on the menu (src/data/menu.ts) that this chef is known for */
  signatureId: number;
  /** Portrait (3:4). Without one, a panel with the chef's initials is shown. */
  image?: string;
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface TestimonialItem {
  id: number;
  quote: string;
  /** First name and last initial, as the guest signs it */
  name: string;
  /** Where the review was left, for example "Google review" */
  source: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** Link to the original review. The source is a link when this is set. */
  href?: string;
}
