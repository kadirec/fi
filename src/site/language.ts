import tr from "./tr.json";
import type { Card } from "./cards";

export type Lang = "en" | "tr";

const DICT = tr as Record<string, string>;
const keep = (text: string, found?: string) => (found ? text.replace(text.trim(), () => found) : text);

/** Turkish version of the static markup. The owner's panel at the end is already in Turkish. */
export function translateMarkup(html: string) {
  return html
    .replace(/>([^<>]*[A-Za-z][^<>]*)</g, (_, text: string) => `>${keep(text, DICT[text.trim()])}<`)
    .replace(/ (placeholder|aria-label|title)="([^"]+)"/g, (_, name: string, text: string) => ` ${name}="${DICT[text] ?? text}"`);
}

/** A card's own Turkish text comes first, then the dictionary, then the English text. Same rule as loc() in app.js. */
export function translateCard(card: Card): Card {
  const own = card as Record<string, unknown>;
  const out: Record<string, unknown> = { ...card };
  for (const k of ["t", "s", "city", "story", "facts"]) {
    const text = own[k];
    if (typeof text === "string" && text) out[k] = own[`${k}_tr`] || DICT[text] || text;
  }
  return out as Card;
}

/**
 * Runs first on every English page. Opens the Turkish page for a Turkish browser, unless the visitor chose English
 * in the menu. It runs in the browser because the pages are cached and shared between visitors.
 */
export const AUTO_LANGUAGE =
  "(function(){var l='';try{l=localStorage.getItem('fi.lang')||''}catch(e){}if(/^tr/i.test(l||navigator.language||'')&&document.referrer.indexOf(location.origin+'/tr')!==0)location.replace('/tr'+location.pathname.replace(/\\/$/,'')+location.search+location.hash)})()";
