import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import defaults from "./default-cards.json";

/** One card of the public site: a work, city, design, link… The fields are the ones the editing panel writes. */
export type Card = { id: string; sec: string; t: string } & Record<string, string | number | boolean>;

const DEFAULTS = defaults as unknown as Card[];
const SECTIONS = ["story", "works", "guest", "designs", "links", "sponsors"];
const STATES = ["auto", "open", "sold", "hide"];
const TEXT: Record<string, number> = { t: 120, s: 1000, city: 80, studio: 120, story: 6000, facts: 1000, t_tr: 120, s_tr: 1000, story_tr: 6000, facts_tr: 1000 };
const NUMBERS = ["n", "h", "p", "q"];
const FLAGS = ["lt", "tint", "cover"];

/** Keeps known fields only, so nothing unexpected reaches the page. Returns an error text for the panel. */
export function cleanCard(input: unknown): { data: Record<string, string | number | boolean> } | { error: string } {
  if (!input || typeof input !== "object" || Array.isArray(input)) return { error: "Geçersiz kart" };
  const c = input as Record<string, unknown>;
  const data: Record<string, string | number | boolean> = {};
  if (!SECTIONS.includes(String(c.sec))) return { error: "Geçersiz bölüm" };
  data.sec = String(c.sec);
  data.st = STATES.includes(String(c.st)) ? String(c.st) : "auto";
  for (const [k, max] of Object.entries(TEXT)) {
    if (typeof c[k] === "string") {
      if ((c[k] as string).length > max) return { error: `Metin çok uzun (en fazla ${max} harf)` };
      data[k] = c[k] as string;
    }
  }
  if (!data.t) return { error: "Başlık gerekli" };
  for (const k of NUMBERS) if (typeof c[k] === "number" && Number.isFinite(c[k])) data[k] = c[k] as number;
  for (const k of FLAGS) if (typeof c[k] === "boolean") data[k] = c[k] as boolean;
  for (const k of ["from", "to"]) {
    if (!c[k]) continue;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(c[k]))) return { error: "Geçersiz tarih" };
    data[k] = String(c[k]);
  }
  if (c.img) {
    if (!/^([\w-]+\.jpg|https:\/\/[\w.-]+\.public\.blob\.vercel-storage\.com\/[\w./-]+)$/.test(String(c.img)))
      return { error: "Geçersiz fotoğraf" };
    data.img = String(c.img);
  }
  if (c.vid && /^[\w-]+\.mp4$/.test(String(c.vid))) data.vid = String(c.vid);
  for (const k of ["url", "ig"]) {
    if (!c[k]) continue;
    if (!/^(https:\/\/|mailto:)\S+$/.test(String(c[k])) || String(c[k]).length > 500) return { error: "Link https:// ile başlamalı" };
    data[k] = String(c[k]);
  }
  return { data };
}

const isMissingTable = (e: unknown) => e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2021";

/** Saved cards, or the built-in ones until the panel has saved something for the first time. */
export async function readCards(): Promise<Card[]> {
  try {
    const rows = await prisma.siteCard.findMany();
    if (rows.length === 0) return DEFAULTS;
    return rows.map((r) => ({ ...(r.data as Record<string, string | number | boolean>), id: r.id }) as Card);
  } catch (e) {
    if (isMissingTable(e)) return DEFAULTS;
    throw e;
  }
}

/**
 * The table is added on the first save, next to the existing ones, so a deploy never changes the database.
 * It matches the SiteCard model in schema.prisma, so a later `prisma db push` finds nothing to do.
 */
async function prepare() {
  await prisma.$executeRawUnsafe(
    `CREATE TABLE IF NOT EXISTS "SiteCard" ("id" TEXT NOT NULL, "data" JSONB NOT NULL, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, CONSTRAINT "SiteCard_pkey" PRIMARY KEY ("id"))`
  );
  if ((await prisma.siteCard.count()) === 0) {
    await prisma.siteCard.createMany({ data: DEFAULTS.map(({ id, ...data }) => ({ id, data })), skipDuplicates: true });
  }
}

export async function saveCard(id: string, data: Record<string, string | number | boolean>) {
  await prepare();
  await prisma.siteCard.upsert({ where: { id }, create: { id, data }, update: { data } });
}

export async function deleteCard(id: string) {
  await prepare();
  await prisma.siteCard.deleteMany({ where: { id } });
}

export { DEFAULTS };
