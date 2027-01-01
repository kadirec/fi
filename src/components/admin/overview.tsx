"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CalendarCheck, Inbox, PenLine } from "lucide-react";
import { useAdmin } from "./admin-shell";
import { SectionHeader } from "./section-header";

type Count = { all: number; new: number };
const count = (rows: { status: string }[] = []): Count => ({
  all: rows.length,
  new: rows.filter((x) => x.status === "new").length,
});

export function Overview() {
  const { authedFetch } = useAdmin();
  const [stats, setStats] = useState<{ bookings: Count; reservations: Count } | null>(null);

  useEffect(() => {
    Promise.all([
      authedFetch("/api/bookings").then((r) => r.json()),
      authedFetch("/api/design-reservations").then((r) => r.json()),
    ]).then(([b, r]) => setStats({ bookings: count(b.bookings), reservations: count(r.reservations) }));
  }, [authedFetch]);

  const cards = [
    {
      label: "Bookings",
      value: stats ? `${stats.bookings.new} new` : "—",
      hint: `${stats?.bookings.all ?? 0} total`,
      href: "/admin/booking",
      Icon: CalendarCheck,
    },
    {
      label: "Reservations",
      value: stats ? `${stats.reservations.new} new` : "—",
      hint: `${stats?.reservations.all ?? 0} total, from the old design page`,
      href: "/admin/reservations",
      Icon: Inbox,
    },
  ];
  const box =
    "group relative border border-ink-line hover:border-gold/60 transition-colors p-6 flex flex-col gap-6";
  const head = "inline-flex items-center gap-2 text-[10px] uppercase tracking-widest2 text-bone/50";

  return (
    <div>
      <SectionHeader title="Overview" hint="A quick read of the studio's current state." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <a href="/#edit" className={box}>
          <div className={head}>
            <PenLine size={14} /> Site
          </div>
          <div>
            <div className="font-display text-4xl">Edit the site</div>
            <div className="text-[11px] uppercase tracking-widest2 text-bone/40 mt-1">
              works, cities, designs, texts
            </div>
          </div>
        </a>
        {cards.map(({ label, value, hint, href, Icon }) => (
          <Link key={label} href={href} className={box}>
            <div className="flex items-center justify-between">
              <div className={head}>
                <Icon size={14} /> {label}
              </div>
              <ArrowUpRight size={16} className="text-bone/30 group-hover:text-gold transition" />
            </div>
            <div>
              <div className="font-display text-4xl">{value}</div>
              <div className="text-[11px] uppercase tracking-widest2 text-bone/40 mt-1">{hint}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
