import { Card, CONTAINER, FaqBlock, Icon, PageHero, PrimaryButton, SecondaryButton, SectionHeader, VisitBand } from "@/components/ui";
import { pageMeta, type Crumb, type Faq } from "@/lib/seo";
import { IMG, SITE } from "@/lib/site";

// Targets "conference room / meeting room downtown Ogden". Only facts the owners have confirmed go here:
// add capacity, price and equipment (TV, whiteboard) once they're known.
const crumbs: Crumb[] = [
  { path: "/", label: "Home" },
  { path: "/conference-room/", label: "Conference Room" },
];

export const metadata = pageMeta({
  path: "/conference-room/",
  title: "Conference Room & Meeting Space in Downtown Ogden | The Coffee Compound",
  description:
    "Need a small meeting room in downtown Ogden? The Coffee Compound at 2417 Grant Ave has a conference room, free Wi-Fi, and coffee and pastries ready for your group. Call (801) 317-4880 to reserve.",
  image: IMG.nook,
});

const hoursText = SITE.hours.map((h) => `${h.label} ${h.text}`).join(", ");

const FAQS: Faq[] = [
  {
    q: "Is there a conference room or meeting room in downtown Ogden I can use?",
    a: `Yes. The Coffee Compound at ${SITE.street} has a conference room for small meetings, a block from Historic 25th Street. Call ${SITE.phone} or <a href="/contact/">send us a note</a> to reserve it.`,
  },
  { q: "How do I reserve the conference room?", a: `Call ${SITE.phone}, email ${SITE.email}, or use our <a href="/contact/">contact form</a> and pick "Conference room" as the topic.` },
  {
    q: "Can you provide coffee and food for my meeting?",
    a: 'Yes. We can have coffee, espresso drinks, bagels and muffins ready when your group arrives. See the <a href="/menu/">full menu with prices</a>.',
  },
  { q: "When is the conference room available?", a: `During cafe hours: ${hoursText}.` },
  { q: "Is there Wi-Fi?", a: "Yes, free Wi-Fi is available throughout the shop." },
];

export default function ConferenceRoomPage() {
  return (
    <>
      <PageHero
        label="Meet Downtown"
        h1="Conference Room in Downtown Ogden"
        tagline="A room for your meeting, with coffee on hand"
        sub="Small team meeting, client sit-down or interview? Book our conference room on Grant Avenue, a block from Historic 25th Street, and we'll have the coffee ready."
        crumbs={crumbs}
        ctas={false}
      />
      <section className="w-full bg-surface-container py-space-xl border-y border-outline-variant/50">
        <div className={CONTAINER}>
          <SectionHeader label="Why Meet Here" title="EVERYTHING YOUR MEETING NEEDS" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            <Card icon="groups" title="A Room of Your Own" body="A conference room for small meetings, right inside the shop." />
            <Card
              icon="coffee"
              title="Coffee & Pastries"
              accent="border-secondary"
              body="Fair trade espresso, drip coffee, bagels and muffins, ready when your group arrives."
              href="/menu/"
            />
            <Card icon="laptop_mac" title="Free Wi-Fi" body="Bring laptops and get work done. Wi-Fi is free for guests." />
            <Card
              icon="local_parking"
              title="Easy to Find"
              accent="border-secondary"
              body={`${SITE.street}, between 24th and 25th Street, near Union Station and the WSU downtown campus.`}
              href="/visit/"
            />
          </div>
        </div>
      </section>
      <section className="w-full bg-cream-bg py-space-xl">
        <div className={CONTAINER}>
          <div className="max-w-3xl mx-auto bg-secondary-dark text-surface-container-lowest p-space-lg lg:p-space-xl rounded-xl shadow-xl border-2 border-secondary text-center flex flex-col items-center gap-space-sm">
            <Icon name="edit_note" className="text-5xl text-banner-gold" />
            <h2 className="font-headline-lg text-headline-lg font-bold">Reserve the Room</h2>
            <p className="font-body-lg text-body-lg text-surface-container-low max-w-xl">
              Tell us the day, the time and how many people are coming, and whether you&apos;d like coffee or food waiting. Yvette will confirm.
            </p>
            <div className="flex flex-wrap justify-center gap-space-md mt-space-sm">
              <PrimaryButton href={SITE.phoneHref} icon="call">
                Call {SITE.phone}
              </PrimaryButton>
              <SecondaryButton href="/contact/" icon="mail">
                Send a Request
              </SecondaryButton>
            </div>
          </div>
        </div>
      </section>
      <FaqBlock items={FAQS} label="Conference Room Questions" bg="bg-surface-container" />
      <VisitBand heading="Meet Us on Grant Avenue" bg="bg-cream-bg" />
    </>
  );
}
