import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { events, privateDining, privateDiningEnquiryHref } from "@/data/events";
import { siteConfig } from "@/data/site";
import { restaurantNow } from "@/lib/date";

export function Events() {
  // One-off events hide themselves after their last day (the page is rebuilt every day: src/app/page.tsx).
  const today = restaurantNow(siteConfig.openingHours.timeZone).date;
  const upcoming = events.filter((event) => !event.endsOn || event.endsOn >= today);

  if (upcoming.length === 0) return null;

  return (
    <section id="events" className="section bg-surface-0" aria-labelledby="events-label">
      <div className="container-x sm:mx-auto sm:max-w-phone md:max-w-tablet lg:max-w-none xl:max-w-page">
        <p className="section-subtitle text-center" id="events-label">
          What&apos;s On
        </p>

        <h2 className="mb-4 text-center t-heading">Special Evenings</h2>

        <p className="mb-10 text-center sm:mx-auto sm:max-w-measure xl:mb-14">
          A few regular nights we look forward to all week. Book a table for any of them, or ask us
          about private dining for your own celebration.
        </p>

        <ul className="grid gap-8 md:grid-cols-[1fr_1fr] md:gap-10 lg:grid-cols-[repeat(3,1fr)]">
          {upcoming.map((event) => (
            <li
              key={event.id}
              className="md:odd:last:col-[1/3] md:odd:last:mx-auto md:odd:last:w-[calc(50%-20px)] lg:odd:last:col-auto lg:odd:last:w-full"
            >
              {/* Phones: a compact row (small photo, text beside it). From 768px: the photo above, the text below. */}
              <article className="group grid grid-cols-[11.2rem_1fr] items-center gap-5 text-left md:flex md:h-full md:flex-col md:text-center">
                <figure className="hover-shine relative z-raised aspect-[3/4] overflow-hidden bg-surface-3 md:mb-6 md:aspect-[4/3]">
                  <Image
                    src={event.image}
                    width={350}
                    height={450}
                    sizes="(min-width: 992px) 350px, (min-width: 768px) 50vw, 112px"
                    alt={event.imageAlt}
                    className="size-full object-cover trans-base group-hover:scale-105"
                  />
                </figure>

                <div className="md:flex md:flex-1 md:flex-col md:items-center">
                  <p className="mb-2 t-overline text-gold-400">{event.schedule}</p>

                  <h3 className="mb-2 t-card-title">{event.title}</h3>

                  {event.price && <p className="mb-3 t-small text-fg-body">{event.price}</p>}

                  <p className="mb-3 t-small text-fg-muted md:mx-auto md:max-w-measure">
                    {event.description}
                  </p>

                  <a
                    href="#reservation"
                    className="hover-underline inline-block py-2 t-label text-gold-400 trans-fast [--ls:var(--tracking-link)] after:bottom-1 hover:text-fg-strong md:mt-auto"
                  >
                    Reserve a table
                    <span className="sr-only"> for {event.title}</span>
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-12 text-center">
          <p className="mb-6 sm:mx-auto sm:max-w-measure">
            Planning a celebration? We host private dining for up to {privateDining.capacity}{" "}
            guests.
          </p>

          <Button href={privateDiningEnquiryHref} className="mx-auto">
            Private Dining Enquiry
          </Button>
        </div>
      </div>
    </section>
  );
}
