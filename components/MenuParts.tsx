import { SITE } from "@/lib/site";
import type { MenuItem } from "@/content/menu";
import { ProductArt } from "./ProductArt";
import { Icon } from "./ui";

export function MenuGrid({ items, narrow }: { items: MenuItem[]; narrow?: boolean }) {
  return (
    <ul className={`grid grid-cols-1 sm:grid-cols-2 ${narrow ? "xl:grid-cols-3" : "lg:grid-cols-3"} gap-space-md`}>
      {items.map((it) => (
        <li key={it.name} className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/50 flex flex-col overflow-hidden">
          <div className="bg-surface-container-low border-b border-outline-variant/40">
            <ProductArt art={it.art} name={it.name} className="w-full h-auto aspect-[5/4]" />
          </div>
          <div className="p-space-md flex flex-col gap-2 flex-1">
            <div className="flex items-start justify-between gap-space-sm">
              <h3 className="font-title-md text-title-md font-bold text-espresso-dark">{it.name}</h3>
              <span className="flex-shrink-0 font-label-sm text-label-sm uppercase tracking-widest text-secondary bg-banner-gold/25 border border-banner-gold/50 px-2 py-0.5 rounded-full">
                {it.tag}
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">{it.desc}</p>
            {(it.sizes || it.price) && (
              <dl className="mt-auto pt-2 flex flex-wrap gap-2">
                {(it.sizes ?? [{ size: "Each", price: it.price! }]).map((z) => (
                  <div key={z.size} className="flex items-baseline gap-1 bg-secondary-container/60 border border-secondary/15 rounded-lg px-2 py-1">
                    <dt className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">{z.size}</dt>
                    <dd className="font-label-lg text-label-lg font-bold text-secondary">{z.price}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function MenuNote() {
  return (
    <p className="text-center font-body-sm text-body-sm text-on-surface-variant mt-space-md">
      <Icon name="info" className="text-sm text-secondary align-middle mr-1" />
      Prices are before tax and may change. For items without a listed price, seasonal specials and today&apos;s bakes, ask at the counter or call{" "}
      <a className="text-primary font-bold" href={SITE.phoneHref}>
        {SITE.phone}
      </a>
      .
    </p>
  );
}
