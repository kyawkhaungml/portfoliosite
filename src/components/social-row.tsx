"use client";

import GithubPopover from "@/components/github-popover";
import { DATA } from "@/data/resume";
import { FileTextIcon } from "lucide-react";
import { useState } from "react";

const ICON_CLASS = "size-[1em]";
const LINK_CLASS = "block text-zanah hover:animate-pop";

/** Large icons under the hero name: socials, copy-email, and the resume PDF. */
export default function SocialRow() {
  const [copied, setCopied] = useState(false);
  const { social, email } = DATA.contact;
  const links = [social.LinkedIn, social.X];
  const GithubIcon = social.GitHub.icon;
  const githubUser = social.GitHub.url.replace(/\/+$/, "").split("/").pop()!;
  const [githubActive, setGithubActive] = useState(false);
  const EmailIcon = social.email.icon;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = social.email.url;
    }
  };

  return (
    <div className="relative flex w-full justify-between pt-6 text-3xl sm:justify-center sm:gap-5 sm:text-4xl">
      {/* GitHub icon shows a contribution calendar on hover / focus. */}
      <div
        className="group relative"
        onMouseEnter={() => setGithubActive(true)}
        onFocus={() => setGithubActive(true)}
      >
        <a
          href={social.GitHub.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.GitHub.name}
          className={LINK_CLASS}
        >
          <GithubIcon className={ICON_CLASS} />
        </a>
        <GithubPopover username={githubUser} active={githubActive} />
      </div>
      {links.map(({ name, url, icon: Icon }) => (
        <a
          key={name}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          className={LINK_CLASS}
        >
          <Icon className={ICON_CLASS} />
        </a>
      ))}
      <button
        type="button"
        onClick={copyEmail}
        aria-label="Copy email address"
        className={LINK_CLASS}
      >
        <EmailIcon className={ICON_CLASS} />
      </button>
      <a
        href="/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Resume"
        title="Resume"
        className={LINK_CLASS}
      >
        <FileTextIcon className={ICON_CLASS} />
      </a>
      <span
        aria-live="polite"
        className={`absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-xs text-zanah/50 transition-opacity duration-300 ${
          copied ? "opacity-100" : "opacity-0"
        }`}
      >
        email copied ✦
      </span>
    </div>
  );
}
