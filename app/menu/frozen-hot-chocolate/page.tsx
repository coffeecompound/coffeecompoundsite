import Link from "next/link";
import { MenuGrid } from "@/components/MenuParts";
import { CONTAINER, FaqBlock, Icon, JsonLd, PageHero, PrimaryButton, SecondaryButton, SectionHeader, VisitBand } from "@/components/ui";
import { MENU, itemUrl } from "@/content/menu";
import { MENU_PHOTOS } from "@/content/menu-photos";
import { pageMeta, type Crumb } from "@/lib/seo";
import { SITE } from "@/lib/site";

// The one menu item with its own page: it targets "frozen hot chocolate Ogden". Everything else lives on /menu/.
// /menu/frozen-drinks/ and /menu/hot-chocolate/ 301 here (public/_redirects).
const NAME = "Frozen Hot Chocolate";
const FROZEN = MENU.find((s) => s.slug === "frozen-drinks")!;
const ITEM = FROZEN.items.find((i) => i.name === NAME)!;
const OTHERS = FROZEN.items.filter((i) => i.name !== NAME);
const PHOTO = MENU_PHOTOS[NAME];

const crumbs: Crumb[] = [
  { path: "/", label: "Home" },
  { path: "/menu/", label: "Menu" },
  { path: "/menu/frozen-hot-chocolate/", label: NAME },
];

export const metadata = pageMeta({
  path: "/menu/frozen-hot-chocolate/",
  title: "Frozen Hot Chocolate in Ogden, UT | The Coffee Compound",
  description:
    "Frozen hot chocolate made with house-made chocolate and scratch whipped cream. 16, 20 or 24 oz at 2417 Grant Ave, Ogden, inside or at the drive-thru.",
  image: PHOTO ? `/assets/menu/${PHOTO.file}` : undefined,
});

const PAIRS = ["Double Chocolate Muffin", "Banana Nut Muffin", "Blueberry Muffin"];
// Plain (hot) hot chocolate isn't on the menu yet (see OWNER_TODO.md). The link appears once an item with this name is added.
const HOT = MENU.flatMap((s) => s.items).find((i) => i.name === "Hot Chocolate");

export default function FrozenHotChocolatePage() {
  const product = {
    "@context": "https://schema.org",
    "@type": "MenuItem",
    name: NAME,
    description: ITEM.desc,
    url: `${SITE.url}/menu/frozen-hot-chocolate/`,
    ...(PHOTO && { image: `${SITE.url}/assets/menu/${PHOTO.file}` }),
    offers: (ITEM.sizes ?? []).map((z) => ({ "@type": "Offer", name: z.size, price: z.price.replace(/[^0-9.]/g, ""), priceCurrency: "USD" })),
  };
  return (
    <>
      <JsonLd data={product} />
      <PageHero
        label="Our Signature Drink"
        h1="Frozen Hot Chocolate in Ogden"
        tagline="Homemade chocolate. Scratch whipped cream."
        sub="Our signature drink, made on Grant Avenue in downtown Ogden and served inside or through the drive-thru window."
        crumbs={crumbs}
        ctas={false}
      />
      <section className="w-full bg-cream-bg pb-space-xl">
        <div className={CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center max-w-6xl mx-auto">
            <div className="lg:col-span-5 bg-white rounded-xl shadow-md border border-outline-variant/50 overflow-hidden">
              {PHOTO && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`/assets/menu/${PHOTO.file}`} alt={PHOTO.alt} width={640} height={640} className="w-full h-auto" fetchPriority="high" />
              )}
            </div>
            <div className="lg:col-span-7 flex flex-col gap-space-md">
              <h2 className="font-headline-lg text-headline-lg text-secondary font-bold">How We Make It</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                It starts with chocolate we make in house. We blend it with ice until it&apos;s icy, thick and smooth, then
                crown every cup with whipped cream we whip from scratch right here in the shop. No pre-made cream and nothing from a can, ever.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                There&apos;s no coffee in it, which makes it the go-to for kids and for grown-ups who skip the espresso. Want a little kick? Order the{" "}
                <Link className="text-primary font-bold hover:text-secondary" href={itemUrl("Frozen Mocha")}>
                  Frozen Mocha
                </Link>
                , the same idea with a shot of espresso blended in. Not a chocolate fan? Our{" "}
                <Link className="text-primary font-bold hover:text-secondary" href={itemUrl("Chai Chiller")}>
                  Chai Chiller
                </Link>{" "}
                is the other drink regulars order all year.
                {HOT && (
                  <>
                    {" "}
                    Prefer it hot? Order our{" "}
                    <Link className="text-primary font-bold hover:text-secondary" href={itemUrl(HOT.name)}>
                      Hot Chocolate
                    </Link>
                    .
                  </>
                )}
              </p>
              <dl className="flex flex-wrap gap-2" aria-label="Prices">
                {(ITEM.sizes ?? []).map((z) => (
                  <div key={z.size} className="flex items-baseline gap-1 bg-secondary-container/60 border border-secondary/15 rounded-lg px-3 py-1.5">
                    <dt className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">{z.size}</dt>
                    <dd className="font-title-md text-title-md font-bold text-secondary">{z.price}</dd>
                  </div>
                ))}
              </dl>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Prices before tax. Ask us to leave off the whipped cream if you like.</p>
              <div className="flex flex-wrap gap-space-md">
                <PrimaryButton href={SITE.phoneHref} icon="call">
                  Call Ahead
                </PrimaryButton>
                <SecondaryButton href="/drive-thru/" icon="directions_car">
                  Get It at the Drive-Thru
                </SecondaryButton>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-surface-container py-space-xl border-y border-outline-variant/50">
        <div className={CONTAINER}>
          <SectionHeader
            label="Our Suggestion"
            title="Goes Great with a Muffin"
            sub="Just a tip from behind the counter: these go great with chocolate. Muffins are $2.25 each."
          />
          <ul className="flex flex-wrap justify-center gap-space-md">
            {PAIRS.map((p) => (
              <li key={p}>
                <Link
                  className="inline-flex items-center gap-2 px-space-md py-2.5 rounded-lg bg-surface-container-lowest text-secondary border border-secondary/20 font-label-lg text-label-lg hover:bg-secondary hover:text-white transition-colors"
                  href={itemUrl(p)}
                >
                  <Icon name="bakery_dining" className="text-primary" />
                  {p}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="w-full bg-cream-bg py-space-xl">
        <div className={CONTAINER}>
          <SectionHeader label="Frozen Drinks" title="MORE FROM THE BLENDER" />
          <div className="max-w-6xl mx-auto">
            <MenuGrid items={OTHERS} />
            <p className="text-center mt-space-md">
              <Link className="inline-flex items-center gap-2 text-primary hover:text-secondary font-label-md text-label-md font-bold" href="/menu/">
                See the full menu with prices
                <Icon name="arrow_forward" className="text-sm" />
              </Link>
            </p>
          </div>
        </div>
      </section>
      <FaqBlock items={FROZEN.faqs} label="Frozen Hot Chocolate Questions" bg="bg-surface-container" />
      <VisitBand heading="Grab One on Grant Avenue" />
    </>
  );
}
