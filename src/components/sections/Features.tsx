import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { features } from "@/data/features";

export function Features() {
  return (
    <section className="section text-center 2xl:overflow-visible" aria-labelledby="features-label">
      <div className="container-x">
        <p className="section-subtitle" id="features-label">
          Why Choose Us
        </p>

        <h2 className="mb-10 t-heading">Our Strength</h2>

        {/* Phones: two by two (one column under 375px) instead of four tall cards. From 768px: two columns; from 1200px: four. */}
        <ul className="grid grid-cols-2 gap-4 max-[374px]:grid-cols-1 md:gap-10 xl:grid-cols-[repeat(4,1fr)]">
          {features.map((feature) => (
            <li key={feature.id} className="group bg-surface-1 even:bg-surface-0">
              <div className="flex h-full flex-col items-center px-4 pt-6 pb-4 md:px-5 md:pt-8 md:pb-6">
                {/* Category icon: brand gold; flips on hover like the original */}
                <div className="mx-auto w-max text-gold-400 trans-base group-hover:[transform:scale(-1)_rotate(180deg)]">
                  <Icon name={feature.icon} size={48} className="size-10 md:size-12" />
                </div>

                <h3 className="my-4 t-item-title md:my-5">{feature.title}</h3>

                <p className="mb-3 t-small text-fg-muted">{feature.text}</p>

                {/* Each reason points to its proof. */}
                <a
                  href={feature.href}
                  {...(feature.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="hover-underline mt-auto inline-block py-2 t-label text-gold-400 trans-fast [--ls:var(--tracking-link)] after:bottom-1 hover:text-fg-strong"
                >
                  {feature.linkLabel}

                  {feature.external && (
                    <>
                      <Icon
                        name="external-link"
                        size={16}
                        className="ml-1 inline-block align-[-2px]"
                      />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </>
                  )}
                </a>
              </div>
            </li>
          ))}
        </ul>

        <Image
          src="/images/shape-7.png"
          width={208}
          height={178}
          alt=""
          className="absolute z-behind hidden max-w-max 2xl:top-[-100px] 2xl:right-0 2xl:block"
        />
        <Image
          src="/images/shape-8.png"
          width={120}
          height={115}
          alt=""
          className="absolute z-behind hidden max-w-max 2xl:bottom-20 2xl:left-0 2xl:block"
        />
      </div>
    </section>
  );
}
