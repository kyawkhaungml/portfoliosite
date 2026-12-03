import { ComicCaption } from "@/components/comic-caption";
import { ProjectCard } from "@/components/project-card";
import { ResumeCard } from "@/components/resume-card";
import { SectionHeading } from "@/components/section-heading";
import SocialRow from "@/components/social-row";
import TopNav from "@/components/top-nav";
import { DATA } from "@/data/resume";
import Image from "next/image";

const SECTION = "mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-20 sm:px-10 sm:py-24";

export default function Page() {
  const [featured, ...projects] = DATA.projects;
  const summary = DATA.summary.split("\n\n");
  const footerLinks = [
    DATA.contact.social.GitHub,
    DATA.contact.social.LinkedIn,
    DATA.contact.social.X,
  ];

  return (
    <main className="flex min-h-[100dvh] flex-col">
      {/* Hero */}
      <section
        id="home"
        className="relative flex min-h-[96vh] flex-col overflow-hidden sm:min-h-screen"
      >
        {/* Background art, darkened for legibility and faded into the page below. */}
        <Image
          src="/hero-bg.jpg"
          alt=""
          fill
          priority
          quality={90}
          // The image covers a full-height box, so on tall screens it is drawn
          // wider than the viewport (16:9 at 100vh = 178vh wide).
          sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
          className="pointer-events-none select-none object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/35 to-black/10" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent via-black/40 to-black" />

        {/* Comic caption boxes flanking the falling figure, below the text block. */}
        <ComicCaption className="absolute left-[5%] top-[53vh] z-10 -rotate-2 md:left-[13%] md:top-[56%]">
          That&apos;s all
          <br />
          it is, Miles.
        </ComicCaption>
        <ComicCaption className="absolute right-[5%] top-[68vh] z-10 rotate-1 md:right-[13%] md:top-[70%]">
          A leap of
          <br />
          faith.
        </ComicCaption>

        {/* The nav and text block share a box that ends on a fixed line just above
            the falling figure's head (about 54vh on phones, 57vh on desktop). The
            text is bottom-aligned to that line, so the icon row clears the figure
            whatever the text size; on very short windows it grows downward
            instead of running into the nav. */}
        <div className="relative z-10 flex min-h-[48vh] flex-col sm:min-h-[52vh]">
          <div className="relative z-20 flex-none">
            <TopNav />
          </div>
        <div className="flex flex-1 flex-col items-center justify-end px-6 text-center">
          <p className="dot-text font-display text-2xl leading-[1.2] tracking-wide sm:text-3xl lg:text-4xl">
            Hey, my name is
          </p>
          <h1 className="dot-text gradient gradient-static mt-2 max-w-5xl font-display text-4xl leading-[1.15] sm:text-5xl lg:text-6xl">
            {DATA.name}
          </h1>
          <p className="mt-4 max-w-xl font-mono text-sm italic text-zanah/85 sm:text-base lg:max-w-3xl">
            {DATA.description}
          </p>
          <p className="mt-2 font-mono text-xs text-zanah/60 sm:text-sm">{DATA.location}</p>
          <div className="w-full max-w-xs sm:max-w-md">
            <SocialRow />
          </div>
        </div>
        </div>
        <div className="absolute inset-x-0 bottom-5 z-10 flex justify-center">
          <a
            href="#projects"
            className="animate-other-bounce font-mono text-xs text-zanah/40"
          >
            ↓ scroll
          </a>
        </div>
      </section>

      {/* Middle of the page: tiled starfield behind projects and experience. */}
      <div
        className="relative bg-black bg-repeat"
        style={{ backgroundImage: "url(/stars.png)", backgroundSize: "960px auto" }}
      >
        {/* Black fades at both ends so the stars blend into the hero and the closing scene. */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black to-transparent" />
        <div className="relative z-10">
      {/* Projects */}
      <section id="projects" className={SECTION}>
        <SectionHeading eyebrow="some of my favorite" title="Things I've built" />
        <ProjectCard
          featured
          href={featured.href}
          title={featured.title}
          description={featured.description}
          dates={featured.dates}
          tags={featured.technologies}
          image={featured.image}
          imageContain
          links={featured.links}
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              href={project.href}
              title={project.title}
              description={project.description.trim()}
              dates={project.dates}
              tags={project.technologies}
              image={project.image}
              links={project.links}
            />
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className={SECTION}>
        <SectionHeading eyebrow="where i've been" title="Experience" />
        <div className="mx-auto w-full max-w-4xl">
          <div className="border-t border-zanah/10">
            {DATA.work.map((work) => (
              <ResumeCard
                key={work.company}
                logoUrl={work.logoUrl}
                altText={work.company}
                title={work.company}
                subtitle={work.title}
                location={work.location}
                href={work.href}
                period={`${work.start} - ${work.end ?? "Present"}`}
                description={work.description}
              />
            ))}
          </div>
          <p className="mb-2 mt-14 font-mono text-xs uppercase tracking-widest text-zanah/40 sm:text-sm">
            education
          </p>
          <div className="border-t border-zanah/10">
            {DATA.education.map((education) => (
              <ResumeCard
                key={education.school}
                logoUrl={education.logoUrl}
                altText={education.school}
                title={education.school}
                subtitle={education.degree}
                href={education.href}
                period={`${education.start} - ${education.end}`}
              />
            ))}
          </div>
        </div>
      </section>

        </div>
      </div>

      {/* About + footer sit on the hero art flipped upside down, closing the page. */}
      <div className="relative overflow-hidden">
        <Image
          src="/hero-bg.jpg"
          alt=""
          fill
          quality={90}
          // This section is taller than the screen on phones, so the image is
          // drawn much wider than the viewport there.
          sizes="(max-aspect-ratio: 16/9) 300vh, 100vw"
          className="pointer-events-none -scale-y-100 select-none object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-black/55" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-t from-transparent via-black/40 to-black" />

      <section id="about" className={`${SECTION} relative z-10 min-h-screen justify-center`}>
        <div className="flex flex-col items-center gap-6 text-center">
          <Image
            src={DATA.avatarUrl}
            alt={DATA.name}
            width={224}
            height={224}
            priority={false}
            className="size-28 rounded-full object-cover ring-1 ring-zanah/10"
          />
          <SectionHeading eyebrow="a little" title="About me" />
        </div>
        <div className="flex flex-col gap-4 font-body text-base leading-relaxed text-zanah/80 sm:text-lg lg:flex-row lg:gap-10">
          {summary.map((paragraph) => (
            <p key={paragraph} className="flex-1">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-6 grid gap-8 md:grid-cols-3">
          {Object.entries(DATA.skills).map(([category, skills]) => (
            <div key={category}>
              <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-zanah/40">
                {category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md bg-zanah px-2.5 py-1 font-sans text-[11px] font-semibold text-[#0b0d1a]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center font-body text-base italic text-zanah/70 sm:text-lg">
          Want to chat? Feel free to reach out to me on{" "}
          <a
            href={DATA.contact.social.LinkedIn.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold not-italic text-my-blue underline-offset-4 hover:underline"
          >
            LinkedIn
          </a>
          .
        </p>
      </section>

      <footer className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-8 py-6 font-mono text-xs sm:px-16">
        <span className="text-zanah/60">{DATA.name}</span>
        <div className="flex gap-5">
          {footerLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zanah/60 transition-colors hover:text-zanah"
            >
              {link.name.toLowerCase()}
            </a>
          ))}
        </div>
      </footer>
      </div>
    </main>
  );
}
