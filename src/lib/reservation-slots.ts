import { formatTime } from "@/lib/hours";

/** Table times are offered every 30 minutes, up to 30 minutes before the kitchen closes. */
export const SLOT_STEP_MINUTES = 30;
export const LAST_SEATING_BEFORE_CLOSE = 30;

export interface ServiceWindow {
  /** 24-hour "HH:MM" */
  open: string;
  close: string;
}

export interface TimeSlot {
  /** 24-hour "HH:MM", the value that is submitted */
  value: string;
  /** "7:00 pm", what the guest sees */
  label: string;
}

export function timeToMinutes(time: string): number {
  const [hours = 0, minutes = 0] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

const minutesToTime = (total: number) =>
  `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;

/** Every bookable time in one service window. */
export function buildSlots(window: ServiceWindow): TimeSlot[] {
  const slots: TimeSlot[] = [];
  const last = timeToMinutes(window.close) - LAST_SEATING_BEFORE_CLOSE;

  for (let minutes = timeToMinutes(window.open); minutes <= last; minutes += SLOT_STEP_MINUTES) {
    const value = minutesToTime(minutes);
    slots.push({ value, label: formatTime(value) });
  }

  return slots;
}
