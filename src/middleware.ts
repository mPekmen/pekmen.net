import { defineMiddleware } from "astro:middleware";
import { env } from "cloudflare:workers";
import type { APIContext, MiddlewareNext } from "astro";
import { DEFAULT_LANG, isLang } from "./i18n/languages";
import { normalisePath } from "./i18n/locale";
import { pageRedirect } from "./server/page-redirect";
import type { StudioDatabase } from "./server/studio-messages";
import { site } from "./data/site";

/**
 * English lives at the unprefixed URL; Turkish and German live under `/tr/`
 * and `/de/`. The pages themselves are language-agnostic and read the active
 * locale from `Astro.locals.lang`, so localized requests are rewritten to the
 * unprefixed route without changing the address in the browser.
 */

/** Language-neutral routes that must never receive a locale prefix. */
const NEUTRAL_ROUTES = new Set(["api", "admin", "studio"]);

/**
 * Headers every response carries. HSTS is safe here: the site is HTTPS-only
 * behind Cloudflare and `includeSubDomains` matches the zone.
 */
const HEADER_CSP =
  "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'";

const SECURITY_HEADERS: Record<string, string> = {
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy":
    "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  "Cross-Origin-Opener-Policy": "same-origin",
  // frame-ancestors and friends cannot live in the CSP <meta> Astro emits,
  // so they travel as a second, header-only policy.
  "Content-Security-Policy": HEADER_CSP,
};

function redirectTo(pathname: string, search: string, origin: string): Response {
  const location = new URL(origin);
  location.pathname = pathname;
  location.search = search;
  return new Response(null, {
    status: 301,
    headers: { Location: location.href },
  });
}

async function handle(context: APIContext, next: MiddlewareNext): Promise<Response> {
  const { pathname, search, origin } = context.url;
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) return next();

  const [first, ...rest] = segments;

  const locale = isLang(first) ? first : null;
  const neutralPath = locale ? rest : segments;
  const studioRequest = neutralPath[0] === "admin" || neutralPath[0] === "studio" ||
    (neutralPath[0] === "api" && neutralPath[1] === "admin");
  if (studioRequest && origin !== site.url && !["localhost", "127.0.0.1", "[::1]"].includes(context.url.hostname)) {
    return new Response("Not found", { status: 404 });
  }
  if (neutralPath[0] === "admin") {
    const suffix = neutralPath.slice(1);
    return redirectTo(`/studio${suffix.length ? "/" + (suffix.join("/") === "system" ? "settings" : suffix.join("/")) : ""}`, search, origin);
  }
  if (NEUTRAL_ROUTES.has(first!)) return next();

  if (locale && NEUTRAL_ROUTES.has(rest[0]!)) {
    return redirectTo("/" + rest.join("/"), search, origin);
  }

  const path = "/" + neutralPath.join("/");
  const destination = await pageRedirect(
    context.request.method, pathname, locale ?? DEFAULT_LANG, path, context.locals.studioMessages,
  );
  if (destination) return redirectTo(destination, search, origin);
  if (!locale) return next();

  // Render the unprefixed page at the localized URL.
  context.locals.lang = locale;
  return context.rewrite(
    new URL(normalisePath(path) + search, origin),
  );
}

/** Admin and API responses must never be stored or indexed. */
function isPrivate(pathname: string): boolean {
  const [first, second] = pathname.split("/").filter(Boolean);
  return NEUTRAL_ROUTES.has((isLang(first) ? second : first) ?? "");
}

export const onRequest = defineMiddleware(async (context, next) => {
  context.locals.bookingCoordinator = env.BOOKING_COORDINATOR;
  context.locals.studioMessages = (env as typeof env & { STUDIO_MESSAGES?: StudioDatabase }).STUDIO_MESSAGES;
  const response = await handle(context, next);
  const headers = new Headers(response.headers);

  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    if (!headers.has(name)) headers.set(name, value);
  }

  // Astro emits its own CSP header for HTML pages; add the directives that
  // only make sense in a header (frame-ancestors) as a second policy.
  const csp = headers.get("Content-Security-Policy");
  if (csp && !csp.includes("frame-ancestors")) {
    headers.set("Content-Security-Policy", `${csp}, ${HEADER_CSP}`);
  }

  if (isPrivate(context.url.pathname)) {
    headers.set("Cache-Control", "no-store");
    headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  if (context.locals.studioMessages) {
    const segments = context.url.pathname.split("/").filter(Boolean);
    const root = isLang(segments[0]) ? segments[1] : segments[0];
    if (!root || ["projects", "blog", "sitemap.xml", "sitemap-index.xml", "rss.xml"].includes(root)) {
      headers.set("Cache-Control", "no-store");
    }
  }

  // 204/304 must not carry a body; passing one would throw.
  const body =
    response.status === 204 || response.status === 304 ? null : response.body;

  return new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
});
