"use client";

import { useEffect, useRef, useState } from "react";

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
type Calendar = { total: number; days: Day[] };

// Public, unauthenticated mirror of the GitHub profile contribution calendar.
const API = "https://github-contributions-api.jogruber.de/v4";

const LEVEL_CLASS = [
  "bg-zanah/[0.06]",
  "bg-my-green/30",
  "bg-my-green/55",
  "bg-my-green/80",
  "bg-my-green",
] as const;

/**
 * Hover card with the last year of GitHub contributions. Rendered inside a
 * `group` wrapper around the GitHub icon; it appears on hover / keyboard focus
 * and loads its data the first time `active` becomes true.
 */
export default function GithubPopover({
  username,
  active,
}: {
  username: string;
  active: boolean;
}) {
  const [calendar, setCalendar] = useState<Calendar | null>(null);
  const [failed, setFailed] = useState(false);
  const requested = useRef(false);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active || requested.current) return;
    requested.current = true;
    fetch(`${API}/${username}?y=last`)
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: { total: { lastYear: number }; contributions: Day[] }) =>
        setCalendar({ total: data.total.lastYear, days: data.contributions })
      )
      .catch(() => setFailed(true));
  }, [active, username]);

  // Start scrolled to the most recent weeks.
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [calendar]);

  // Pad the first week so every column runs Sunday to Saturday.
  const leading = calendar?.days.length
    ? new Date(`${calendar.days[0].date}T00:00:00Z`).getUTCDay()
    : 0;

  return (
    <div
      className="pointer-events-none absolute bottom-full left-1/2 z-30 hidden -translate-x-1/2 pb-3 text-left opacity-0 transition-opacity duration-200 group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100 sm:block"
      role="tooltip"
    >
      <div className="relative w-[340px] rounded-2xl border border-zanah/15 bg-black/85 p-4 font-mono text-xs font-normal not-italic text-zanah shadow-2xl backdrop-blur-md md:w-[440px]">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://github.com/${username}.png?size=64`}
              alt=""
              className="size-7 rounded-full ring-1 ring-zanah/20"
            />
            <span className="text-sm">@{username}</span>
          </div>
          <span className="text-zanah/50">
            {calendar ? `${calendar.total.toLocaleString("en-US")} contributions` : ""}
          </span>
        </div>

        <div
          ref={scroller}
          className="mt-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {calendar ? (
            <div className="grid w-max grid-flow-col grid-rows-7 gap-[3px]">
              {Array.from({ length: leading }, (_, i) => (
                <span key={`pad-${i}`} className="size-[11px]" />
              ))}
              {calendar.days.map((day) => (
                <span
                  key={day.date}
                  title={`${day.count} on ${day.date}`}
                  className={`size-[11px] rounded-[2px] ${LEVEL_CLASS[day.level]}`}
                />
              ))}
            </div>
          ) : (
            <p className="flex h-[95px] items-center justify-center text-zanah/40">
              {failed ? "couldn't load contributions" : "loading…"}
            </p>
          )}
        </div>

        <div className="mt-3 flex items-center justify-between text-[10px] text-zanah/40">
          <span>← scroll back in time</span>
          <span className="flex items-center gap-1">
            less
            {LEVEL_CLASS.map((cls) => (
              <span key={cls} className={`size-[9px] rounded-[2px] ${cls}`} />
            ))}
            more
          </span>
        </div>

        {/* Pointer towards the icon. */}
        <span className="absolute -bottom-[6px] left-1/2 size-3 -translate-x-1/2 rotate-45 border-b border-r border-zanah/15 bg-black/85" />
      </div>
    </div>
  );
}
