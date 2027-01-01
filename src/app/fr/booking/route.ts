import { renderSite } from "@/site/render";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const GET = () => renderSite("booking", "fr");
