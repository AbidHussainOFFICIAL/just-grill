import { z } from "zod";
import { MAX_DAYS_AHEAD, MIN_LEAD_MINUTES, personOptions, timeOptions } from "@/data/reservation";
import { addDaysISO, type RestaurantNow } from "@/lib/date";
import { timeToMinutes } from "@/lib/reservation-slots";

const personValues = personOptions.map((option) => option.value) as [string, ...string[]];
const timeValues = timeOptions.map((slot) => slot.value) as [string, ...string[]];

/**
 * The reservation rules. `getNow` gives the time at the restaurant, read again every time the
 * form is checked, so "today" and "an hour from now" are always current.
 */
export const getReservationSchema = (getNow: () => RestaurantNow) =>
  z
    .object({
      name: z.string().trim().min(2, "Please enter your name.").max(80, "Your name is too long."),
      phone: z
        .string()
        .trim()
        .regex(/^[+()\d][\d\s()+-]{5,19}$/, "Please enter a valid phone number.")
        .refine(
          (value) => value.replace(/\D/g, "").length >= 7,
          "Please enter a valid phone number.",
        ),
      email: z
        .string()
        .trim()
        .max(120, "That email address is too long.")
        .refine(
          (value) => value === "" || z.string().email().safeParse(value).success,
          "Please enter a valid email address.",
        ),
      date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a date."),
      person: z.enum(personValues, { message: "Please choose the number of guests." }),
      time: z.enum(timeValues, { message: "Please choose a time." }),
      message: z.string().trim().max(500, "Please keep this under 500 characters."),
      /** Hidden trap for spam bots: people never see it, so it must stay empty. */
      website: z.string().max(200),
    })
    .superRefine((data, context) => {
      const now = getNow();

      if (data.date < now.date) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["date"],
          message: "Please choose today or a later date.",
        });
      } else if (data.date > addDaysISO(now.date, MAX_DAYS_AHEAD)) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["date"],
          message: `We take bookings up to ${MAX_DAYS_AHEAD} days ahead. For later dates, please call us.`,
        });
      } else if (
        data.date === now.date &&
        timeToMinutes(data.time) < now.minutes + MIN_LEAD_MINUTES
      ) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["time"],
          message:
            "Please choose a time at least an hour from now, or call us to book a table today.",
        });
      }
    });

export type ReservationInput = z.infer<ReturnType<typeof getReservationSchema>>;

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;
