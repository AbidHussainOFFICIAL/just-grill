import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { MenuCategoryLink } from "@/components/ui/MenuCategoryLink";
import { services } from "@/data/services";

// The decorative pattern behind each photo flips when the card is hovered or focused.
const patternBehind =
  "before:absolute before:top-0 before:left-1/2 before:z-behind before:h-full before:w-35 before:bg-[url('/images/img-pattern.svg')] before:bg-cover before:bg-center before:bg-repeat before:will-change-transform before:[transform:translateX(-50%)] before:trans-base before:delay-0 group-hover/card:before:delay-300 group-hover/card:before:[transform:rotateY(0.5turn)_translateX(50%)] group-focus-within/card:before:delay-300 group-focus-within/card:before:[transform:rotateY(0.5turn)_translateX(50%)]";

export function Service() {
  return (
    <section className="section bg-surface-0 text-center" aria-label="service">
      <div className="container-x sm:mx-auto sm:max-w-phone md:max-w-tablet lg:max-w-none xl:max-w-page">
        <p className="section-subtitle">Flavors For Royalty</p>

        <h2 className="t-heading mb-4">We Offer Top Notch</h2>

        <p className="mb-10 sm:mx-auto sm:max-w-measure xl:mb-18">
          From a slow breakfast to late-night cocktails, everything is cooked to order from
          ingredients we know by name. Choose a category to see what is on the menu.
        </p>

        <ul className="grid gap-6 md:grid-cols-[1fr_1fr] md:gap-10 lg:grid-cols-[repeat(3,1fr)] xl:gap-40">
          {services.map((service) => (
            <li
              key={service.id}
              className="md:last:col-[1/3] md:last:mx-auto md:last:w-[calc(50%-20px)] lg:last:col-auto lg:last:w-full xl:odd:-translate-y-40"
            >
              {/* Phones: a compact row (small photo, text beside it) instead of three tall photos. From 768px: the tall centred card. */}
              <div className="group/card grid grid-cols-[11.2rem_1fr] items-center gap-5 overflow-hidden text-left md:block md:text-center">
                {/* The photo and the "View Menu" text are for pointer users. Keyboard and screen-reader
                    users get the one link in the title, so each card is a single stop. */}
                <MenuCategoryLink
                  category={service.category}
                  aria-hidden
                  tabIndex={-1}
                  className={`hover-shine relative z-raised md:mb-6 md:py-8 max-md:before:hidden ${patternBehind}`}
                >
                  <figure className="aspect-[285/336] overflow-hidden bg-surface-3 trans-base group-hover/card:scale-105 group-focus-within/card:scale-105">
                    <Image
                      src={service.image}
                      width={285}
                      height={336}
                      sizes="285px"
                      alt=""
                      className="size-full object-cover"
                    />
                  </figure>
                </MenuCategoryLink>

                <div>
                  <h3 className="t-card-title mb-2">
                    <MenuCategoryLink
                      category={service.category}
                      aria-label={`View the ${service.title.toLowerCase()} menu`}
                    >
                      {service.title}
                    </MenuCategoryLink>
                  </h3>

                  <p className="t-small mb-3 flex items-center justify-start gap-inline-sm text-fg-muted md:justify-center">
                    <Icon name="clock" size={16} />
                    {service.hours}
                  </p>

                  <MenuCategoryLink
                    category={service.category}
                    aria-hidden
                    tabIndex={-1}
                    className="hover-underline t-label pb-1 text-gold-400 [--ls:var(--tracking-link)] trans-fast hover:text-fg-strong md:mx-auto"
                  >
                    View Menu
                  </MenuCategoryLink>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <Image
          src="/images/shape-1.png"
          width={246}
          height={412}
          alt=""
          className="absolute bottom-0 left-0 z-behind hidden max-w-max animate-move lg:block"
        />
        <Image
          src="/images/shape-2.png"
          width={343}
          height={345}
          alt=""
          className="absolute top-0 right-0 z-behind hidden max-w-max animate-move lg:block"
        />
      </div>
    </section>
  );
}
