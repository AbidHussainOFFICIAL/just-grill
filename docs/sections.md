# Flavors For Royalty, Our Story and Special Dish: research and decisions

## What was researched

- **Our Story:** restaurant guides agree that visitors connect with people, so use real specifics (the year, the family, where
  the food comes from, the neighbourhood), photos of the actual team with short captions, and end with a clear next step. Generic
  "passion for food" filler is what to avoid.
- **Menu category cards:** keep to about three to six categories and make it obvious that they are clickable. One review flagged
  category tiles that look clickable but are not. Showing each category's hours is a useful detail.
- **Featured dish:** pick one true favourite, make the photo match the dish, use a one or two line description, dietary markers
  (V, GF), the price, and one clear action.

## Decisions (made with the owner)

| Question            | Decision                                                                                                     |
| ------------------- | ------------------------------------------------------------------------------------------------------------ |
| Story copy          | Realistic placeholder: opened in 1950, family-run, wood fire, with a quote from the executive chef           |
| Story button        | Meet Our Chefs (the story is about people, and the Chefs section follows)                                    |
| Category cards      | Menu tabs (All, Breakfast, Appetizers, Main Courses, Drinks); each card opens its own tab                    |
| Category hours      | Shown under each card title                                                                                  |
| Special dish price  | One price with a "Chef's Special" label (the old struck-through price implied a discount nobody had defined) |
| Special dish button | Reserve A Table (the hero already points to the menu)                                                        |

## What was fixed or added

- The diamond ornament had disappeared under the hero label and, on desktop, under "Special Dish" (see the README for the cause);
  it is back, left-aligned under "Special Dish" from 992px.
- The rotating seal in Our Story spelled "ENVIROMENT"; it is now an SVG with the right spelling, in the site's fonts and colours.
- Typos in the placeholder copy ("printingand", "industrys") are gone, and the story, service and menu texts are realistic.
- The special dish is named after what the photo shows (charcoal-grilled wings). Note: the Appetizers card shows the same
  dish; replace one of the photos when real photography is available.
- Service cards: one tab stop per card, a specific accessible name, a "when it is served" line, and category links.
- The Menu section has four new dishes (breakfast and drinks) so every tab has something to show. Their thumbnails are crops of the
  pancake and cocktail photos.
- Menu dishes are no longer links to nowhere; the menu's last button is now Reserve A Table instead of a dead "View All Menu".
- Photo descriptions (alt text) are meaningful in Our Story and Special Dish.

## Placeholder content to replace before launch

`src/data/about.ts`, `src/data/special-dish.ts`, the dishes in `src/data/menu.ts`, the hours in `src/data/services.ts`, and the
chef photos (`src/data/chefs.ts`).

## To check by hand

1. Click each service card (photo, title and "View Menu"): the page scrolls to the menu and shows that tab. Then open
   `/#menu-drinks` in a new tab: the Drinks tab is open.
2. Tab through the page: each service card is one stop, named "View the ... menu". In the menu, the arrow keys move between tabs.
3. The diamond ornament is under the hero label and left-aligned under "Special Dish" at 992px and wider; centred below that.
4. Our Story: the seal reads FRESH ENVIRONMENT around the top and QUALITY FOOD around the bottom, and the text does not touch the
   centre circle. (It turns slowly, so check it from a few angles.)
5. Special Dish: the name, photo, price, label, dietary marker and "served daily" line look right on phones and desktop.
6. The menu with "All" selected is longer than before (ten dishes); check the page still feels balanced.

## Round 2: phones and tablets (after the first look in a browser)

- **Bug:** the "Since 1950" seal sat at the bottom left of the story photos. The seal set `relative` on the same element where the
  page set `absolute`, and `relative` won. The seal now has an outer element that only carries the page's position, so it is back
  in the top right corner (112px on phones, 133px from 575px).
- **Flavors For Royalty and Our Chefs on phones:** three full-width tall photos made a very long scroll. On phones each card is now a
  compact row (small photo on the left, text on the right). From 768px they are the tall centred cards as before.
- **Our Story on phones:** a wide 4:3 photo (not a square), a smaller chef photo, a 112px seal and smaller gaps. On tablets the
  composition keeps its natural 570px size and is centred, instead of stretching.
- **Special Dish on phones and tablets:** a shorter photo (4:3 on phones, 16:9 on tablets) and the price on its own line above the
  two labels.
- **`npm run check:responsive`** checks every section at 16 screen widths and saves screenshots (see the README).
- The class checker no longer reports `var(--font-sans)`, `aria-hidden` and `aria-label` (strings in code, not classes).

### To check by hand (round 2)

1. Our Story at 1366px: the seal is on the top right corner of the large photo.
2. Phones (320, 375, 390): Flavors For Royalty and Our Chefs are compact rows; tapping a service row opens its menu tab.
3. Tablets (768, 820): Our Story images are centred at about 570px; Special Dish photo is wide, not tall.
4. Run `npm run check:responsive` and look at the screenshots of any width that reports a problem.

(The menu dishes, prices, tags and the chef cards were reworked later: see docs/menu-chefs.md.)
