"use client";

import { useEffect, useRef, useState } from "react";
import { BadgeCheck } from "lucide-react";
import { LIVE_FEED } from "@/lib/landing-constants";

/**
 * V11 — Live activity feed: rotating social-proof popups,
 * "X baru mendaftar Paket Y — N mnt lalu".
 * 50 data (1 checkout asli + 49 dummy), paket acak, rata-rata 1 checkout baru tiap 2 menit.
 * Popup tampil 6 detik, lalu popup berikutnya muncul per 2 menit sekali (FEED_EVERY_MS).
 */

/** Interval popup baru — 2 menit (120.000 ms). Turunkan nilai ini bila ingin lebih sering. */
const FEED_EVERY_MS = 120000;
const FEED_VISIBLE_MS = 6000;
const FEED_LEAVE_MS = 6500;
const FEED_FIRST_MS = 6000;

export function LiveFeed() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const push = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      timers.current.push(id);
    };

    const cycle = (i: number) => {
      setIndex(i); // FIX V11: sebelumnya index tidak pernah di-update — popup selalu menampilkan data pertama
      setVisible(true);
      setLeaving(false);
      push(() => setLeaving(true), FEED_VISIBLE_MS);
      push(() => setVisible(false), FEED_LEAVE_MS);
      push(() => cycle((i + 1) % LIVE_FEED.length), FEED_EVERY_MS);
    };

    const first = window.setTimeout(() => cycle(0), FEED_FIRST_MS);
    timers.current.push(first);

    return () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
    };
  }, []);

  if (!visible) return null;
  const item = LIVE_FEED[index];

  return (
    <div
      aria-live="polite"
      className={`feed-pop ${leaving ? "is-leaving" : ""} fixed bottom-24 left-4 z-40 md:bottom-7 md:left-7`}
    >
      <div className="glass-strong gold-hairline flex max-w-[280px] items-center gap-3 rounded-2xl px-4 py-3 shadow-[0_18px_50px_-12px_rgba(76,29,149,0.3)]">
        <div className="relative shrink-0">
          <span className="avatar-ring flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#7C3AED]/35 to-[#F3F0FE]">
            <span className="font-serif-lux text-[11px] font-bold text-[#6D28D9]">
              {item.initials}
            </span>
          </span>
          <span className="live-dot absolute -right-0.5 -top-0.5 flex h-3 w-3 items-center justify-center rounded-full bg-[#25D366]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7C3AED]" />
          </span>
        </div>
        <div className="min-w-0 leading-snug">
          <p className="truncate text-[12px] font-bold text-[#241A4F]">
            {item.name}
            <span className="font-normal text-[#241A4F]/55"> · {item.city}</span>
          </p>
          <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[#6D28D9]/90">
            <BadgeCheck className="h-3 w-3 shrink-0" />
            <span className="truncate font-semibold">{item.pkg}</span>
          </p>
          <p className="mt-0.5 text-[10px] text-[#241A4F]/40">
            baru mendaftar · {item.mins} mnt lalu
          </p>
        </div>
      </div>
    </div>
  );
}
