import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { specialDish } from "@/data/special-dish";
import { formatPrice } from "@/lib/format";

export function SpecialDish() {
  return (
    <section
      className="text-center lg:grid lg:grid-cols-[1fr_1fr] lg:text-left 2xl:relative"
      aria-labelledby="dish-label"
    >
      <div>
        <Image
          src={specialDish.image}
          width={940}
          height={900}
          sizes="(min-width: 992px) 50vw, 100vw"
          alt={specialDish.imageAlt}
          className="aspect-[4/3] w-full object-cover sm:aspect-[16/9] lg:aspect-auto lg:size-full"
        />
      </div>

      {/* From 992px the text block is centred vertically next to the photo (no fixed padding). */}
      <div className="bg-surface-0 py-section lg:flex lg:flex-col lg:justify-center lg:pr-6 lg:pl-12 xl:pr-0 xl:pl-30">
        <div className="container-x lg:relative xl:mx-0 xl:max-w-narrow">
          <Image
            src="/images/badge-1.png"
            width={28}
            height={41}
            alt=""
            className="mx-auto mb-3 lg:absolute lg:top-3 lg:-left-10 lg:animate-move"
          />

          {/* From 992px the text is left-aligned, so the ornament under the label is too. */}
          <p className="section-subtitle lg:[--ornament-mx:0px]" id="dish-label">
            Special Dish
          </p>

          <h2 className="t-heading">{specialDish.title}</h2>

          <p className="mt-4 mb-6">{specialDish.text}</p>

          {/* Phones: the price on its own line, then the two labels. From 575px: all on one row. */}
          <div className="mb-4 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-5 lg:justify-start">
            <span className="t-figure text-gold-400 tabular-nums">
              {formatPrice(specialDish.price)}
            </span>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="bg-gold-400 px-3 py-1 t-label text-surface-0">
                {specialDish.tag}
              </span>
              <span className="border border-line-ui px-3 py-1 t-label text-fg-body">
                {specialDish.dietary}
              </span>
            </div>
          </div>

          <p className="mb-10 flex items-center justify-center gap-inline-sm t-small text-fg-muted lg:justify-start">
            <Icon name="clock" size={16} />
            {specialDish.availability}
          </p>

          <Button href="#reservation" className="mx-auto lg:mx-0">
            Reserve A Table
          </Button>
        </div>
      </div>

      <Image
        src="/images/shape-4.png"
        width={179}
        height={359}
        alt=""
        className="absolute z-behind hidden max-w-max 2xl:top-[45%] 2xl:right-0 2xl:z-raised 2xl:block"
      />
      <Image
        src="/images/shape-9.png"
        width={351}
        height={462}
        alt=""
        className="absolute z-behind hidden max-w-max 2xl:right-0 2xl:bottom-0 2xl:z-raised 2xl:block 2xl:w-max 2xl:translate-y-1/2"
      />
    </section>
  );
}
