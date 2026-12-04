import { siteConfig } from "@/data/site";

const money = new Intl.NumberFormat(siteConfig.locale, {
  style: "currency",
  currency: siteConfig.currency,
});

/** 18.5 becomes "£18.50". The currency and language come from siteConfig. */
export function formatPrice(amount: number) {
  return money.format(amount);
}
