# Guest reviews and the booking form: research and decisions

## What was researched

- **Testimonials:** short, specific quotes (a dish, an occasion), a real name, the source (Google, Tripadvisor, OpenTable) and a
  link back, a star rating, and several quotes rather than one. Real guests are better than stock avatars.
- **UK law:** the Digital Markets, Competition and Consumers Act 2024 bans fake reviews, and the CMA publishes guidance on invented
  or misleading reviews and on overall ratings. This is not legal advice: the placeholders on the site are for layout only and
  must be replaced by real, permitted reviews before launch.
- **Booking forms:** ask only what the restaurant needs (date, time, party size, name, one reliable contact, allergies or
  requests), show the cancellation and large-party policy next to the form, prefer a hidden spam trap to CAPTCHA, and remember a
  form cannot see availability, so it creates a request. A booking system (OpenTable, Resy, SevenRooms...) prevents double-booking.
- **Form accessibility:** placeholders are not labels (Nielsen Norman Group, Deque): keep a visible label above each field.

## Decisions (made with the owner)

| Question          | Decision                                                                                                                      |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Testimonial       | Three short placeholder quotes with source and star rating, rotating                                                          |
| Testimonial photo | A calm dark food photo instead of the people photo (white text has at least 8:1 contrast on all of it)                        |
| Form extras       | An optional email and a policy line next to the form                                                                          |
| Party size        | 1 to 12, with "more than 12: call us"                                                                                         |
| Times             | Only the lunch (11:00 to 14:30) and dinner (17:00 to 22:00) windows, every 30 minutes, last seating 30 minutes before closing |
| Phone number      | One placeholder UK number everywhere                                                                                          |

## What changed

- The reviews section is a carousel: pause and play, progress lines, swipe, no autoplay with reduced motion, announced as a
  carousel with named slides. The hero uses the same shared controls and swipe code now.
- The old single quote, the stock avatar (delete `public/images/testi-avatar.jpg` from your project) and the decorative diamonds are
  gone. The opening quote mark is a real opening mark.
- The form: visible labels, an optional email, an allergies and requests box, guests 1 to 12, grouped lunch and dinner times, a
  note for bigger parties, a date range (today to 90 days ahead, judged at the restaurant's time), no booking within an hour of
  now, inline errors, a spam trap, a confirmation that repeats what was asked for, and the confirm and policy lines under the button.
- Contact Us shows the booking email, and the lunch and dinner times are written the same way as everywhere else.
- Phone numbers: three different numbers were on the page; there is one now.

## Good to know

- The date box follows the visitor's device language (a UK phone shows day, month, year). A web page cannot change that.
- The form is a request, not a booking. Connect a booking system before launch.

## Placeholder content to replace before launch

The three reviews, the booking policy lines, the phone number and email, and the hours in `src/data/site.ts`.

## To check by hand

1. Reviews at 1366px and 375px: the quote reads cleanly over the dark photo; the progress lines fill over 9 seconds and the review
   changes; pause freezes it; swipe works on a phone; with "reduce motion" on there is no autoplay and no pause button.
2. Booking form: every field has a label above it; submit empty and each wrong field shows its own message; the time list shows
   Lunch and Dinner groups; choosing today and a time less than an hour away is refused.
3. Phones (320, 375): the date on its own row, then guests and time side by side; nothing overlaps.
4. A good submission shows the thank-you message with the guest count, date and time you chose (and says it is a demo).
5. The phone number is the same in the top bar, the story, Contact Us, the menu and the footer.
