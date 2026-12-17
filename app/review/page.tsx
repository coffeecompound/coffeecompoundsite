import { CONTAINER, Pill, PrimaryButton } from "@/components/ui";
import { SITE } from "@/lib/site";

// Short link for QR codes, cup sleeves, receipts and the drive-thru window: thecoffeecompound.com/review/
// It forwards to SITE.reviewUrl, so the printed link never has to change. Kept out of the sitemap and search results.
export const metadata = { title: "Leave Us a Google Review", robots: { index: false } };

export default function ReviewRedirect() {
  return (
    <section className="w-full bg-cream-bg py-space-xl">
      <meta httpEquiv="refresh" content={`1;url=${SITE.reviewUrl}`} />
      <div className={`${CONTAINER} flex flex-col items-center text-center`}>
        <Pill>Thank You</Pill>
        <h1 className="font-display-lg text-[34px] leading-[42px] sm:text-display-lg text-espresso-dark font-bold tracking-tight">
          Loved Your Cup?
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant mt-2 max-w-xl">
          A quick Google review helps other Ogden coffee lovers find us. Taking you to Google now…
        </p>
        <div className="mt-space-md">
          <PrimaryButton href={SITE.reviewUrl} icon="star" external>
            Write a Google Review
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
}
