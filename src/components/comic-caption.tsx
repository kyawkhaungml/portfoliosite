import { cn } from "@/lib/utils";

/**
 * Comic-book caption box: yellow panel, dark outline, hand-lettered caps,
 * with offset cyan / red edges like misregistered print.
 */
export function ComicCaption({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "inline-block border-2 border-[#1b1530] bg-[#f3d735] px-3 py-2 font-comic text-sm font-bold uppercase italic leading-[1.15] tracking-wide text-[#1b1530] md:px-5 md:py-3 md:text-lg lg:text-xl",
        "shadow-[-3px_-3px_0_0_#2fb4f0,3px_3px_0_0_#a3122f] md:shadow-[-5px_-5px_0_0_#2fb4f0,5px_5px_0_0_#a3122f]",
        className
      )}
    >
      {children}
    </p>
  );
}
