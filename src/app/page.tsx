import { About } from "@/components/sections/About";
import { Chefs } from "@/components/sections/Chefs";
import { Events } from "@/components/sections/Events";
import { Features } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";
import { Menu } from "@/components/sections/Menu";
import { Reservation } from "@/components/sections/Reservation";
import { Service } from "@/components/sections/Service";
import { SpecialDish } from "@/components/sections/SpecialDish";
import { Testimonial } from "@/components/sections/Testimonial";

/** Rebuild the page once a day, so one-off events (Events.tsx) disappear after their last day. */
export const revalidate = 86400;

export default function HomePage() {
  return (
    <main id="main">
      <article>
        <Hero />
        <Service />
        <About />
        <SpecialDish />
        <Menu />
        <Chefs />
        <Testimonial />
        <Reservation />
        <Features />
        <Events />
      </article>
    </main>
  );
}
