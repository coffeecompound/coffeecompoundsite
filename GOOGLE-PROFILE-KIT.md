# Google Business Profile Kit

Everything here is ready to copy into the Google profile (business.google.com, or search "The Coffee Compound" on Google while signed in). Fifteen minutes a week keeps the profile active, which is one of the strongest signals for showing up in "coffee near me".

## This week: one-time setup

1. **Description** (paste as is):
   > Independent, veteran- and woman-owned coffee shop with a drive-thru in downtown Ogden, one block from Historic 25th Street. Fair trade espresso, homemade frozen hot chocolate with scratch whipped cream, chai chillers, bagel breakfast sandwiches, bagels and fresh muffins, including gluten-free. We bring people together over a cup 'a joe.
2. **Categories.** Keep **Coffee shop** as the main one. Add **Cafe**, **Espresso bar** and **Breakfast restaurant**.
3. **Attributes** (Edit profile, then More): drive-through, dine-in, takeout, Wi-Fi, **Identifies as veteran-owned**, **Identifies as women-owned**, kid-friendly, gluten-free options.
4. **Links.** Website: `https://www.thecoffeecompound.com/`. Menu: `https://www.thecoffeecompound.com/menu/`.
5. **Holiday hours.** Set Christmas Eve, Christmas Day, New Year's Eve and New Year's Day now. Google shows a warning, "Hours might differ", on profiles without them. Add the same dates to `SPECIAL_HOURS` in `lib/site.ts` so the website matches.
6. **Review link.** Click "Ask for reviews", copy the `g.page/r/…/review` link, and paste it into `reviewUrl` in `lib/site.ts`. The same screen offers a QR code, but print a QR code for **thecoffeecompound.com/review/** instead. It forwards to Google, so the code can stay the same forever.
7. **Products.** Add these first, each with a photo and price: Frozen Hot Chocolate, Chai Chiller (Frozen Chai), Dirty Chai, Café Mocha, Latte, Bagel Breakfast Sandwich, Gluten-Free Bagels ($2.25). Those are the items reviewers mention most.

## Photos to take (in this order)

Google ranks profiles with recent owner photos higher. Add 2 or 3 a week rather than all at once.

1. Storefront from Grant Ave, in daylight, so people recognize it when driving by
2. The drive-thru window, with a car in it
3. A frozen hot chocolate with the whipped cream, held up outside
4. The bagel breakfast sandwich, cut in half
5. The counter, with a smiling barista
6. The owners (good for the About page too)
7. The interior seating
8. The muffin case in the morning

Use the same photos on the website: drop them into `public/assets/img/` with the existing file names.

## Weekly posts (copy one each week)

Add a photo to every post. Use the "Call" or "Learn more" button pointing to the menu page.

1. **Cold out, warm in.** Grant Ave mornings are chilly. Swing through the drive-thru for a hot mocha or a dirty chai and keep your hands warm all the way to work. Open 7:30 AM weekdays.
2. **The one everyone talks about.** Our homemade frozen hot chocolate, topped with whipped cream we make from scratch. Ask any regular. ❄️☕
3. **Breakfast, handled.** A hot bagel breakfast sandwich and a drip coffee, ready at the window. Downtown Ogden's quickest breakfast, Mon–Fri from 7:30.
4. **Gluten-free? We've got you.** Gluten-free bagels and muffins, $2.25 each, every day we're open.
5. **Veteran- and woman-owned, Ogden-made.** Every cup you buy here supports a local family business on Grant Avenue. Thank you, Ogden.
6. **Bring the kids.** Steamers, chocolate milk, Italian sodas and frozen hot chocolate. Little ones get their own "coffee" date too.
7. **Holiday hours.** (Post a week before each holiday with the exact hours.)
8. **New year, same great cup.** Thanks for an amazing year, Ogden. See you at the window in 2027.

Then rotate: one drink, one food, one "about us", one practical post (hours, parking, drive-thru).

## Replying to reviews

Reply to every review within a few days. Mention what the person ordered, and keep it short and human. Google shows replies on the profile, and other customers read them.

**5 stars:**
> Thanks so much, [first name]! So glad you loved the [drink they mentioned]. See you at the window next time! – Yvette & the Compound crew

**5 stars, no details:**
> Thank you for the kind words, [first name]! It means a lot to a small, local shop. Come back soon!

**3 or 4 stars:**
> Thanks for stopping in, [first name], and for the honest feedback. We'd love to make your next visit a 5. Ask for [owner name] next time, and your drink's on us.

**1 or 2 stars:**
> [First name], we're sorry your visit wasn't what it should have been. That's not the experience we want for anyone. Please call us at (801) 317-4880 so we can make it right.

Never argue in a reply, and don't offer anything in exchange for changing a review.

## Getting more reviews (fair, Google-approved)

- **Ask out loud.** When a regular says "this is so good", reply: "That makes our day. Would you mind saying that on Google? It really helps us." Then point at the QR code.
- **QR code** for `thecoffeecompound.com/review/` at the register, on the drive-thru window, and on a small table card.
- **Ask everyone**, not only happy customers, and **never give discounts for reviews**. Google can remove reviews that break these rules.
- A steady 2 or 3 new reviews a week beats a burst of 20 followed by silence.

## Monthly routine (15 minutes)

- [ ] 4 posts (one a week)
- [ ] 8 or more new photos
- [ ] Reply to any new reviews
- [ ] Update the rating and count in `SITE.google` in `lib/site.ts`
- [ ] Holiday hours for the coming month, on Google and in `SPECIAL_HOURS`
- [ ] Check Performance in the profile: calls, direction requests and website clicks. Watch how they change.
