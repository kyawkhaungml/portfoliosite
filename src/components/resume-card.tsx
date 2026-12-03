"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import React from "react";

interface ResumeCardProps {
  logoUrl: string;
  altText: string;
  title: string;
  subtitle?: string;
  location?: string;
  href?: string;
  period: string;
  description?: readonly string[];
}

/** One row of the experience / education list. Rows with bullets expand on click. */
export const ResumeCard = ({
  logoUrl,
  altText,
  title,
  subtitle,
  location,
  href,
  period,
  description,
}: ResumeCardProps) => {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const expandable = !!description?.length;

  return (
    <div className="border-b border-zanah/10 transition-colors hover:border-zanah/30">
      <div
        role={expandable ? "button" : undefined}
        tabIndex={expandable ? 0 : undefined}
        aria-expanded={expandable ? isExpanded : undefined}
        onClick={expandable ? () => setIsExpanded((v) => !v) : undefined}
        onKeyDown={
          expandable
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setIsExpanded((v) => !v);
                }
              }
            : undefined
        }
        className={cn("flex items-center gap-4 py-5", expandable && "cursor-pointer")}
      >
        <div className="size-11 flex-none overflow-hidden rounded-lg bg-white ring-1 ring-zanah/10">
          {/* Logos include remote URLs, so a plain img avoids next/image host config. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoUrl} alt={altText} className="size-full object-contain" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-x-4 gap-y-0.5 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-body text-base font-semibold leading-snug sm:text-lg">
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="group/link hover:underline hover:underline-offset-4"
                >
                  {title}{" "}
                  <span className="inline-block text-sm text-zanah/40 transition-transform group-hover/link:translate-x-1">
                    ↗
                  </span>
                </a>
              ) : (
                title
              )}
            </h3>
            <span className="flex-none font-mono text-xs text-zanah/40">{period}</span>
          </div>
          <div className="mt-0.5 flex flex-wrap items-baseline gap-x-3 font-mono text-xs text-zanah/60">
            {subtitle && <span>{subtitle}</span>}
            {location && <span className="text-zanah/35">{location}</span>}
          </div>
        </div>

        {expandable && (
          <span
            aria-hidden
            className={cn(
              "flex-none font-mono text-sm text-zanah/40 transition-transform duration-300",
              isExpanded && "rotate-45"
            )}
          >
            +
          </span>
        )}
      </div>

      {expandable && (
        <motion.div
          initial={false}
          animate={{ opacity: isExpanded ? 1 : 0, height: isExpanded ? "auto" : 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden"
        >
          <ul className="list-disc space-y-2 pb-6 pl-[4.75rem] pr-2 font-body text-sm leading-relaxed text-zanah/70 marker:text-zanah/30">
            {description!.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </motion.div>
      )}
    </div>
  );
};
