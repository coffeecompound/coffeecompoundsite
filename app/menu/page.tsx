import Image from "next/image";
import Link from "next/link";
import { DrinkOptions, MenuNote, MenuRail } from "@/components/MenuParts";
import MenuHash from "@/components/MenuHash";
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
              <MenuRail items={FEATURED} label="Signature drinks" center />
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-cream-bg pb-space-xl">
        <div className={CONTAINER}>
          <DrinkOptions className="max-w-4xl mx-auto mb-gutter-lg" />
          {/* Each section is a titled, side-scrolling row of products. Every item stays in the HTML for search engines,
              and links to /menu/#section or /menu/#item scroll straight to it. */}
          <div className="flex flex-col gap-space-lg">
            {MENU.map((s) => (
              <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-title`} className="cc-menu-band scroll-mt-28 rounded-2xl bg-surface-container/70 border border-outline-variant/40 py-space-md sm:py-space-lg">
                <div className="px-space-md sm:px-space-lg flex items-end justify-between gap-space-md">
                  <div className="min-w-0">
                    <h2 id={`${s.slug}-title`} className="font-headline-lg text-headline-lg text-secondary font-bold leading-tight">{s.short}</h2>
                    <p className="font-label-md text-label-md text-on-surface-variant mt-1">
                      {s.items.length} items{fromPrice(s.items) && <> &middot; from {fromPrice(s.items)}</>}
                    </p>
                  </div>
                  {s.slug === "frozen-drinks" && (
                    <Link className="hidden sm:inline-flex items-center gap-1 text-primary hover:text-secondary font-label-md text-label-md font-bold underline underline-offset-4 flex-shrink-0" href="/menu/frozen-hot-chocolate/">
                      How we make it
                      <Icon name="arrow_forward" className="text-sm" />
                    </Link>
                  )}
                </div>
                <p className="px-space-md sm:px-space-lg font-body-sm text-body-sm text-on-surface-variant max-w-3xl mt-space-xs">{s.intro}</p>
                <MenuRail items={s.items} label={s.short} anchors />
              </section>
            ))}
          </div>
          <MenuHash />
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
