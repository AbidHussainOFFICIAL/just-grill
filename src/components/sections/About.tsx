import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { about } from "@/data/about";
import { siteConfig } from "@/data/site";
import { AboutBanner } from "./AboutBanner";

export function About() {
  const { story } = siteConfig.phones;

  return (
    <section
      className="section text-center xl:pt-40 xl:pb-24"
      aria-labelledby="about-label"
      id="about"
    >
      <div className="container-x grid gap-30 sm:gap-20 lg:grid-cols-[0.7fr_1fr] lg:gap-8">
        <div className="2xl:pr-24">
          <p className="section-subtitle" id="about-label">
            {about.subtitle}
          </p>

          <h2 className="t-heading">{about.title}</h2>

          <p className="mt-4 mb-8 sm:mx-auto sm:max-w-measure">{about.text}</p>

          <figure className="mb-8 sm:mx-auto sm:max-w-measure">
            <blockquote className="t-lead text-fg-strong">
              &ldquo;{about.quote.text}&rdquo;
            </blockquote>

            <figcaption className="mt-3 t-label text-gold-400 [--ls:var(--tracking-link)]">
              {about.quote.author}
            </figcaption>
          </figure>

          <div className="t-label">{about.phoneLabel}</div>

          <a
            href={story.href}
            className="hover-underline mx-auto t-figure text-gold-400 after:-bottom-inline-xs"
          >
            {story.label}
          </a>

          <Button href={about.cta.href} className="mx-auto mt-6">
            {about.cta.label}
          </Button>
        </div>

        <AboutBanner />

        <Image
          src="/images/shape-3.png"
          width={197}
          height={194}
          alt=""
          className="absolute z-behind hidden max-w-max 2xl:top-[46%] 2xl:left-0 2xl:block"
        />
      </div>
    </section>
  );
}
