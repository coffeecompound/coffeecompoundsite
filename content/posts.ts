import { IMG, SITE } from "@/lib/site";

// Local guides. Bodies are trusted HTML strings rendered inside the .prose-compound styles.
// To add a post: append an entry here; the index, the route, and the sitemap pick it up automatically.
export type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  img: string;
  ic: string;
  excerpt: string;
  body: string;
  published?: string;
};

export const PUBLISHED = "2026-09-28";

export const POSTS: Post[] = [
  {
    slug: "coffee-near-historic-25th-street",
    title: "Coffee Near Historic 25th Street: A Local's Guide",
    metaTitle: "Coffee Near Historic 25th Street in Ogden",
    description:
      "Looking for coffee near Historic 25th Street in Ogden? Grab a cup one block away on Grant Ave, plus what to see on 25th Street and at Union Station.",
    img: IMG.blog25th,
    ic: "local_cafe",
    excerpt: "One block north of Ogden's most famous street, with a drive-thru. Here's how to fit great coffee into a 25th Street visit.",
    body: `
<p>Historic 25th Street is the heart of downtown Ogden. Once the rowdy main drag between the railroad depot and the rest of town, it's now lined with restaurants, galleries, boutiques, and bars in beautifully restored brick buildings. If you're spending a morning or afternoon there, you'll want a good cup of coffee in hand.</p>
<p><strong>The Coffee Compound</strong> sits at <strong>${SITE.streetLong}</strong>, one block north of 25th Street between Lincoln Avenue and Washington Boulevard. It's close enough to walk, and it has something few downtown cafes offer: a <a href="/drive-thru/">drive-thru window</a>.</p>

<h2>Why coffee one block off 25th Street makes sense</h2>
<ul>
<li><strong>It's quick.</strong> Grab a drink at the window or inside, then walk to 25th Street in a couple of minutes.</li>
<li><strong>It's local.</strong> We're an independent, veteran- and woman-owned shop, <a href="/about/">run by Yvette and Tony Torres</a>.</li>
<li><strong>It's good coffee.</strong> Our fair trade Arabica comes from Star Mountain Roasters, a 4th-generation Salt Lake City roaster, and our organic drip is triple-certified.</li>
<li><strong>There's something for non-coffee drinkers.</strong> Our <a href="/menu/frozen-hot-chocolate/">frozen hot chocolate with scratch whipped cream</a> is a favorite with kids and grown-ups alike.</li>
</ul>

<h2>What to order before exploring</h2>
<p>If you're walking, an <a href="/menu/#coffee-espresso">Americano or latte</a> travels well. On hot summer days, the blended <strong>chai chiller</strong> is the move. Hungry? An <a href="/menu/#asiago-cheese-bagel">Asiago cheese bagel</a> will hold you over until lunch on 25th.</p>

<h2>A simple 25th Street coffee walk</h2>
<ol>
<li><strong>Start at The Coffee Compound</strong> on Grant Avenue for your drink.</li>
<li><strong>Walk south one block to 25th Street</strong> and head west toward Union Station, which anchors the west end of the street.</li>
<li><strong>Visit Union Station.</strong> The historic depot houses several museums, including railroad and classic car collections. Check hours before you go.</li>
<li><strong>Wander back east along 25th Street,</strong> browsing shops and galleries and looking up at the historic storefronts.</li>
<li><strong>Keep going east</strong> toward Washington Boulevard and Peery's Egyptian Theater if you want to see more of downtown.</li>
</ol>

<h2>Timing your visit</h2>
<p>We're open <strong>${SITE.hours.filter((h) => h.open).map((h) => `${h.label} ${h.text}`).join(" and ")}</strong>, and closed Sundays. That makes us an ideal first stop for a morning downtown. On summer Saturdays, <a href="/blog/farmers-market-ogden-guide/">Farmers Market Ogden</a> takes over 25th Street, so come early, grab a coffee, and shop the market.</p>

<h2>Parking tip</h2>
<p>Downtown Ogden introduced managed parking in 2026, so rules vary by block. If you only need a coffee, the drive-thru means you don't have to park at all. For longer visits, see our <a href="/visit/">visit and parking page</a>.</p>
`,
  },
  {
    slug: "best-places-to-work-remotely-downtown-ogden",
    title: "Best Places to Work Remotely in Downtown Ogden",
    metaTitle: "Best Places to Work Remotely in Downtown Ogden, UT",
    description:
      "Where to work remotely in downtown Ogden: coffee shops with free Wi-Fi, a bookable conference room, and the public library.",
    img: IMG.blogRemote,
    ic: "laptop_mac",
    excerpt: "Free Wi-Fi, a quiet table, and a conference room when you need one. A practical guide for laptop workers downtown.",
    body: `
<p>Downtown Ogden is a great place to work outside the house. It's walkable, full of independent businesses, and close to the mountains when you need a break. Here's how to pick the right spot for a productive day.</p>

<h2>What makes a good remote work spot</h2>
<ul>
<li><strong>Reliable Wi-Fi</strong> that holds up for video calls.</li>
<li><strong>A calm atmosphere</strong> where you can focus without headphones cranked to max.</li>
<li><strong>Good coffee and food,</strong> so you don't have to leave to refuel.</li>
<li><strong>A private option</strong> for calls or meetings.</li>
</ul>

<h2>The Coffee Compound on Grant Avenue</h2>
<p>We're a small, independent shop at ${SITE.streetLong}, one block north of Historic 25th Street. Guests often describe the space as <strong>clean, comfortable, and a good place to get work done</strong>.</p>
<ul>
<li><strong>Free Wi-Fi</strong> for guests.</li>
<li><strong>A conference room</strong> you can ask about for meetings or focused work sessions. <a href="/contact/">Send us a note</a> or call ${SITE.phone}.</li>
<li><strong>Fuel for the day:</strong> <a href="/menu/#coffee-espresso">espresso drinks and organic drip</a>, plus <a href="/menu/#food-pastries">bagels and muffins</a>.</li>
<li><strong>Hours:</strong> ${SITE.hours.filter((h) => h.open).map((h) => `${h.label} ${h.text}`).join(", ")}. We're a morning-and-early-afternoon spot, so plan to start your day with us.</li>
</ul>

<h2>The public library</h2>
<p>The Weber County Library's main branch is downtown and offers free Wi-Fi and quiet space. It's a solid option for afternoons after we close. Check the library's website for current hours and room availability.</p>

<h2>Plan your workday downtown</h2>
<p>Start with coffee and a bagel at The Coffee Compound, knock out your deep work in the morning, take a lunch walk down 25th Street, and finish your afternoon at the library. Want to host a team meetup? <a href="/contact/">Ask about our conference room</a>.</p>
`,
  },
  {
    slug: "things-to-do-downtown-ogden-morning",
    title: "Things to Do in Downtown Ogden in the Morning",
    metaTitle: "Things to Do in Downtown Ogden in the Morning",
    description:
      "A morning itinerary for downtown Ogden, Utah: coffee on Grant Ave, Historic 25th Street, Union Station museums, the Saturday farmers market, and nearby trails.",
    img: IMG.blogMorning,
    ic: "wb_sunny",
    excerpt: "Coffee, historic streets, museums, a Saturday market, and mountain views. How to spend a great morning in Ogden.",
    body: `
<p>Ogden mornings are special. The Wasatch Mountains glow above town, 25th Street is quiet, and the day is full of possibility. Whether you're a local looking for a new routine or visiting for the weekend, here's how to make the most of a morning downtown.</p>

<h2>1. Start with coffee on Grant Avenue</h2>
<p>Begin at <strong>The Coffee Compound</strong>, ${SITE.streetLong}. We open at ${SITE.hours[0].text.split(" – ")[0]} on weekdays and ${SITE.hours[1].text.split(" – ")[0]} on Saturdays. Order a latte or <a href="/menu/frozen-hot-chocolate/">frozen hot chocolate</a> and an <a href="/menu/#asiago-cheese-bagel">Asiago cheese bagel</a>. In a hurry? Use the <a href="/drive-thru/">drive-thru</a>.</p>

<h2>2. Stroll Historic 25th Street</h2>
<p>Walk one block south to 25th Street, Ogden's most famous block. Early in the day it's peaceful, and you can take in the historic architecture before the shops get busy. Read more in our <a href="/blog/coffee-near-historic-25th-street/">25th Street coffee guide</a>.</p>

<h2>3. Explore Union Station</h2>
<p>At the west end of 25th Street, Union Station is Ogden's grand historic rail depot. It houses several museums covering railroad history, classic cars, and more. Check current hours before you go.</p>

<h2>4. Shop the Saturday farmers market (summer &amp; fall)</h2>
<p>From Memorial Day weekend into September, Farmers Market Ogden fills Historic 25th Street on Saturday mornings with local produce, food, and artisans. A smaller fall market follows. Grab your coffee first, since we're just a block away. See our <a href="/blog/farmers-market-ogden-guide/">Farmers Market Ogden guide</a> for dates and tips.</p>

<h2>5. Get outside</h2>
<p>Ogden is famous for how close the outdoors is to downtown. The Ogden River Parkway is great for an easy walk or bike ride, and trailheads along the east bench offer mountain hikes with big views. Bring your coffee in a travel mug.</p>

<h2>6. Catch a show or an art walk later</h2>
<p>If your morning turns into a full day, Peery's Egyptian Theater on Washington Boulevard hosts films and performances, and the <a href="/blog/first-friday-art-stroll-ogden/">First Friday Art Stroll</a> brings galleries to life on the first Friday evening of every month.</p>

<h2>A sample morning</h2>
<ul>
<li><strong>7:30 AM</strong> Coffee and breakfast at The Coffee Compound.</li>
<li><strong>8:15 AM</strong> Walk Historic 25th Street.</li>
<li><strong>9:00 AM</strong> Farmers market on summer Saturdays, or Union Station when it opens.</li>
<li><strong>11:00 AM</strong> A walk on the Ogden River Parkway, then lunch on 25th Street.</li>
</ul>
`,
  },
  {
    slug: "gluten-free-bagels-muffins-ogden",
    title: "Gluten-Free Bagels and Muffins in Downtown Ogden",
    metaTitle: "Gluten-Free Bagels & Muffins in Ogden, UT",
    description:
      "Gluten-free bagels and muffins in downtown Ogden: plain and whole grain bagels plus blueberry or chocolate muffins at The Coffee Compound on Grant Ave.",
    img: IMG.blogGlutenFree,
    ic: "bakery_dining",
    published: "2026-12-11",
    excerpt: "Gluten-free plain and whole grain bagels, blueberry and chocolate muffins, and a drive-thru, one block from 25th Street.",
    body: `
<p>Eating gluten-free usually means skipping the pastry case. At The Coffee Compound, ${SITE.streetLong} in downtown Ogden, you don't have to. We keep gluten-free bagels and muffins on hand every day, right next to our regular bakes.</p>

<h2>What's gluten-free on our menu</h2>
<ul>
<li><strong>Gluten-free plain bagel:</strong> $2.25 plus tax</li>
<li><strong>Gluten-free whole grain bagel:</strong> $2.25 plus tax</li>
<li><strong>Gluten-free blueberry muffin:</strong> $2.25 plus tax</li>
<li><strong>Gluten-free chocolate muffin:</strong> $2.25 plus tax</li>
</ul>
<p>See them with the rest of our breakfast on the <a href="/menu/#food-pastries">bagels and muffins menu</a>.</p>

<h2>Pair it with a drink</h2>
<p>Our <a href="/menu/#coffee-espresso">coffee and espresso drinks</a>, <a href="/menu/#non-coffee">chai lattes, steamers and Italian sodas</a>, and our signature <a href="/menu/frozen-hot-chocolate/">frozen hot chocolate</a> all go great with a gluten-free bagel or muffin.</p>

<h2>If you have celiac disease</h2>
<p>Our gluten-free items share a kitchen with regular bagels and pastries. If you need to avoid cross-contact, tell us when you order and ask how we handle gluten-free items that day.</p>

<h2>Grab it on the go</h2>
<p>Everything above is available inside and at our <a href="/drive-thru/">drive-thru window</a>. We're open ${SITE.hoursShort}. Supplies can run out, so call <a href="${SITE.phoneHref}">${SITE.phone}</a> if you're coming in for something specific.</p>
`,
  },
  {
    slug: "breakfast-downtown-ogden",
    title: "Where to Get Breakfast in Downtown Ogden",
    metaTitle: "Breakfast in Downtown Ogden: Sandwiches, Bagels & Coffee",
    description:
      "Breakfast in downtown Ogden: bagel breakfast sandwiches, ten bagel flavors, danishes and muffins at The Coffee Compound on Grant Ave, with a drive-thru.",
    img: IMG.blogBreakfast,
    ic: "wb_sunny",
    published: "2026-12-11",
    excerpt: "Hot bagel sandwiches made to order, ten bagel flavors, danishes and muffins, plus a drive-thru for busy mornings.",
    body: `
<p>Downtown Ogden wakes up early, and so do we. The Coffee Compound opens at ${SITE.hours[0].text.split(" – ")[0]} on weekdays and ${SITE.hours[1].text.split(" – ")[0]} on Saturdays, one block north of Historic 25th Street at ${SITE.streetLong}.</p>

<h2>Hot bagel breakfast sandwiches</h2>
<p>Our breakfast sandwiches are made to order on a toasted bagel. Regulars point out they're the real thing, not a microwaved sandwich out of a package. Pick your bagel and we'll build it hot.</p>

<h2>Ten bagel flavors</h2>
<p>Asiago cheese, blueberry, cinnamon raisin, everything, jalapeño, multigrain, onion, plain, sesame seed and super berry, plus gluten-free plain and whole grain. Read more in our <a href="/blog/gluten-free-bagels-muffins-ogden/">gluten-free guide</a>.</p>

<h2>Danishes and muffins</h2>
<p>Something sweet? Our pastry case has danishes (guests love the blueberry and the caramel) and muffins in apple crumb, banana nut, blueberry, double chocolate, chocolate chip and poppy seed, plus seasonal flavors. The full list is on our <a href="/menu/#food-pastries">breakfast menu</a>.</p>

<h2>Coffee to go with it</h2>
<p>Pair breakfast with an <a href="/menu/#coffee-espresso">Americano, latte or daily brew</a> made with fair trade beans from Star Mountain Roasters in Salt Lake City, or a <a href="/menu/#dirty-chai">dirty chai</a>.</p>

<h2>No time to sit down?</h2>
<p>Breakfast is available at our <a href="/drive-thru/">drive-thru</a>, the easiest way to grab a hot sandwich on the way to work downtown. If you'd rather stay, we have comfortable seating and free Wi-Fi. Planning a meeting? <a href="/contact/">Ask about our conference room</a>.</p>
`,
  },
  {
    slug: "kid-friendly-drinks-ogden",
    title: "Kid-Friendly Drinks in Downtown Ogden",
    metaTitle: "Kid-Friendly Drinks & Treats in Downtown Ogden",
    description:
      "Kid-friendly drinks in downtown Ogden: frozen hot chocolate, steamers, chocolate milk, Italian sodas and smoothies at The Coffee Compound on Grant Ave.",
    img: IMG.blogKids,
    ic: "icecream",
    published: "2026-12-11",
    excerpt: "Frozen hot chocolate, steamers, Italian sodas and smoothies for the kids while the grown-ups get their coffee.",
    body: `
<p>A coffee run with kids goes a lot smoother when there's something on the menu for them too. At The Coffee Compound on Grant Avenue, plenty of our most popular drinks have no coffee at all.</p>

<h2>Our kid favorites</h2>
<ul>
<li><strong>Frozen hot chocolate.</strong> Our signature: homemade chocolate blended icy and topped with whipped cream we whip from scratch.</li>
<li><strong>Steamers.</strong> Steamed milk with a flavor of your choice and a foam top. Warm and caffeine-free.</li>
<li><strong>Chocolate milk.</strong> Served hot or cold.</li>
<li><strong>Italian sodas and Italian cream sodas.</strong> Sparkling water and flavored syrup over ice. The cream soda version comes with whipped cream.</li>
<li><strong>Fruit smoothies.</strong> Blended and caffeine-free. Ask which flavors we have today.</li>
</ul>
<p>See them all on our <a href="/menu/#non-coffee">non-coffee menu</a> and <a href="/menu/#frozen-drinks">frozen drinks menu</a>. Add a blueberry or chocolate chip muffin from the <a href="/menu/#food-pastries">pastry case</a> for a complete treat.</p>

<h2>Easy with little ones</h2>
<p>Our <a href="/drive-thru/">drive-thru</a> means nobody has to unbuckle. If you'd like to come in, our cafe is a relaxed spot to sit down for a few minutes.</p>

<h2>Family stops nearby</h2>
<p>We're a short drive or walk from Treehouse Children's Museum at The Junction, the Ogden Amphitheater and Historic 25th Street. Check <a href="https://www.visitogden.com/events/" rel="noopener" target="_blank">Visit Ogden's events calendar</a> for other family-friendly traditions, and see our guides to <a href="/blog/farmers-market-ogden-guide/">Farmers Market Ogden</a> and the <a href="/blog/first-friday-art-stroll-ogden/">First Friday Art Stroll</a>.</p>
`,
  },
  {
    slug: "farmers-market-ogden-guide",
    title: "Farmers Market Ogden: A Guide to Saturdays on 25th Street",
    metaTitle: "Farmers Market Ogden on 25th Street: A Visitor's Guide",
    description:
      "Farmers Market Ogden fills Historic 25th Street on summer Saturdays. When it runs, what to expect, parking tips, and coffee one block away on Grant Ave.",
    img: IMG.blogMorning,
    ic: "storefront",
    published: "2026-12-17",
    excerpt: "Saturday mornings on Historic 25th Street: local produce, makers, live music, and a coffee stop one block away.",
    body: `
<p>On summer Saturdays, <strong>Farmers Market Ogden</strong> turns Historic 25th Street into one of the busiest, friendliest blocks in northern Utah. Local farms, bakers, food trucks and artisans line the street, and half of Ogden seems to wander through with a coffee in one hand and a bag of peaches in the other. Here's how to make the most of it.</p>

<h2>When and where</h2>
<ul>
<li><strong>Summer market:</strong> Saturday mornings from late May into mid-September, usually 8 a.m. to 1 p.m.</li>
<li><strong>Fall market:</strong> a smaller Saturday market follows into October, usually with later morning hours.</li>
<li><strong>Where:</strong> Historic 25th Street, about three blocks from Wall Avenue to Washington Boulevard.</li>
<li><strong>Cost:</strong> free to walk around.</li>
</ul>
<p>Dates and hours change from year to year, so check <a href="https://www.farmersmarketogden.com/" rel="noopener" target="_blank">the market's website</a> before you go.</p>

<h2>What you'll find</h2>
<ul>
<li><strong>Produce from local farms.</strong> Late summer is peak season for Utah peaches, sweet corn and tomatoes.</li>
<li><strong>Baked goods, honey, flowers and prepared food</strong> from local vendors.</li>
<li><strong>Handmade goods</strong> from northern Utah artists and makers.</li>
<li><strong>Live music and community activities.</strong> Recent seasons have opened with free morning yoga and live music near the Lincoln Avenue intersection.</li>
</ul>

<h2>Start with coffee one block north</h2>
<p><strong>The Coffee Compound</strong> is at ${SITE.streetLong}, one block north of the market. We open at ${SITE.hours[1].text.split(" – ")[0]} on Saturdays, so you can grab a latte or an <a href="/menu/#asiago-cheese-bagel">Asiago cheese bagel</a> and walk down before the crowds build. Hot day? Try a <a href="/menu/frozen-hot-chocolate/">frozen hot chocolate</a> or an iced drink from our <a href="/menu/#frozen-drinks">frozen drinks menu</a>.</p>
<p>Shopping with the whole family? Our <a href="/drive-thru/">drive-thru</a> lets you pick up drinks for everyone on the way in, no parking required.</p>

<h2>Tips for a good market morning</h2>
<ol>
<li><strong>Come early.</strong> The best produce goes first, and the street is calmer before 10 a.m.</li>
<li><strong>Bring bags</strong> and a little cash, even though many vendors take cards.</li>
<li><strong>Plan your parking.</strong> 25th Street is closed to cars during the market, and downtown blocks have their own parking rules. See our <a href="/visit/">visit and parking page</a>.</li>
<li><strong>Make a morning of it.</strong> Union Station sits at the west end of the market. Our <a href="/blog/things-to-do-downtown-ogden-morning/">downtown morning guide</a> has more ideas.</li>
</ol>
`,
  },
  {
    slug: "first-friday-art-stroll-ogden",
    title: "Ogden's First Friday Art Stroll: What to Know",
    metaTitle: "First Friday Art Stroll in Ogden: A Local's Guide",
    description:
      "Ogden's First Friday Art Stroll opens galleries around Historic 25th Street from 6 to 9 p.m. Where to go, what to expect, and how to plan your night.",
    img: IMG.blog25th,
    ic: "palette",
    published: "2026-12-17",
    excerpt: "Galleries, studios and pop-ups open their doors on the first Friday evening of every month. Here's how to plan your stroll.",
    body: `
<p>Once a month, downtown Ogden's galleries, studios and creative spaces open their doors for an evening of art. The <strong>First Friday Art Stroll</strong> is free, runs year-round, and is one of the easiest ways to see what local artists are making.</p>

<h2>When and where</h2>
<ul>
<li><strong>When:</strong> the first Friday of every month, usually 6 to 9 p.m.</li>
<li><strong>Where:</strong> mostly along Historic 25th Street between Wall Avenue and Grant Avenue, with stops on nearby blocks, including the Eccles Art Center on Jefferson Avenue and the Nine Rails Creative District.</li>
<li><strong>Cost:</strong> free.</li>
</ul>
<p>Participating locations change every month. Ogden City posts a current map and list of stops on its <a href="https://www.ogdencity.gov/artstroll" rel="noopener" target="_blank">art stroll page</a>, and <a href="https://www.visitogden.com/events/signature/first-friday-art-stroll/" rel="noopener" target="_blank">Visit Ogden</a> lists it on its events calendar.</p>

<h2>What to expect</h2>
<ul>
<li><strong>Gallery openings and receptions,</strong> often with the artists on hand to talk about their work.</li>
<li><strong>Studios and shops</strong> that join in for the evening, plus pop-up exhibits and markets.</li>
<li><strong>Live music and performances</strong> at some stops, depending on the month.</li>
<li><strong>A relaxed crowd.</strong> It's a walk-at-your-own-pace event, good for date nights, friends and families.</li>
</ul>

<h2>Planning your stroll</h2>
<ol>
<li><strong>Check the map first.</strong> Pick a few stops you don't want to miss, then wander between them.</li>
<li><strong>Wear comfortable shoes.</strong> The stroll covers several blocks.</li>
<li><strong>Plan your parking.</strong> Downtown parking rules vary by block. Our <a href="/visit/">visit and parking page</a> has the basics.</li>
<li><strong>Stay for dinner.</strong> 25th Street's restaurants make it easy to turn the stroll into a night out.</li>
</ol>

<h2>Coffee before the weekend</h2>
<p>The art stroll starts after we close, so it's not a coffee stop for the evening itself. But <strong>The Coffee Compound</strong> sits at ${SITE.streetLong}, one block north of the stroll's east end, and we're open ${SITE.hoursShort}. Grab a drink on your way through downtown that Friday, then come back Saturday morning. In summer, <a href="/blog/farmers-market-ogden-guide/">Farmers Market Ogden</a> is one block away.</p>
`,
  },
];
