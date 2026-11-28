"use client";

import Image from "next/image";
import { about } from "@/data/about";
import { useParallax } from "@/hooks/useParallax";
import { AboutBadge } from "./AboutBadge";

/**
 * Client component because the two images follow the mouse (parallax).
 * Phones: a wide 4:3 photo with a small chef photo and a 112px seal. Tablets: the same
 * composition at its natural size (570px) and centred. From 992px: the full composition beside the text.
 */
export function AboutBanner() {
  const bannerRef = useParallax<HTMLImageElement>(1);
  const smallImageRef = useParallax<HTMLDivElement>(1.75);

  return (
    <figure className="relative mx-auto mb-12 w-full max-w-[57rem] sm:mb-30 lg:mx-0 lg:max-w-none">
      <Image
        ref={bannerRef}
        src={about.banner.src}
        width={570}
        height={570}
        sizes="(min-width: 992px) 40vw, (min-width: 575px) 570px, 100vw"
        alt={about.banner.alt}
        className="aspect-[4/3] w-full object-cover pl-6 sm:aspect-square sm:pl-24"
      />

      <div
        ref={smallImageRef}
        className="absolute -bottom-10 left-0 z-raised w-32 py-6 before:absolute before:inset-y-0 before:left-1/2 before:z-behind before:w-28 before:-translate-x-1/2 before:bg-[url('/images/img-pattern.svg')] before:bg-repeat sm:-bottom-30 sm:w-71 sm:py-12 sm:before:w-35"
      >
        <Image
          src={about.small.src}
          width={285}
          height={285}
          sizes="(min-width: 575px) 285px, 128px"
          alt={about.small.alt}
          className="w-full"
        />
      </div>

      <AboutBadge className="absolute -top-10 right-0 z-raised sm:-top-16" />
    </figure>
  );
}
