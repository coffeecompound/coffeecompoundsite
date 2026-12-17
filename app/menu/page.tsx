import Image from "next/image";
import Link from "next/link";
import { DrinkOptions, MenuGrid, MenuNote } from "@/components/MenuParts";
import { CONTAINER, FaqBlock, Icon, JsonLd, PageHero, SectionHeader, VisitBand } from "@/components/ui";
import { FEATURED, MENU, menuSchema } from "@/content/menu";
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

export default function MenuPage() {
  return (
    <>
      <JsonLd data={menuSchema(MENU, "/menu/")} />
      <PageHero
        label="Handcrafted Espresso & Daily Specials"
        h1="Our Menu"
        tagline="Coffee, Cocoa & Fresh Bakes in Downtown Ogden"
        sub="Every item and price, served inside our Grant Avenue cafe and through the drive-thru."
        crumbs={crumbs}
      />
      <section className="w-full bg-cream-bg pb-space-lg" aria-labelledby="known-for">
        <div className={CONTAINER}>
          <div className="max-w-6xl mx-auto bg-secondary-dark text-surface-container-lowest rounded-xl shadow-xl border-2 border-secondary p-space-lg flex flex-col gap-space-md">
            <div className="text-center">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-banner-gold font-bold">Start Here</span>
              <h2 id="known-for" className="font-headline-lg text-headline-lg font-bold">What We&apos;re Known For</h2>
              <p className="font-body-md text-body-md text-surface-container-low mt-1 max-w-2xl mx-auto">
                Our whipped cream is whipped from scratch in the shop, never pre-made or from a can, and it tops every drink that gets it.
              </p>
            </div>
            <div className="text-on-surface">
              <MenuGrid items={FEATURED} pair={FEATURED.length === 2} eager />
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-cream-bg pb-space-lg">
        <div className={CONTAINER}>
          <nav aria-label="Menu sections" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {MENU.map((s) => (
              <a key={s.slug} className="relative group rounded-xl overflow-hidden shadow-md border-2 border-secondary/20 block" href={`#${s.slug}`}>
                <Image alt="" className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105" src={s.img} width={400} height={192} />
                <span className="absolute inset-0 bg-gradient-to-t from-secondary-dark/90 via-secondary-dark/30 to-transparent flex flex-col justify-end p-space-md">
                  <span className="text-banner-gold font-label-sm text-label-sm uppercase tracking-widest font-bold">{s.items.length} items</span>
                  <span className="text-surface-container-lowest font-headline-sm text-headline-sm font-bold">{s.short}</span>
                </span>
              </a>
            ))}
          </nav>
          <DrinkOptions className="mt-gutter-lg max-w-4xl mx-auto" />
        </div>
      </section>
      {MENU.map((s, i) => (
        <section
          key={s.slug}
          id={s.slug}
          className={`scroll-mt-20 w-full ${i % 2 === 0 ? "bg-surface-container border-y border-outline-variant/50" : "bg-cream-bg"} py-space-xl`}
        >
          <div className={CONTAINER}>
            <SectionHeader label={s.short} title={s.name.toUpperCase()} sub={s.intro} />
            <div className="max-w-6xl mx-auto">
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
          </div>
        </section>
      ))}
      <section className="w-full bg-cream-bg pb-space-xl">
        <MenuNote />
      </section>
      {/* Frozen-drink questions live on the frozen hot chocolate page. */}
      <FaqBlock items={MENU.filter((s) => s.slug !== "frozen-drinks").flatMap((s) => s.faqs)} label="Menu Questions" bg="bg-surface-container" />
      <VisitBand heading="Order Inside or at the Drive-Thru" />
    </>
  );
}
