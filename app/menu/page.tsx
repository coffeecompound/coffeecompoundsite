import Image from "next/image";
import Link from "next/link";
import { DrinkOptions, MenuGrid, MenuNote } from "@/components/MenuParts";
import MenuAccordion from "@/components/MenuAccordion";
import { CONTAINER, FaqBlock, Icon, JsonLd, PageHero, VisitBand } from "@/components/ui";
import { FEATURED, MENU, menuSchema, type MenuItem } from "@/content/menu";
import { pageMeta, type Crumb } from "@/lib/seo";
import { IMG } from "@/lib/site";

const crumbs: Crumb[] = [
  { path: "/", label: "Home" },
  { path: "/menu/", label: "Menu" },
];

export const metadata = pageMeta({
  path: "/menu/",
  title: "Coffee Shop Menu & Prices in Downtown Ogden | The Coffee Compound",
  description:
    "Full menu with prices: frozen hot chocolate with scratch whipped cream, the chai chiller, fair trade espresso, Italian sodas, bagels and muffins in Ogden.",
  image: IMG.pastryCounter,
});

/** Lowest price in a section, e.g. "$2.25", for the drop-down summary. */
function fromPrice(items: MenuItem[]) {
  const all = items.flatMap((i) => (i.sizes ? i.sizes.map((z) => z.price) : i.price ? [i.price] : []));
  if (!all.length) return "";
  const min = Math.min(...all.map((p) => Number(p.replace(/[^0-9.]/g, ""))));
  return `$${min.toFixed(2)}`;
}

export default function MenuPage() {
  return (
    <>
      <JsonLd data={menuSchema(MENU, "/menu/")} />
      <PageHero
        label="Menu & Prices"
        h1="Our Menu"
        tagline="Coffee, Frozen Drinks, Bagels & Muffins in Downtown Ogden"
        sub="Served inside our Grant Avenue cafe and through the drive-thru."
        crumbs={crumbs}
      />
      <section className="w-full bg-cream-bg pb-space-lg" aria-labelledby="known-for">
        <div className={CONTAINER}>
          <div className="max-w-6xl mx-auto bg-secondary-dark text-surface-container-lowest rounded-xl shadow-xl border-2 border-secondary p-space-lg flex flex-col gap-space-md">
            <div className="text-center">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-banner-gold font-bold">Signature Drinks</span>
              <h2 id="known-for" className="font-headline-lg text-headline-lg font-bold">What We&apos;re Known For</h2>
              <p className="font-body-md text-body-md text-surface-container-low mt-1 max-w-2xl mx-auto">
                Our whipped cream is whipped from scratch in the shop, never pre-made or from a can, and it tops every drink that gets it.
              </p>
            </div>
            <div className="text-on-surface">
              <MenuGrid items={FEATURED} pair={FEATURED.length === 2} />
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-cream-bg pb-space-xl">
        <div className={CONTAINER}>
          <DrinkOptions className="max-w-4xl mx-auto mb-gutter-lg" />
          {/* Each section is a drop-down; opening one closes the others (name="menu-section"). Every item is still in
              the HTML for search engines, and links to /menu/#section or /menu/#item open the right one. */}
          <div className="max-w-6xl mx-auto flex flex-col gap-space-md">
            {MENU.map((s) => (
              <details key={s.slug} id={s.slug} name="menu-section" className="group scroll-mt-28">
                <summary className="cc-summary list-none cursor-pointer flex items-center gap-space-md p-space-sm sm:p-space-md bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/50 hover:border-secondary/40 hover:shadow-md transition-all">
                  <Image alt="" className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover flex-shrink-0 bg-white" src={s.img} width={160} height={160} />
                  <span className="flex-1 min-w-0">
                    <span className="block font-headline-sm text-headline-sm text-espresso-dark font-bold">{s.name}</span>
                    <span className="block font-label-md text-label-md text-on-surface-variant mt-0.5">
                      {s.items.length} items{fromPrice(s.items) && <> &middot; from {fromPrice(s.items)}</>}
                    </span>
                  </span>
                  <span className="w-10 h-10 rounded-full bg-secondary/10 text-secondary flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-open:rotate-180">
                    <Icon name="expand_more" className="text-2xl" />
                  </span>
                </summary>
                <div className="pt-space-md pb-space-sm">
                  <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl mb-space-md">{s.intro}</p>
                  <MenuGrid items={s.items} anchors />
                  {s.slug === "frozen-drinks" && (
                    <div className="text-center mt-space-md">
                      <Link className="inline-flex items-center gap-2 text-primary hover:text-secondary font-label-md text-label-md font-bold" href="/menu/frozen-hot-chocolate/">
                        How we make our frozen hot chocolate
                        <Icon name="arrow_forward" className="text-sm" />
                      </Link>
                    </div>
                  )}
                </div>
              </details>
            ))}
          </div>
          <MenuAccordion />
        </div>
      </section>
      <section className="w-full bg-cream-bg pb-space-xl">
        <MenuNote />
      </section>
      {/* Frozen-drink questions live on the frozen hot chocolate page. */}
      <FaqBlock items={MENU.filter((s) => s.slug !== "frozen-drinks").flatMap((s) => s.faqs)} label="Menu Questions" bg="bg-surface-container" />
      <VisitBand heading="Order Inside or at the Drive-Thru" />
    </>
  );
}
