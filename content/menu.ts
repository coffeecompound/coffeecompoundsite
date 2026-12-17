import { IMG, SITE } from "@/lib/site";
import { MENU_PHOTOS } from "./menu-photos";
import type { Faq } from "@/lib/seo";
import type { Art, Bits, DrinkArt } from "@/components/ProductArt";

// Menu content, taken from the in-store menu board, the register's price list and the bakery sign.
// Prices are before tax. Items without a price on the register are shown without one.
export type Size = { size: string; price: string };
// `featured` items lead the /menu/ page under "What We're Known For".
export type MenuItem = { name: string; desc: string; tag: string; price?: string; sizes?: Size[]; art: Art; featured?: boolean };
export type MenuSection = {
  slug: "coffee-espresso" | "non-coffee" | "frozen-drinks" | "food-pastries";
  name: string;
  short: string;
  icon: string;
  img: string;
  intro: string;
  items: MenuItem[];
  faqs: Faq[];
  seo: { title: string; description: string; h1: string; tagline: string };
};

// Milk and decaf options, from the owners (December 2026). Plant milks cost extra; the others don't.
export const MILKS: { name: string; extra?: string }[] = [
  { name: "Whole" },
  { name: "Skim" },
  { name: "Half & half (breve)" },
  { name: "Oat", extra: "+$1.00" },
  { name: "Almond", extra: "+$1.00" },
  { name: "Soy", extra: "+$1.00" },
];
export const DECAF_NOTE = "Every drink can be made decaf at no extra charge.";

const sizes = (s16: string, s20: string, s24: string): Size[] => [
  { size: "16 oz", price: s16 },
  { size: "20 oz", price: s20 },
  { size: "24 oz", price: s24 },
];
const STANDARD = sizes("$3.75", "$4.25", "$4.50");
const drink = (a: Omit<DrinkArt, "kind">): DrinkArt => ({ kind: "drink", ...a });

const COCOA = "#4A2414";
const CINNAMON = "#8A4F24";
const dots = (color: string, n: number): Bits => ({ color, n, shape: "dot" });
const seeds = (color: string, n: number): Bits => ({ color, n, shape: "seed" });
const flakes = (color: string, n: number): Bits => ({ color, n, shape: "flake" });
const chunks = (color: string, n: number): Bits => ({ color, n, shape: "chunk" });

export const MENU: MenuSection[] = [
  {
    slug: "coffee-espresso",
    name: "Coffee & Espresso",
    short: "Coffee & Espresso",
    icon: "coffee",
    img: IMG.latte,
    intro:
      "Every shot is pulled from fair trade Arabica beans roasted by a 4th-generation Salt Lake City roaster. Drinks come in 16, 20 and 24 oz, and any of them can be made decaf.",
    items: [
      {
        name: "Daily Brew",
        desc: "Triple-certified organic, fair trade Arabica, brewed fresh throughout the day.",
        tag: "Fair Trade",
        sizes: sizes("$2.95", "$3.45", "$3.75"),
        art: drink({ liquid: "#3D2214", steam: true }),
      },
      {
        name: "Café Mocha",
        desc: "Espresso, chocolate and steamed milk, finished with our scratch whipped cream.",
        tag: "Sweet",
        sizes: sizes("$4.50", "$5.00", "$5.50"),
        art: drink({ liquid: "#5A2E1A", whip: true, drizzle: COCOA, steam: true }),
      },
      {
        name: "Café Au Lait",
        desc: "Fresh-brewed coffee topped with steamed milk.",
        tag: "Classic",
        sizes: STANDARD,
        art: drink({ liquid: "#9B6A3E", swirl: "#E9D2B4", steam: true }),
      },
      {
        name: "Espresso Shot",
        desc: "Rich espresso, pulled to order as a double or a quad.",
        tag: "Classic",
        sizes: [
          { size: "Double", price: "$3.00" },
          { size: "Quad", price: "$4.00" },
        ],
        art: drink({ liquid: "#3A1D12", crema: true, small: true }),
      },
      {
        name: "Americano",
        desc: "Espresso and hot water for a smooth, bold cup. Regulars call ours one of the best in town.",
        tag: "Regular Favorite",
        sizes: sizes("$4.00", "$4.45", "$4.75"),
        art: drink({ liquid: "#3A1F12", crema: true, steam: true }),
      },
      {
        name: "Grand Slam",
        desc: "A house specialty off our menu board. Ask your barista what goes into it.",
        tag: "House Special",
        sizes: sizes("$4.45", "$4.75", "$5.00"),
        art: drink({ liquid: "#6E3D20", art: true, dust: COCOA, steam: true }),
      },
      {
        name: "Latte",
        desc: "Espresso and steamed milk, hot or iced. Add any flavor.",
        tag: "Hot or Iced",
        sizes: sizes("$4.85", "$5.35", "$5.75"),
        art: drink({ liquid: "#C08A58", art: true, steam: true }),
      },
      {
        name: "Breve",
        desc: "A latte made with steamed half and half instead of milk. Extra rich and creamy.",
        tag: "Rich",
        sizes: [{ size: "24 oz", price: "$6.50" }],
        art: drink({ liquid: "#CFA274", art: true, steam: true }),
      },
      {
        name: "Mocha Latte",
        desc: "Espresso, steamed milk and chocolate, with latte art on top.",
        tag: "Sweet",
        sizes: STANDARD,
        art: drink({ liquid: "#7A4426", art: true, dust: COCOA, steam: true }),
      },
      {
        name: "Iced Coffee",
        desc: "Our daily brew, chilled and poured over ice.",
        tag: "Iced",
        sizes: STANDARD,
        art: drink({ liquid: "#4A2A18", ice: true, straw: "#E6392D" }),
      },
      {
        name: "Cold Brew",
        desc: "Slow-steeped for a smooth, low-acid cup served over ice.",
        tag: "Iced",
        sizes: STANDARD,
        art: drink({ liquid: "#2F170D", ice: true, straw: "#5C2D91" }),
      },
      {
        name: "True Cappuccino",
        desc: "A traditional 6 oz cappuccino: espresso under a thick cap of velvety foam.",
        tag: "6 oz",
        art: drink({ liquid: "#C99A6A", foam: true, dust: COCOA, small: true }),
      },
    ],
    faqs: [
      {
        q: "Where does The Coffee Compound get its coffee?",
        a: "Our coffee and espresso come from a 4th-generation Salt Lake City roaster. They buy fair trade Arabica beans from growers they visit every year, and their organic coffee is triple certified.",
      },
      { q: "What sizes do you offer?", a: "Most drinks come in 16, 20 and 24 oz. Espresso comes as a double or a quad, and our True Cappuccino is a traditional 6 oz." },
      { q: "Can I get my drink iced or decaf?", a: "Yes. Every drink can be made decaf, and almost every espresso drink can be made hot or iced. Our decaf is water decaffeinated." },
      { q: "Do you have dairy-free milk?", a: "Yes. Swap in oat, almond or soy milk for $1.00 extra. We also have whole, skim and half and half." },
      { q: "Can I order espresso through the drive-thru?", a: 'Yes. Everything on the coffee menu is available at our <a href="/drive-thru/">drive-thru window</a> on Grant Avenue.' },
    ],
    seo: {
      title: "Coffee & Espresso in Downtown Ogden | The Coffee Compound",
      description:
        "Fair trade espresso, daily brew, Americanos, lattes, breves, cold brew and cappuccinos from a 4th-generation Utah roaster. Downtown Ogden cafe and drive-thru at 2417 Grant Ave.",
      h1: "Coffee & Espresso in Downtown Ogden",
      tagline: "Fair trade Arabica from a 4th-generation Utah roaster",
    },
  },
  {
    slug: "non-coffee",
    name: "Chai, Tea & Non-Coffee Drinks",
    short: "Non-Coffee",
    icon: "local_cafe",
    img: IMG.barista,
    intro:
      "Chai lattes, steamers, hot chocolate milk, Italian sodas and iced tea for guests who skip the coffee, or just want something different today.",
    items: [
      {
        name: "Chai Tea Latte",
        desc: "Spiced chai and steamed milk, hot or iced.",
        tag: "Hot or Iced",
        sizes: STANDARD,
        art: drink({ liquid: "#C89260", art: true, dust: CINNAMON, steam: true }),
      },
      {
        name: "Dirty Chai",
        desc: "Our chai latte with a shot of espresso poured in.",
        tag: "Chai + Espresso",
        sizes: STANDARD,
        art: drink({ liquid: "#B07A48", shot: true, dust: CINNAMON, steam: true }),
      },
      {
        name: "Steamers",
        desc: "Steamed milk and your choice of flavor, topped with foam. A favorite with kids.",
        tag: "Caffeine Free",
        sizes: STANDARD,
        art: drink({ liquid: "#F3E6D6", foam: true, steam: true }),
      },
      {
        name: "Chocolate Milk",
        desc: "Chocolate milk, served hot or cold.",
        tag: "Hot or Cold",
        sizes: STANDARD,
        art: drink({ liquid: "#6B3A22", swirl: "#A86A40", steam: true }),
      },
      {
        name: "Hot Tea",
        desc: "A cup of hot tea. Ask which teas we have today.",
        tag: "Hot",
        sizes: STANDARD,
        art: drink({ liquid: "#A35A20", teabag: true, steam: true }),
      },
      {
        name: "Italian Sodas",
        desc: "Sparkling water and flavored syrup over ice. Pick your flavor.",
        tag: "Sparkling",
        sizes: STANDARD,
        art: drink({ liquid: "#E8456A", ice: true, straw: "#F4B02A" }),
      },
      {
        name: "Italian Cream Sodas",
        desc: "An Italian soda made creamy, topped with our scratch whipped cream.",
        tag: "Sparkling",
        sizes: STANDARD,
        art: drink({ liquid: "#F19BB0", ice: true, whip: true, straw: "#5C2D91" }),
      },
      {
        name: "Iced Tea",
        desc: "Fresh-brewed tea served over ice.",
        tag: "Iced",
        sizes: STANDARD,
        art: drink({ liquid: "#9C4F1C", ice: true, straw: "#E6392D", fruit: "lemon" }),
      },
      {
        name: "Iced Mocha",
        desc: "Espresso, chocolate and cold milk over ice, finished with whipped cream.",
        tag: "Iced",
        sizes: STANDARD,
        art: drink({ liquid: "#5A2E1A", ice: true, whip: true, drizzle: COCOA, straw: "#E6392D" }),
      },
    ],
    faqs: [
      { q: "Do you have drinks for kids or non-coffee drinkers?", a: "Yes. Steamers, chocolate milk, Italian sodas and our frozen hot chocolate are all popular with guests who skip coffee." },
      { q: "What is a dirty chai?", a: "A chai tea latte with a shot of espresso added. You can also get it blended as a frozen drink." },
      { q: "Is your chai available iced?", a: "Yes. Order it hot, iced, or blended as a frozen chai." },
      { q: "Can I get a chai latte or steamer with oat or almond milk?", a: "Yes. Oat, almond and soy milk are $1.00 extra in any drink. Whole, skim and half and half are also available." },
    ],
    seo: {
      title: "Chai Lattes, Italian Sodas & Tea in Ogden | The Coffee Compound",
      description:
        "Chai tea lattes, dirty chai, steamers, chocolate milk, Italian sodas, Italian cream sodas and iced tea at The Coffee Compound, 2417 Grant Ave in downtown Ogden.",
      h1: "Chai, Tea & Italian Sodas in Ogden",
      tagline: "Something for everyone who skips the coffee",
    },
  },
  {
    slug: "frozen-drinks",
    name: "Frozen Hot Chocolate & Frozen Drinks",
    short: "Frozen Drinks",
    icon: "icecream",
    img: IMG.nook,
    intro:
      "Our signature frozen hot chocolate is made in house and topped with whipped cream we whip from scratch. No canned cream, ever. Plus blended chai, coffee, smoothies and Italian sodas.",
    items: [
      {
        name: "Frozen Hot Chocolate",
        desc: "Our signature. Rich homemade chocolate blended icy and smooth, crowned with whipped cream we whip from scratch, never from a can.",
        tag: "Signature",
        featured: true,
        sizes: STANDARD,
        art: drink({ liquid: "#7A4426", frozen: "#7A4426", whip: true, drizzle: COCOA, straw: "#E6392D" }),
      },
      {
        name: "Chai Chiller",
        desc: "Our frozen chai: spiced chai blended ice cold. A summer favorite that regulars order year-round.",
        tag: "Signature",
        featured: true,
        sizes: STANDARD,
        art: drink({ liquid: "#D4A272", frozen: "#D4A272", whip: true, dust: CINNAMON, straw: "#5C2D91" }),
      },
      {
        name: "Frozen Dirty Chai",
        desc: "Blended chai with a shot of espresso.",
        tag: "Blended",
        sizes: STANDARD,
        art: drink({ liquid: "#B58250", frozen: "#B58250", whip: true, drizzle: "#3A1D12", dust: CINNAMON, straw: "#E6392D" }),
      },
      {
        name: "Frozen Italian Sodas",
        desc: "Your favorite Italian soda flavor, blended into an icy slush.",
        tag: "Blended",
        sizes: STANDARD,
        art: drink({ liquid: "#EF5B7E", frozen: "#EF5B7E", straw: "#F4B02A" }),
      },
      {
        name: "Fruit Smoothies",
        desc: "Blended fruit smoothies. Ask which flavors we have today.",
        tag: "Caffeine Free",
        sizes: STANDARD,
        art: drink({ liquid: "#D6336C", frozen: "#D6336C", fruit: "strawberry", straw: "#5C2D91" }),
      },
      {
        name: "Frozen Coffee",
        desc: "Coffee blended with ice into a smooth frozen drink.",
        tag: "Blended",
        sizes: STANDARD,
        art: drink({ liquid: "#A57148", frozen: "#A57148", whip: true, straw: "#E6392D" }),
      },
      {
        name: "Frozen Mocha",
        desc: "Espresso and chocolate blended icy, topped with whipped cream.",
        tag: "Blended",
        sizes: STANDARD,
        art: drink({ liquid: "#6B3A22", frozen: "#6B3A22", whip: true, drizzle: COCOA, straw: "#5C2D91" }),
      },
    ],
    faqs: [
      {
        q: "Where can I get frozen hot chocolate in Ogden?",
        a: "The Coffee Compound at 2417 Grant Ave in downtown Ogden makes frozen hot chocolate in house and tops it with scratch-made whipped cream. It's available inside and at the drive-thru.",
      },
      { q: "Is your whipped cream really homemade?", a: "Yes. We whip our cream from scratch in the shop instead of using pre-made or canned cream." },
      { q: "What's a chai chiller?", a: "It's our frozen chai: spiced chai blended ice cold. Add a shot of espresso and it becomes a frozen dirty chai." },
    ],
    seo: {
      title: "Frozen Hot Chocolate & Frozen Drinks in Ogden, UT | The Coffee Compound",
      description:
        "Homemade frozen hot chocolate with scratch whipped cream, plus frozen chai, frozen mochas, smoothies and Italian sodas. The Coffee Compound, 2417 Grant Ave in downtown Ogden, inside or at the drive-thru.",
      h1: "Frozen Hot Chocolate in Ogden",
      tagline: "Homemade chocolate. Scratch whipped cream.",
    },
  },
  {
    slug: "food-pastries",
    name: "Breakfast, Bagels & Muffins",
    short: "Food & Pastries",
    icon: "bakery_dining",
    img: IMG.bagel,
    intro:
      "Hot bagel breakfast sandwiches made to order, ten bagel flavors, danishes and fresh muffins, plus gluten-free bagels and muffins. Ask about our seasonal muffins.",
    items: [
      {
        name: "Bagel Breakfast Sandwich",
        desc: "Made hot to order on a toasted bagel. Regulars call it simple and delicious, and nothing like a microwaved sandwich from a package.",
        tag: "Made Hot",
        art: { kind: "sandwich", bun: "#D9A25F", seeds: "#F2C14E" },
      },
      {
        name: "Danishes",
        desc: "Flaky danishes from the pastry case. Guests rave about the blueberry and caramel.",
        tag: "Pastry Case",
        art: { kind: "danish", filling: "#4B3F8C" },
      },
      { name: "Asiago Cheese Bagel", desc: "Baked with a golden crust of toasted Asiago cheese.", tag: "Bagel", price: "$2.25", art: { kind: "bagel", dough: "#D9A25F", cheese: "#F2C14E" } },
      { name: "Blueberry Bagel", desc: "Studded with sweet blueberries.", tag: "Bagel", price: "$2.25", art: { kind: "bagel", dough: "#B98A86", bits: [chunks("#3B3F8C", 22)] } },
      {
        name: "Cinnamon Raisin Bagel",
        desc: "Swirled with cinnamon and plump raisins.",
        tag: "Bagel",
        price: "$2.25",
        art: { kind: "bagel", dough: "#C98A52", swirl: "#7A4422", bits: [{ color: "#3A1D12", n: 18, shape: "raisin" }] },
      },
      {
        name: "Everything Bagel",
        desc: "Covered in sesame, poppy seed, garlic and onion.",
        tag: "Bagel",
        price: "$2.25",
        art: { kind: "bagel", dough: "#D29A5A", bits: [seeds("#FFF4DC", 40), dots("#2B1414", 40), flakes("#8A4F24", 14), flakes("#F3E2C0", 12)] },
      },
      {
        name: "Jalapeño Bagel",
        desc: "Flecked with jalapeño for a little kick.",
        tag: "Bagel",
        price: "$2.25",
        art: { kind: "bagel", dough: "#D9A25F", cheese: "#F2C14E", bits: [flakes("#3E8E41", 24), flakes("#7BBF4A", 12)] },
      },
      {
        name: "Multi Grain Bagel",
        desc: "Hearty dough packed with grains and seeds.",
        tag: "Bagel",
        price: "$2.25",
        art: { kind: "bagel", dough: "#A8723F", bits: [flakes("#E8D3A6", 30), seeds("#5A3A1A", 26), dots("#F6E7C8", 20)] },
      },
      { name: "Onion Bagel", desc: "Topped with toasted onion.", tag: "Bagel", price: "$2.25", art: { kind: "bagel", dough: "#D6A05E", bits: [flakes("#7A4422", 30), flakes("#F3E2C0", 16)] } },
      { name: "Plain Bagel", desc: "The classic. Great with cream cheese.", tag: "Bagel", price: "$2.25", art: { kind: "bagel", dough: "#D9A25F" } },
      { name: "Sesame Seed Bagel", desc: "Coated in toasted sesame seeds.", tag: "Bagel", price: "$2.25", art: { kind: "bagel", dough: "#D29A5A", bits: [seeds("#FFF1D0", 80)] } },
      {
        name: "Super Berry Bagel",
        desc: "Loaded with a mix of berries.",
        tag: "Bagel",
        price: "$2.25",
        art: { kind: "bagel", dough: "#B9787A", bits: [chunks("#7A1F3D", 14), chunks("#3B3F8C", 12), chunks("#C2263F", 10)] },
      },
      {
        name: "Gluten-Free Plain Bagel",
        desc: "A gluten-free take on the classic plain bagel.",
        tag: "Gluten Free",
        price: "$2.25",
        art: { kind: "bagel", dough: "#E2B474", small: true },
      },
      {
        name: "Gluten-Free Whole Grain Bagel",
        desc: "Gluten-free and full of whole grains.",
        tag: "Gluten Free",
        price: "$2.25",
        art: { kind: "bagel", dough: "#B9844C", small: true, bits: [flakes("#E8D3A6", 20), seeds("#5A3A1A", 16)] },
      },
      {
        name: "Apple Crumb Muffin",
        desc: "Tender apple muffin under a buttery crumb topping.",
        tag: "Muffin",
        price: "$2.25",
        art: { kind: "muffin", top: "#D8A15E", liner: "#E6392D", crumb: "#F1D199", bits: [chunks("#F6E7A8", 6)] },
      },
      { name: "Banana Nut Muffin", desc: "Ripe banana and crunchy walnuts.", tag: "Muffin", price: "$2.25", art: { kind: "muffin", top: "#A86F3C", liner: "#5C2D91", bits: [chunks("#E2C08A", 14)] } },
      { name: "Blueberry Muffin", desc: "Bursting with blueberries.", tag: "Muffin", price: "$2.25", art: { kind: "muffin", top: "#E2B26A", liner: "#F4B02A", bits: [chunks("#3B3F8C", 20)] } },
      {
        name: "Double Chocolate Muffin",
        desc: "Chocolate muffin loaded with chocolate chips.",
        tag: "Muffin",
        price: "$2.25",
        art: { kind: "muffin", top: "#4A2414", liner: "#E6392D", bits: [chunks("#2A120A", 18), chunks("#6B3A22", 8)] },
      },
      { name: "Chocolate Chip Muffin", desc: "A golden muffin full of chocolate chips.", tag: "Muffin", price: "$2.25", art: { kind: "muffin", top: "#E0AD66", liner: "#5C2D91", bits: [chunks("#3A1D12", 18)] } },
      { name: "Poppy Seed Muffin", desc: "Light, tender and speckled with poppy seeds.", tag: "Muffin", price: "$2.25", art: { kind: "muffin", top: "#F0D08A", liner: "#F4B02A", bits: [dots("#2B1414", 70)] } },
      {
        name: "Seasonal Muffins",
        desc: "We bake seasonal flavors throughout the year. Ask what's in the case today.",
        tag: "Seasonal",
        price: "$2.25",
        art: { kind: "muffin", top: "#D9822B", liner: "#5C2D91", bits: [seeds("#6E8B3D", 14), dots("#FFF4DC", 30)] },
      },
      {
        name: "Gluten-Free Blueberry Muffin",
        desc: "A gluten-free muffin full of blueberries.",
        tag: "Gluten Free",
        price: "$2.25",
        art: { kind: "muffin", top: "#E8C07E", liner: "#3E8E41", bits: [chunks("#3B3F8C", 16)] },
      },
      {
        name: "Gluten-Free Chocolate Muffin",
        desc: "A rich gluten-free chocolate muffin.",
        tag: "Gluten Free",
        price: "$2.25",
        art: { kind: "muffin", top: "#5A2E1A", liner: "#3E8E41", bits: [chunks("#2A120A", 12)] },
      },
    ],
    faqs: [
      {
        q: "Does The Coffee Compound serve breakfast?",
        a: "Yes. We make hot bagel breakfast sandwiches to order and have bagels, danishes and muffins every morning, inside and at the drive-thru.",
      },
      {
        q: "What bagels does The Coffee Compound have?",
        a: "Asiago cheese, blueberry, cinnamon raisin, everything, jalapeño, multi grain, onion, plain, sesame seed and super berry, plus gluten-free plain and whole grain.",
      },
      { q: "Do you have gluten-free options?", a: "Yes. We carry gluten-free plain and whole grain bagels and gluten-free blueberry or chocolate muffins, each $2.25 plus tax." },
      { q: "Can I order food at the drive-thru?", a: "Yes. Bagels and muffins are available at the drive-thru while they last." },
      {
        q: "Do you cater meetings?",
        a: `Ask us about coffee and pastries for meetings or our conference room. <a href="/contact/">Send us a note</a> or call ${SITE.phone}.`,
      },
    ],
    seo: {
      title: "Breakfast Sandwiches, Bagels & Muffins in Downtown Ogden | The Coffee Compound",
      description:
        "Hot bagel breakfast sandwiches, ten bagel flavors including Asiago and jalapeño, danishes, fresh muffins and gluten-free options at The Coffee Compound in downtown Ogden. Inside or at the drive-thru.",
      h1: "Breakfast Sandwiches, Bagels & Muffins",
      tagline: "Ten bagel flavors, fresh muffins and gluten-free options",
    },
  },
];

const num = (p: string) => p.replace(/[^0-9.]/g, "");

/** The drinks the shop is known for, in menu order. */
export const FEATURED = MENU.flatMap((s) => s.items.filter((i) => i.featured));

export function menuSchema(sections: MenuSection[], path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: "The Coffee Compound Menu",
    url: `${SITE.url}${path}`,
    inLanguage: "en",
    hasMenuSection: sections.map((s) => ({
      "@type": "MenuSection",
      name: s.name,
      url: `${SITE.url}/menu/${s.slug}/`,
      hasMenuItem: s.items.map((i) => {
        const offers = i.sizes
          ? i.sizes.map((z) => ({ "@type": "Offer", name: z.size, price: num(z.price), priceCurrency: "USD" }))
          : i.price
            ? [{ "@type": "Offer", price: num(i.price), priceCurrency: "USD" }]
            : undefined;
        const photo = MENU_PHOTOS[i.name];
        return {
          "@type": "MenuItem",
          name: i.name,
          description: i.desc,
          ...(photo && { image: `${SITE.url}/assets/menu/${photo.file}` }),
          ...(offers && { offers }),
        };
      }),
    })),
  };
}
