import { cn } from "@/lib/utils";
import Image from "next/image";

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  image?: string;
  links?: readonly {
    type: string;
    href: string;
    icon?: React.ReactNode;
  }[];
  /** Show the whole image (for logos) instead of cropping it to fill the tile. */
  imageContain?: boolean;
  /** Wide, more spacious variant used for the first project. */
  featured?: boolean;
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  image,
  links,
  imageContain = false,
  featured = false,
  className,
}: Props) {
  return (
    <article
      className={cn(
        "group relative flex flex-col rounded-xl border border-zanah/10 bg-my-grey transition-all duration-300 hover:-translate-y-1 hover:border-zanah/25",
        featured ? "px-6 py-6 sm:px-8 sm:py-7" : "px-5 py-5",
        className
      )}
    >
      <div className="flex items-center gap-3">
        {image && (
          <div className="size-10 flex-none overflow-hidden rounded-lg bg-white ring-1 ring-zanah/10">
            <Image
              src={image}
              alt=""
              width={80}
              height={80}
              className={cn("size-full", imageContain ? "object-contain" : "object-cover")}
            />
          </div>
        )}
        <div className="min-w-0">
          <h3
            className={cn(
              "font-bold leading-tight",
              featured ? "text-xl sm:text-2xl" : "text-base sm:text-lg"
            )}
          >
            {/* Stretched link: the whole card opens the project. */}
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="gradient after:absolute after:inset-0 after:content-['']"
            >
              {title}
            </a>
          </h3>
          <time className="font-mono text-[11px] text-zanah/40">{dates}</time>
        </div>
      </div>

      <p
        className={cn(
          "mt-4 flex-1 font-body leading-relaxed",
          featured
            ? "max-w-4xl text-sm text-zanah/80 sm:text-base"
            : "text-xs text-zanah/70 sm:text-sm"
        )}
      >
        {description}
      </p>

      <p className="mt-4 font-mono text-[10px] leading-relaxed text-zanah/40 sm:text-[11px]">
        {tags.join(" · ")}
      </p>

      {links && links.length > 0 && (
        <div className="relative z-10 mt-4 flex flex-wrap gap-2">
          {links.map((link) => (
            <a
              key={link.href + link.type}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-zanah px-2.5 py-1 font-sans text-[11px] font-semibold text-[#0b0d1a] transition-colors hover:bg-white"
            >
              {link.icon}
              {link.type}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
