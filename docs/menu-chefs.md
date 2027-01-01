# Delicious Menu and The Kitchen Team: research and decisions

## What was researched

- **Menus:** keep the menu as real text (never a PDF), with clear category headings and short, consistent dietary tags (V, VG,
  GF). Put an allergy note on the page and be careful what the tags promise. Descriptive copy beats bare names. One menu guide
  advises dropping dotted leader lines between name and price, because they invite price comparison. A Cornell study found diners
  spent more on menus without currency symbols; it was a single 2009 study at one restaurant, so it was treated as a hint only.
  Sticky or scrollable category navigation helps on long menus on phones.
- **Chef sections:** show real people (photos), a short bio, background and a signature dish, and link the signature dish to
  the menu. A section without faces feels generic.

## Decisions (made with the owner)

| Question                        | Decision                                                                                           |
| ------------------------------- | -------------------------------------------------------------------------------------------------- |
| Dish names                      | Renamed to match their photos (the old names showed other cuisines)                                |
| Currency                        | Pounds (the restaurant is in London); prices are stored as numbers and formatted once              |
| Price line                      | No leader lines; the price is right-aligned on the name's row                                      |
| Dietary and allergy information | V, VG and GF tags on each dish, a key, and an allergy note replacing the unclear winter-hours line |
| Chef placeholders               | Initials in the display font on a dark panel with a thin gold frame                                |
| Signature dishes                | Each chef's signature is a real menu dish, marked "Chef's pick" and linked both ways               |

## What changed

- Six dishes renamed: Spiced Fish Curry, Prawn & Mushroom Noodles, Chicken Biryani, Palak Paneer, Salmon & Spinach Rice Bowl, Lemon
  Prawn Rice Bowl. The pancake crop that shows strawberries is now Strawberry Honey Stack. All ten dishes have a short realistic
  description. "All" now lists breakfast, appetizers, mains, drinks in menu order.
- Dish rows: 72px photos on phones and 88px from 575px (they used to shrink to about 40px on phones), the price on the name's
  row, badges after the name, tags under the description.
- The tab row is one row that scrolls sideways on phones and centres from 575px.
- Chefs: three distinct bios with a background line, and a calmer card. The signature dish link opens the menu on that dish.
- The special dish price is shown in pounds as well.

## Placeholder content to replace before launch

Chef names, backgrounds and bios (`src/data/chefs.ts`), dish descriptions, prices and dietary tags (`src/data/menu.ts`), the
allergy note, and the chef portraits. The dietary tags are placeholders: a tag is a promise to the guest, so confirm each one.

## To check by hand

1. Menu at 1366px: names left, prices right, no lines between them; tags under the descriptions; the key and the allergy note under
   the list; prices in pounds.
2. Phones (320, 375, 390): 72px photos, the price on the name's row, tabs in one row that scrolls sideways, and the chosen tab stays
   in view.
3. Chef cards: tap or click the signature dish: the page scrolls to that dish in the right tab and the photo and name glow gold
   for about two seconds. The dish shows a "Chef's pick" badge.
4. Open `/#menu-item-6` in a new tab: it opens Main Courses on the Spiced Fish Curry.
5. Chef cards on desktop show initials (MB, ER, DO) on a dark panel; on phones they are compact rows with the full text.
6. Add a photo to one chef (`image` in `src/data/chefs.ts`) and check it replaces the initials.
