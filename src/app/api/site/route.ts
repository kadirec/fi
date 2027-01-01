import { NextRequest, NextResponse } from "next/server";
import { isAuthorized } from "@/lib/auth";
import { readCards } from "@/site/cards";
import tr from "@/site/tr.json";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Used by the editing panel. Visitors get the cards inside the page itself. */
export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  return NextResponse.json({ cards: await readCards(), tr });
}
