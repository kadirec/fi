import de from "./de.json";
import es from "./es.json";
import fr from "./fr.json";
import tr from "./tr.json";
import type { Card } from "./cards";

/** Every language besides English has its own address (/tr, /de ...) and a dictionary keyed by the English text. */
export const DICTIONARIES: Record<Exclude<Lang, "en">, Record<string, string>> = { tr, de, fr, es };
export const LANGS = ["en", "tr", "de", "fr", "es"] as const;
export type Lang = (typeof LANGS)[number];
export const LOCALES: Record<Lang, string> = { en: "en_US", tr: "tr_TR", de: "de_DE", fr: "fr_FR", es: "es_ES" };

const keep = (text: string, found?: string) => (found ? text.replace(text.trim(), () => found) : text);

/** The static markup in another language. The owner's panel at the end is already in Turkish. */
export function translateMarkup(html: string, lang: Lang) {
  if (lang === "en") return html;
  const dict = DICTIONARIES[lang];
  return html
    .replace(/>([^<>]*[A-Za-z][^<>]*)</g, (_, text: string) => `>${keep(text, dict[text.trim()])}<`)
    .replace(/ (placeholder|aria-label|title)="([^"]+)"/g, (_, name: string, text: string) => ` ${name}="${dict[text] ?? text}"`);
}

/** A card's own translated text comes first, then the dictionary, then the English text. Same rule as loc() in app.js. */
export function translateCard(card: Card, lang: Lang): Card {
  if (lang === "en") return card;
  const own = card as Record<string, unknown>;
  const out: Record<string, unknown> = { ...card };
  for (const k of ["t", "s", "city", "story", "facts"]) {
    const text = own[k];
    if (typeof text === "string" && text) out[k] = own[`${k}_${lang}`] || DICTIONARIES[lang][text] || text;
  }
  return out as Card;
}

/**
 * Runs first on every English page. Opens the page in the browser's language if the site has it, unless the visitor
 * chose a language in the header. Any other language stays on English. It runs in the browser because the pages are
 * cached and shared between visitors.
 */
export const AUTO_LANGUAGE =
  "(function(){var l='';try{l=localStorage.getItem('fi.lang')||''}catch(e){}l=(l||navigator.language||'').slice(0,2).toLowerCase();if(/^(tr|de|fr|es)$/.test(l)&&!new RegExp('^'+location.origin+'/(tr|de|fr|es)(/|$)').test(document.referrer))location.replace('/'+l+location.pathname.replace(/\\/$/,'')+location.search+location.hash)})()";
