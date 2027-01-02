# Why Choose Us and What's On: research and decisions

## What was researched

- **Why choose us:** the reasons must be specific and provable, not generic claims. A good test is "could a competitor copy this without
  lying?" Strong proof for an independent restaurant: made in-house or to order, locally sourced, family-owned since a year, awards, your
  review rating. Each reason works best when it links to its proof.
- **UK hygiene rating:** the official proof is the Food Standards Agency's rating (ratings.food.gov.uk). Whether showing it is
  required depends on the part of the UK, so check with your local council.
- **Events:** each event needs a name, a date and time, a short description, a price if it has one and one clear action; past events must
  go. A private-dining enquiry is the main business reason for the section. Google's event listings need a page per event, which a
  one-page site does not have.
- **Blogs:** several local-search guides say most small restaurants should not run a blog: dated posts age badly, and a blog button
  without a blog looks abandoned.

## Decisions (made with the owner)

| Question       | Decision                                                                      |
| -------------- | ----------------------------------------------------------------------------- |
| Why Choose Us  | Four specific placeholder reasons, each linking to its proof                  |
| Hygiene rating | Included as a placeholder that must match the real rating before launch       |
| Events         | Renamed "What's On", three recurring placeholder evenings with a Reserve link |
| Blog button    | Replaced by "Private Dining Enquiry" (an email)                               |
| Phones         | Why Choose Us two by two; events as compact rows                              |

## What changed

- The four generic reasons and the repeated lorem are gone. The new ones: Cooked to Order (menu), Five-Star Hygiene (official rating
  site, opens in a new tab), Family-Run Since 1950 (story), Private Dining & Parties (email).
- The events section showed three September 2022 dates under "Upcoming Event". It is now "What's On", with three evenings that repeat
  (weekly, monthly, weekly), so it cannot go stale, and any one-off event hides itself after its last day.
- Each event has its own title, photo description, schedule, price, description and a link named "Reserve a table for <event>".
- The "View Our Blog" button (no blog) is now "Private Dining Enquiry", an email with a ready subject line.
- The pattern used for compact phone rows is the same as Flavors For Royalty and Our Chefs.
- New icons (`shield-check`, `external-link`, and the guest-rating `star` from the reviews round) are in the iconography kit page.

## Placeholder content to replace before launch

All four reasons in `src/data/features.ts` (above all the hygiene rating), the three evenings, prices and the private-dining capacity in
`src/data/events.ts`, and the event photos if you have your own.

## To check by hand

1. Why Choose Us at 1366px: four cards, each with a link; the hygiene link opens the Food Standards Agency site in a new tab.
2. Phones (320, 375, 390): two by two (one column under 375px); the links are easy to tap.
3. What's On at 1366px: three cards with photo, schedule, title, price, description and "Reserve a table"; the link scrolls to the
   booking form. Below the cards: the private-dining sentence and button (opens your email app with the subject filled in).
4. Phones: compact rows. Tablet (768, 820): two columns, the third card centred.
5. Try a one-off event: add `endsOn: "2020-01-01"` to one event and check it is gone after a rebuild; remove it again.
