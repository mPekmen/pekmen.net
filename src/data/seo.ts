import { site } from "./site";
import { LANGS, type Lang } from "../i18n/languages";
import { localePath, pick } from "../i18n/locale";

const cards = new Set([
  "projects/barber",
  "projects/boyaci",
  "projects/pekmen-net",
  "blog/cfmoto-450sr-25854-km",
]);

export function shareImage(section: "projects" | "blog", slug: string) {
  return cards.has(section + "/" + slug) ? "/share/" + slug + ".png" : "/og.png";
}

type Page = {
  lang: Lang;
  path: string;
  canonical: string;
  pageTitle: string;
  pageDescription: string;
  image: string;
  itemName?: string;
  published?: string;
};

export function pageGraph({ lang, path, canonical, pageTitle, pageDescription, image, itemName, published }: Page) {
  const root = site.url + "/";
  const person = { "@id": root + "#person" };
  const website = { "@id": root + "#website" };
  const page = { "@id": canonical + "#page" };
  const item = { "@id": canonical + (published ? "#article" : "#project") };
  const profile = path === "/about/";
  const section = path.split("/")[1];
  const label = section === "projects"
    ? pick(lang, "Projects", "Projeler", "Projekte")
    : pick(lang, "Writing", "Yazılar", "Notizen");
  const crumbs = [
    { name: pick(lang, "Home", "Ana sayfa", "Startseite"), item: site.url + localePath(lang, "/") },
    ...(itemName ? [{ name: label, item: site.url + localePath(lang, "/" + section) }] : []),
    { name: itemName || (profile ? pick(lang, "About", "Hakkımda", "Über mich") : pageTitle.replace(/ — Pekmen$/, "")), item: canonical },
  ];
  const breadcrumb = path === "/" ? undefined : { "@id": canonical + "#breadcrumb" };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...person, "@type": "Person", name: site.name, url: root, email: site.email,
        jobTitle: pick(lang, "Full-stack developer", "Full-stack geliştirici", "Full-Stack-Entwickler"),
        knowsAbout: ["Web development", "Infrastructure", "TypeScript", "Astro", "Flutter"],
        address: { "@type": "PostalAddress", addressLocality: "Istanbul", addressCountry: "TR" },
        sameAs: site.socials.map(social => social.href),
      },
      {
        ...website, "@type": "WebSite", name: site.name, alternateName: "pekmen.net",
        url: root, publisher: person, inLanguage: LANGS,
      },
      {
        ...page, "@type": profile ? "ProfilePage" : "WebPage", url: canonical, name: pageTitle,
        description: pageDescription, inLanguage: lang, isPartOf: website, author: person,
        mainEntity: profile ? person : itemName ? item : undefined, breadcrumb,
      },
      ...(breadcrumb ? [{
        ...breadcrumb, "@type": "BreadcrumbList",
        itemListElement: crumbs.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, ...crumb })),
      }] : []),
      ...(itemName ? [{
        ...item, "@type": published ? "BlogPosting" : "CreativeWork",
        name: itemName, headline: published ? itemName : undefined, datePublished: published,
        author: person, publisher: person, mainEntityOfPage: page, url: canonical,
        description: pageDescription, image, inLanguage: lang,
      }] : []),
    ],
  };
}
