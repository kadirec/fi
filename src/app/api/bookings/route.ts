import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAuthorized } from "@/lib/auth";
import { notifyBooking } from "@/lib/notify";
import { SITE } from "@/lib/site";
import { deleteImage, EXT_BY_TYPE, saveBookingPhoto } from "@/lib/upload";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status") ?? undefined;
  const bookings = await prisma.booking.findMany({
    where: status ? { status } : undefined,
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ bookings });
}

const MAX_PHOTOS = 10;
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(req: NextRequest) {
  const form = await req.formData().catch(() => null);
  if (!form) return bad("form data required");
  const field = (k: string, max = 200) => {
    const v = form.get(k);
    return typeof v === "string" ? v.replace(/\r\n/g, "\n").trim().slice(0, max) : "";
  };
  // Hidden field that people never see. Bots that fill it get a normal answer and nothing is saved.
  if (field("website")) return NextResponse.json({ ok: true }, { status: 201 });

  const name = field("name").replace(/\s+/g, " ");
  const email = field("email");
  const phone = field("phone", 60);
  const city = field("city");
  const idea = field("idea", 8000);
  if (!name || !city || !idea) return bad("name, city and idea are required");
  if (!/^[^\s@<>",]+@[^\s@<>",]+\.[^\s@<>",]+$/.test(email)) return bad("a valid email is required");
  if (!(Number(field("age")) >= 18)) return bad("18 or older only");
  if (field("privacy") !== "Yes") return bad("privacy policy must be accepted");

  const photos = ["photo", "reference"].flatMap((kind) =>
    form.getAll(kind).flatMap((f) => (f instanceof File && f.size > 0 ? [{ kind, file: f }] : []))
  );
  if (photos.length > MAX_PHOTOS) return bad("too many photos");
  if (photos.some((p) => !EXT_BY_TYPE[p.file.type])) return bad("photos must be jpg, png, webp or heic");

  const recent = await prisma.booking.count({
    where: { email, createdAt: { gt: new Date(Date.now() - 60 * 60 * 1000) } },
  });
  if (recent >= 5) return bad("too many requests, please try again later", 429);

  const urls: string[] = [];
  try {
    for (const p of photos) urls.push(await saveBookingPhoto(p.file));
    const links = (kind: string) => urls.filter((_, i) => photos[i].kind === kind).join("\n");
    // Health details are kept only with the separate consent.
    const health = field("health_consent") === "Yes" ? field("health", 2000) : "";
    const details = [
      ["Age", field("age")],
      ["Instagram", field("instagram")],
      ["Dates", [field("from"), field("to")].filter(Boolean).join(" – ")],
      ["First tattoo", field("first_tattoo")],
      ["Size", field("size")],
      ["Site language", field("language", 20)],
    ]
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n");
    const text = [
      idea,
      details,
      field("more", 4000) && `More: ${field("more", 4000)}`,
      health && `Health: ${health}`,
      links("photo") && `Photos of the area:\n${links("photo")}`,
      links("reference") && `References:\n${links("reference")}`,
    ]
      .filter(Boolean)
      .join("\n\n");

    await prisma.booking.create({ data: { name, email, phone: phone || null, city, idea: text, status: "new" } });
    await notifyBooking(
      `New request: ${name}, ${city}`.slice(0, 200),
      `${[name, email, phone, city].filter(Boolean).join("\n")}\n\n${text}\n\nAll requests: ${SITE.url}/admin/booking`,
      email
    );
  } catch (e) {
    console.error("Booking failed", e);
    await Promise.all(urls.map(deleteImage));
    return bad("could not save the request", 500);
  }
  // "saved" tells the page that this was a real request, so it is counted once as a lead.
  return NextResponse.json({ ok: true, saved: true }, { status: 201 });
}
