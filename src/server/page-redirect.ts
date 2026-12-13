import { localePath } from "../i18n/locale";
import type { Lang } from "../i18n/languages";
import type { StudioDatabase } from "./studio-messages";
import { publicPosts, publicProjects } from "./studio-content";

const aliases = new Map([
  ["/projects/pekmen", "pekmen-net"],
  ["/blog/cfmoto-450sr-10000-km", "cfmoto-450sr-25854-km"],
]);

/** Only redirect public page reads. Avoid both database reads on canonical
 * requests and permanent redirects to missing or archived detail pages. */
export async function pageRedirect(
  method: string, pathname: string, lang: Lang, path: string, db?: StudioDatabase,
): Promise<string | undefined> {
  if (method !== "GET" && method !== "HEAD") return;
  if (!/^\/(?:about|contact|appointment|terms|privacy|(?:projects|blog)(?:\/[a-z0-9-]+)?)?$/.test(path)) return;

  const canonical = localePath(lang, path);
  const alias = aliases.get(path);
  if (pathname === canonical && !alias) return;

  const [, section, slug] = path.split("/");
  if (slug) {
    const entries = section === "projects" ? await publicProjects(db) : await publicPosts(db);
    // A published Studio entry wins even if its slug was previously an alias.
    if (!entries.some(entry => entry.slug === slug)) {
      if (!alias || !entries.some(entry => entry.slug === alias)) return;
      return localePath(lang, "/" + section + "/" + alias);
    }
  }
  return pathname === canonical ? undefined : canonical;
}
