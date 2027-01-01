"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { FormStatus, type FormState } from "@/components/ui/FormStatus";
import { Icon } from "@/components/ui/Icon";
import {
  MAX_DAYS_AHEAD,
  MAX_GUESTS,
  personOptions,
  reservationNotes,
  timeGroups,
} from "@/data/reservation";
import { siteConfig } from "@/data/site";
import { addDaysISO, formatLongDate, restaurantNow } from "@/lib/date";
import { simulateRequest } from "@/lib/demo";
import { formatTime } from "@/lib/hours";
import { getReservationSchema, type ReservationInput } from "@/lib/validation";

const defaultValues: ReservationInput = {
  name: "",
  phone: "",
  email: "",
  date: "",
  person: "2",
  time: "",
  message: "",
  website: "",
};

const timeZone = siteConfig.openingHours.timeZone;
const schema = getReservationSchema(() => restaurantNow(timeZone));

interface FieldProps {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
}

/** A visible label above the field (a placeholder is not a label), and the field's own error below it. */
function Field({ id, label, optional, error, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block t-small text-fg-muted">
        {label}
        {optional && <span className="inline"> (optional)</span>}
      </label>

      {children}

      {error && (
        <p
          id={`${id}-error`}
          className="-mt-3 mb-5 flex items-start gap-inline-sm t-small text-error-text"
        >
          <Icon name="error" size={16} className="mt-0.5 shrink-0 text-error-solid" />
          {error}
        </p>
      )}
    </div>
  );
}

/** Demo form: it checks everything, but nothing is sent anywhere. */
export function ReservationForm() {
  const { booking } = siteConfig.phones;
  const [status, setStatus] = useState<FormState>({ type: "idle" });

  // The earliest and latest bookable days, worked out in the browser (the page is built once, so a
  // value fixed at build time would go stale).
  const [dateRange, setDateRange] = useState<{ min: string; max: string } | null>(null);

  useEffect(() => {
    const today = restaurantNow(timeZone).date;
    setDateRange({ min: today, max: addDaysISO(today, MAX_DAYS_AHEAD) });
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ReservationInput>({ resolver: zodResolver(schema), defaultValues });

  /** Props that tie a field to its error message. */
  const describe = (field: keyof ReservationInput, id: string) => ({
    id,
    "aria-invalid": errors[field] ? (true as const) : undefined,
    "aria-describedby": errors[field] ? `${id}-error` : undefined,
  });

  const onValid = async (values: ReservationInput) => {
    setStatus({ type: "idle" });

    // A person never fills the hidden field. A bot that does gets the same friendly answer and nothing happens.
    if (!values.website) await simulateRequest();

    const firstName = values.name.trim().split(" ")[0];
    const guests =
      personOptions.find((option) => option.value === values.person)?.label ?? "your party";

    reset(defaultValues);
    setStatus({
      type: "success",
      message: `Thank you, ${firstName}! We have your request for ${guests} on ${formatLongDate(values.date, siteConfig.locale)} at ${formatTime(values.time)}. We will confirm by phone or email. This is a demo site, so nothing was actually sent.`,
    });
  };

  const onInvalid = () => {
    setStatus({ type: "error", message: "Please check the fields marked below." });
  };

  return (
    <form
      className="relative px-5 pt-10 pb-8 xl:px-16 xl:pt-18 xl:pb-18"
      onSubmit={handleSubmit(onValid, onInvalid)}
      noValidate
    >
      <h2 className="text-center t-heading">Online Reservation</h2>

      <p className="mb-10 text-center">
        Reserve a table online, or call us on{" "}
        <a href={booking.href} className="link-inline whitespace-nowrap">
          {booking.label}
        </a>
        .
      </p>

      <div className="md:grid md:grid-cols-2 md:gap-x-5">
        <Field id="res-name" label="Name" error={errors.name?.message}>
          <input
            type="text"
            autoComplete="name"
            className="input-field"
            {...describe("name", "res-name")}
            {...register("name")}
          />
        </Field>

        <Field id="res-phone" label="Phone" error={errors.phone?.message}>
          <input
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            className="input-field"
            {...describe("phone", "res-phone")}
            {...register("phone")}
          />
        </Field>
      </div>

      <Field
        id="res-email"
        label="Email, for your confirmation"
        optional
        error={errors.email?.message}
      >
        <input
          type="email"
          autoComplete="email"
          className="input-field"
          {...describe("email", "res-email")}
          {...register("email")}
        />
      </Field>

      {/* Phones: the date on its own row, then guests and time side by side. From 768px: all three in one row. */}
      <div className="grid grid-cols-2 gap-x-4 md:grid-cols-3 md:gap-x-5">
        <Field
          id="res-date"
          label="Date"
          error={errors.date?.message}
          className="col-span-2 md:col-span-1"
        >
          <div className="icon-wrapper">
            <Icon name="calendar" size={16} />

            <input
              type="date"
              min={dateRange?.min}
              max={dateRange?.max}
              className="input-field pr-3 [&::-webkit-calendar-picker-indicator]:opacity-0"
              {...describe("date", "res-date")}
              {...register("date")}
            />
          </div>
        </Field>

        <Field id="res-person" label="Guests" error={errors.person?.message}>
          <div className="icon-wrapper max-sm:[&>svg:first-child]:hidden">
            <Icon name="user" size={16} />

            <select
              className="input-field max-sm:pr-10 max-sm:pl-4"
              {...describe("person", "res-person")}
              {...register("person")}
            >
              {personOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <Icon name="chevron-down" size={16} />
          </div>
        </Field>

        <Field id="res-time" label="Time" error={errors.time?.message}>
          <div className="icon-wrapper max-sm:[&>svg:first-child]:hidden">
            <Icon name="clock" size={16} />

            <select
              className="input-field max-sm:pr-10 max-sm:pl-4"
              {...describe("time", "res-time")}
              {...register("time")}
            >
              <option value="" disabled>
                Select time
              </option>

              {timeGroups.map((group) => (
                <optgroup key={group.label} label={group.label}>
                  {group.slots.map((slot) => (
                    <option key={slot.value} value={slot.value}>
                      {slot.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>

            <Icon name="chevron-down" size={16} />
          </div>
        </Field>
      </div>

      <p className="mb-5 t-small text-fg-muted">
        More than {MAX_GUESTS} guests?{" "}
        <a href={booking.href} className="link-inline">
          Call us on <span className="inline whitespace-nowrap">{booking.label}</span>
        </a>
        .
      </p>

      <Field
        id="res-message"
        label="Allergies or special requests"
        optional
        error={errors.message?.message}
      >
        <textarea
          autoComplete="off"
          className="input-field h-32 resize-none py-4"
          {...describe("message", "res-message")}
          {...register("message")}
        />
      </Field>

      {/* Spam trap: hidden from people and from screen readers (clipped to one pixel), there for bots to find and fill. */}
      <div aria-hidden="true" className="sr-only">
        <label>
          Leave this field empty
          <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
      </div>

      <FormStatus state={status} className="mb-5" />

      <Button
        type="submit"
        variant="secondary"
        disabled={isSubmitting}
        className="w-full max-w-full"
      >
        Book A Table
      </Button>

      <div className="mt-6 grid gap-2 text-center t-small text-fg-muted">
        <p>{reservationNotes.confirm}</p>
        <p>{reservationNotes.policy}</p>
        <p>{reservationNotes.walkIns}</p>
      </div>
    </form>
  );
}
