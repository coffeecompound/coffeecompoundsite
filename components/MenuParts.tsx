import { SITE } from "@/lib/site";
import { DECAF_NOTE, ITEM_PAGES, MILKS, itemId, type MenuItem } from "@/content/menu";
import Link from "next/link";
import { MENU_PHOTOS } from "@/content/menu-photos";
import { ProductArt } from "./ProductArt";
import { Icon } from "./ui";
import MenuRailScroller from "./MenuRailScroller";

type CardOpts = { anchors?: boolean; eager?: boolean; illustrated?: boolean; className?: string };

/** One menu item: photo (or drawn illustration), name, tag, description, prices. */
export function MenuCard({ it, anchors, eager, illustrated, className = "" }: { it: MenuItem } & CardOpts) {
  return (
    <li
      id={anchors ? itemId(it.name) : undefined}
      className={`scroll-mt-3 bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/50 flex flex-col overflow-hidden ${className}`}
    >
      <div className="bg-white border-b border-outline-variant/40">
        {MENU_PHOTOS[it.name] && !illustrated ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`/assets/menu/${MENU_PHOTOS[it.name].file}`}
            alt={MENU_PHOTOS[it.name].alt}
            title={`${it.name} | The Coffee Compound`}
            width={640}
            height={640}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            className="w-full h-auto aspect-[5/4] object-contain"
          />
        ) : (
          <ProductArt art={it.art} name={it.name} className="w-full h-auto aspect-[5/4]" />
        )}
      </div>
      <div className="p-space-md flex flex-col gap-2 flex-1">
        <div className="flex items-start justify-between gap-space-sm">
          <h3 className="font-title-md text-title-md font-bold text-espresso-dark">{it.name}</h3>
          <span className="flex-shrink-0 font-label-sm text-label-sm uppercase tracking-widest text-secondary bg-banner-gold/25 border border-banner-gold/50 px-2 py-0.5 rounded-full">
            {it.tag}
          </span>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant">{it.desc}</p>
        {ITEM_PAGES[it.name] && (
          <Link className="font-label-md text-label-md font-bold text-primary hover:text-secondary" href={ITEM_PAGES[it.name]}>
            How we make it →
          </Link>
        )}
        {it.sizes || it.price ? (
          <dl className="mt-auto pt-2 flex flex-wrap gap-2">
            {(it.sizes ?? [{ size: "Each", price: it.price! }]).map((z) => (
              <div key={z.size} className="flex items-baseline gap-1 bg-secondary-container/60 border border-secondary/15 rounded-lg px-2 py-1">
                <dt className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">{z.size}</dt>
                <dd className="font-label-lg text-label-lg font-bold text-secondary">{z.price}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="mt-auto pt-2 font-label-md text-label-md text-on-surface-variant italic">Price: ask at the counter</p>
        )}
      </div>
    </li>
  );
}

/** `anchors` gives each card an id (e.g. #cafe-mocha). Set it only on the one list per page that has every item. */
export function MenuGrid({
  items,
  narrow,
  pair,
  eager,
  anchors,
  illustrated,
}: {
  items: MenuItem[];
  narrow?: boolean;
  pair?: boolean;
  eager?: boolean;
  anchors?: boolean;
  /** Show the drawn illustration instead of the product photo. */
  illustrated?: boolean;
}) {
  const wide = pair ? "max-w-3xl mx-auto" : narrow ? "xl:grid-cols-3" : "lg:grid-cols-3";
  return (
    <ul className={`grid grid-cols-1 sm:grid-cols-2 ${wide} gap-space-md`}>
      {items.map((it) => (
        <MenuCard key={it.name} it={it} eager={eager} anchors={anchors} illustrated={illustrated} />
      ))}
    </ul>
  );
}

/** A side-scrolling row of menu cards (swipe on phones, arrow buttons on larger screens). */
export function MenuRail({ items, label, anchors, center }: { items: MenuItem[]; label: string; anchors?: boolean; center?: boolean }) {
  return (
    <MenuRailScroller label={label} center={center}>
      {items.map((it) => (
        <MenuCard key={it.name} it={it} anchors={anchors} className="cc-rail-card no-reveal snap-start shrink-0 w-[62vw] max-w-[260px] sm:w-[270px] sm:max-w-none" />
      ))}
    </MenuRailScroller>
  );
}

export function MenuNote() {
  return (
    <p className="text-center font-body-sm text-body-sm text-on-surface-variant mt-space-md">
      <Icon name="info" className="text-sm text-secondary align-middle mr-1" />
      Prices are before tax and may change. For items without a listed price and seasonal items, ask at the counter or call{" "}
      <a className="text-primary font-bold" href={SITE.phoneHref}>
        {SITE.phone}
      </a>
      .
    </p>
  );
}

/** Milk choices and the decaf note, shown with the drink menus. Data lives in content/menu.ts (MILKS). */
export function DrinkOptions({ className = "" }: { className?: string }) {
  return (
    <aside
      aria-labelledby="drink-options-title"
      className={`bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/50 p-space-md flex flex-col gap-space-sm ${className}`}
    >
      <h2 id="drink-options-title" className="font-title-md text-title-md font-bold text-espresso-dark flex items-center gap-2">
        <Icon name="water_drop" className="text-secondary" />
        Milk &amp; Decaf Options
      </h2>
      <ul className="flex flex-wrap gap-2">
        {MILKS.map((m) => (
          <li
            key={m.name}
            className="inline-flex items-baseline gap-1 bg-secondary-container/60 border border-secondary/15 rounded-lg px-2 py-1 font-label-md text-label-md text-espresso-dark"
          >
            {m.name}
            {m.extra && <span className="font-bold text-secondary">{m.extra}</span>}
          </li>
        ))}
      </ul>
      <p className="font-body-sm text-body-sm text-on-surface-variant">
        Oat, almond and soy make any milk drink dairy-free (ask us to skip the whipped cream). {DECAF_NOTE}
      </p>
    </aside>
  );
}
