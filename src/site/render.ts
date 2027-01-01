import { PAGE_SEO, PAGE_SEO_TR, absoluteUrl, personJsonLd, tattooBusinessJsonLd, websiteJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { BODY } from "./body";
import { AUTO_LANGUAGE, translateCard, translateMarkup, type Lang } from "./language";
import tr from "./tr.json";
import { DEFAULTS, readCards, type Card } from "./cards";

/** The address of each section. All of them open the same page, scrolled to that section. */
const START = { home: "", works: "works", design: "designs", guest: "guest", booking: "booking" } as const;

const esc = (v: unknown) => String(v ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const json = (v: unknown) => JSON.stringify(v).replace(/</g, "\\u003c");
const visible = (cards: Card[], sec: string) =>
  cards.filter((c) => c.sec === sec && c.st !== "hide").sort((a, b) => Number(a.n ?? 0) - Number(b.n ?? 0));

/** Tour dates as events, so search engines can show them. */
function tourJsonLd(cards: Card[]) {
  const today = new Date().toISOString().slice(0, 10);
  const stops = visible(cards, "guest").filter((c) => c.from && String(c.to || c.from) >= today && c.st !== "sold");
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Tattoo tour dates",
    itemListElement: stops.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Event",
        name: `${SITE.artist} tattoo guest spot, ${c.city || c.t}`,
        startDate: c.from,
        endDate: c.to || c.from,
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        location: { "@type": "Place", name: c.city || c.t, address: c.city || c.t },
        performer: { "@id": `${SITE.url}#person` },
        url: absoluteUrl("/booking"),
      },
    })),
  };
}

/** The same content as plain text, for browsers and crawlers that run no script. */
function plain(all: Card[], lang: Lang) {
  const cards = lang === "tr" ? all.map(translateCard) : all;
  const [worksTitle, citiesTitle, contactTitle] =
    lang === "tr" ? [tr.Works, tr.Cities, tr.Contact] : ["Works", "Cities", "Contact"];
  const works = visible(cards, "works")
    .map((c) => `<li>${esc(c.s || c.t)}${c.story ? ` ${esc(c.story)}` : ""}</li>`)
    .join("");
  const cities = visible(cards, "guest")
    .filter((c) => !c.cover)
    .map((c) => `<li>${esc(c.city || c.t)} ${esc(c.from ? `${c.from} – ${c.to || c.from}` : c.s)}</li>`)
    .join("");
  const links = visible(cards, "links")
    .map((c) => `<li><a href="${esc(c.url)}">${esc(c.t)}</a></li>`)
    .join("");
  return `<noscript><div style="position:fixed;inset:0;z-index:99;overflow:auto;padding:24px;background:#121212;color:#fff"><h1>${esc(SITE.name)}</h1><p>${esc(visible(cards, "story")[0]?.s)}</p><h2>${worksTitle}</h2><ul>${works}</ul><h2>${citiesTitle}</h2><ul>${cities}</ul><h2>${contactTitle}</h2><ul>${links}</ul></div></noscript>`;
}

export async function renderSite(page: keyof typeof START, lang: Lang = "en") {
  const turkish = lang === "tr";
  const seo = turkish ? PAGE_SEO_TR[page] : PAGE_SEO[page];
  let cards = DEFAULTS;
  let cache = "public, max-age=0, s-maxage=30, stale-while-revalidate=300";
  try {
    cards = await readCards();
  } catch (e) {
    // The page still opens with the built-in content if the database can't be reached.
    console.error("Site content could not be read", e);
    cache = "no-store";
  }
  const title = esc(seo.title);
  const description = esc(seo.description);
  const url = esc(absoluteUrl(seo.path));
  const urlEn = esc(absoluteUrl(PAGE_SEO[page].path));
  const urlTr = esc(absoluteUrl(PAGE_SEO_TR[page].path));
  const image = esc(absoluteUrl("/opengraph-image.jpg"));
  const ld = [personJsonLd(), tattooBusinessJsonLd(), websiteJsonLd(), tourJsonLd(cards)]
    .map((d) => `<script type="application/ld+json">${json(d)}</script>`)
    .join("");
  const html = `<!DOCTYPE html>
<html lang="${lang}" data-start="${START[page]}"><head><meta charset="utf-8">${turkish ? "" : `<script>${AUTO_LANGUAGE}</script>`}<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}"><link rel="canonical" href="${url}"><link rel="alternate" hreflang="en" href="${urlEn}"><link rel="alternate" hreflang="tr" href="${urlTr}"><link rel="alternate" hreflang="x-default" href="${urlEn}">
<meta name="robots" content="index,follow,max-image-preview:large"><meta name="theme-color" content="#121212">
<meta property="og:type" content="website"><meta property="og:locale" content="${turkish ? "tr_TR" : "en_US"}"><meta property="og:site_name" content="${esc(SITE.name)}"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:url" content="${url}"><meta property="og:image" content="${image}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/icon.png"><link rel="manifest" href="/manifest.webmanifest">
<link rel="preload" href="/fi/m/dm-sans.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/fi/app.css">
${ld}</head><body>
${turkish ? translateMarkup(BODY) : BODY}
${plain(cards, lang)}
<script type="application/json" id="base">${json(cards)}</script>${turkish ? `
<script type="application/json" id="tr">${json(tr)}</script>` : ""}
<script src="/fi/app.js"></script>
</body></html>`;
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": cache } });
}
