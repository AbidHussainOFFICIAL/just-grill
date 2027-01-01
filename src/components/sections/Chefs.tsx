import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { MenuItemLink } from "@/components/ui/MenuItemLink";
import { chefs } from "@/data/chefs";
import { menuItems } from "@/data/menu";

const initialsOf = (name: string) =>
  name
    .split(" ")
    .map((word) => word[0])
    .join("");

export function Chefs() {
  return (
    <section id="chefs" className="section bg-surface-0 text-center" aria-labelledby="chefs-label">
      <div className="container-x sm:mx-auto sm:max-w-phone md:max-w-tablet lg:max-w-none xl:max-w-page">
        <p className="section-subtitle" id="chefs-label">
          The Kitchen Team
        </p>

        <h2 className="mb-4 t-heading">Our Master Chefs</h2>

        <p className="mb-10 sm:mx-auto sm:max-w-measure xl:mb-18">
          The kitchen is small on purpose: three cooks, one open fire and a short menu that follows
          the seasons. Meet the people behind it, and the dish each of them would cook for you.
        </p>

        <ul className="grid gap-8 md:grid-cols-[1fr_1fr] md:gap-10 lg:grid-cols-[repeat(3,1fr)]">
          {chefs.map((chef) => {
            const signature = menuItems.find((item) => item.id === chef.signatureId);

            return (
              <li
                key={chef.id}
                className="md:last:col-[1/3] md:last:mx-auto md:last:w-[calc(50%-20px)] lg:last:col-auto lg:last:w-full"
              >
                {/* Phones: a compact row (small portrait, text beside it). From 768px: the tall centred card. */}
                <article className="group grid grid-cols-[11.2rem_1fr] items-center gap-5 text-left md:block md:text-center">
                  {/* Portrait, or a dark panel with the chef's initials until a photo is added in src/data/chefs.ts */}
                  <figure className="hover-shine relative z-raised aspect-[3/4] overflow-hidden bg-surface-2 md:mb-6">
                    {chef.image ? (
                      <Image
                        src={chef.image}
                        width={350}
                        height={467}
                        sizes="(min-width: 992px) 350px, (min-width: 768px) 50vw, 112px"
                        alt={`Portrait of ${chef.name}`}
                        className="size-full object-cover trans-base group-hover:scale-105"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="relative grid size-full place-items-center bg-surface-2 trans-base group-hover:scale-105 before:absolute before:inset-0 before:bg-[url('/images/img-pattern.svg')] before:opacity-[0.12] after:pointer-events-none after:absolute after:inset-2 after:border after:border-gold-400/30 md:after:inset-3"
                      >
                        <span className="relative t-display text-gold-400">
                          {initialsOf(chef.name)}
                        </span>
                      </div>
                    )}
                  </figure>

                  {/* One block for all the text, so on phones it sits in the second column beside the portrait. */}
                  <div>
                    <p className="mb-2 t-label text-gold-400 [--ls:var(--tracking-link)]">
                      {chef.role}
                    </p>

                    <h3 className="mb-2 t-card-title">{chef.name}</h3>

                    <p className="mb-3 t-small text-fg-muted">{chef.background}</p>

                    <p className="mb-4 max-w-measure t-small text-fg-body md:mx-auto">{chef.bio}</p>

                    {signature && (
                      <p className="flex items-center justify-start gap-inline-sm t-small md:justify-center">
                        <Icon name="utensils" size={16} className="shrink-0 text-gold-400" />
                        <span>
                          <span className="inline text-fg-muted">Signature:</span>{" "}
                          <MenuItemLink item={signature} className="link-inline">
                            {signature.title}
                          </MenuItemLink>
                        </span>
                      </p>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
