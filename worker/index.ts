// Cloudflare Worker entry. Static pages come from ./out (the Next.js export) through the ASSETS binding.
// Every request passes through here first (run_worker_first in wrangler.toml) so the workers.dev copy of the site
// can be kept out of Google and, once the real domain points here, sent there with a 301.
import { handleContact, type Env as ContactEnv } from "./contact";
import { SITE } from "../lib/site";

interface Env extends ContactEnv {
  ASSETS: { fetch(request: Request): Promise<Response> };
  /** The one address Google should index, e.g. https://www.thecoffeecompound.com */
  CANONICAL_ORIGIN?: string;
  /** "true" once the real domain serves this Worker: then every other hostname 301s to CANONICAL_ORIGIN. */
  REDIRECT_TO_CANONICAL?: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const canonical = env.CANONICAL_ORIGIN ? new URL(env.CANONICAL_ORIGIN) : null;
    const offCanonical = canonical !== null && url.hostname !== canonical.hostname && url.hostname !== "localhost" && url.hostname !== "127.0.0.1";

    if (offCanonical && env.REDIRECT_TO_CANONICAL === "true" && (request.method === "GET" || request.method === "HEAD")) {
      return Response.redirect(`${canonical.origin}${url.pathname}${url.search}`, 301);
    }

    // Short link printed on the counter QR code, drive-thru card and receipts. A 302 (not 301) so phones never
    // cache it: change SITE.reviewUrl and every printed code follows the next time it's scanned.
    if (url.pathname === "/review" || url.pathname === "/review/") {
      return new Response(null, { status: 302, headers: { Location: SITE.reviewUrl, "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });
    }

    if (url.pathname === "/api/contact" || url.pathname === "/api/contact/") {
      if (request.method !== "POST") return new Response("Method Not Allowed", { status: 405, headers: { Allow: "POST" } });
      return handleContact(request, env);
    }

    const res = await env.ASSETS.fetch(request);
    if (!url.hostname.endsWith(".workers.dev")) return res;
    // Preview copy (*.workers.dev only): serve it, but tell search engines not to index it.
    const out = new Response(res.body, res);
    out.headers.set("X-Robots-Tag", "noindex, nofollow");
    return out;
  },
};
