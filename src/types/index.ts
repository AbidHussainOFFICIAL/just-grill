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

export interface MenuItem {
  id: number;
  title: string;
  price: string;
  description: string;
  image: string;
  category: MenuCategory;
  badge?: string;
}

export interface EventItem {
  id: number;
  subtitle: string;
  title: string;
  image: string;
  /** ISO date used for the <time> element */
  datetime: string;
  /** Text shown to the visitor */
  displayDate: string;
}

export interface FeatureItem {
  id: number;
  title: string;
  text: string;
  icon: IconName;
}

export interface ChefItem {
  id: number;
  name: string;
  role: string;
  bio: string;
  /** The dish the chef is known for */
  signature: string;
  /** Portrait (3:4). Without one, a gold placeholder is shown. */
  image?: string;
}

export interface SelectOption {
  value: string;
  label: string;
}
