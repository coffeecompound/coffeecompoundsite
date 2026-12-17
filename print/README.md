# Print files

`review-qr.svg` / `review-qr.png` encode https://www.thecoffeecompound.com/review/, which the Worker forwards (302) to
`SITE.reviewUrl` in lib/site.ts. Change that link and every printed code follows; no reprint needed.

Use them on a counter sign, a card at the drive-thru window, and receipts. Don't offer discounts or freebies for
reviews: Google's policy forbids incentivized reviews.

The code only works once www.thecoffeecompound.com points at this site (it still serves the old Webflow site).
