"use client";

import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { useState } from "react";

type NavItem = {
  id: string;
  label: string;
  /** Shorter label used on small screens; omitted items are desktop-only. */
  mobileLabel?: string;
  target: { section: string } | { route: string };
};

const ITEMS: NavItem[] = [
  { id: "home", label: "home", target: { section: "home" } },
  {
    id: "projects",
    label: "things I've built",
    mobileLabel: "work",
    target: { section: "projects" },
  },
  {
    id: "experience",
    label: "experience",
    mobileLabel: "experience",
    target: { section: "experience" },
  },
  { id: "about", label: "about", mobileLabel: "about", target: { section: "about" } },
  { id: "blog", label: "blog", mobileLabel: "blog", target: { route: "/blog" } },
];

export default function TopNav() {
  const router = useRouter();
  const [hovered, setHovered] = useState<string | null>(null);
  const active = hovered ?? "home";

  const go = (item: NavItem) => {
    if ("section" in item.target) {
      document
        .getElementById(item.target.section)
        ?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    // Fade the page out before changing route.
    const route = item.target.route;
    document.querySelector("main")?.classList.add("animate-fade-out");
    setTimeout(() => router.push(route), 300);
  };

  const renderItem = (item: NavItem, label: string) => (
    <button
      key={item.id}
      type="button"
      onClick={() => go(item)}
      onMouseEnter={() => setHovered(item.id)}
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "whitespace-nowrap transition-colors",
        active === item.id ? "gradient" : "text-zanah"
      )}
    >
      &lt;{label}&gt;
    </button>
  );

  return (
    <>
      <nav className="hidden justify-end gap-10 px-10 pt-8 text-sm font-medium sm:flex lg:px-16 lg:text-base">
        {ITEMS.map((item) => renderItem(item, item.label))}
      </nav>
      <nav className="flex justify-center gap-5 px-6 pb-2 pt-6 text-sm font-medium sm:hidden">
        {ITEMS.filter((item) => item.mobileLabel).map((item) =>
          renderItem(item, item.mobileLabel!)
        )}
      </nav>
    </>
  );
}
