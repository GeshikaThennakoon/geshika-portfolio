
import {
  ArrowUp,
  Mail,
  Code2,
  Heart,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "@/data/portfolio";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="mt-10 border-t border-white/10">

      <div className="mx-auto max-w-[1440px] px-6 py-10 md:px-12">

        {/* Main Footer */}

        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_auto]">

          {/* Brand Information */}

          <div>
            <a
              href="#home"
              aria-label="Back to homepage"
              className="text-5xl font-bold tracking-tighter text-[#c5fa45]"
            >
              g<span className="text-white">.</span>
            </a>

            <h3 className="mt-4 text-lg font-semibold">
              {profile.firstName} {profile.lastName}
            </h3>

            <p className="mt-2 text-sm text-[#c5fa45]">
              Software Engineer
            </p>

            <p className="mt-4 max-w-sm text-sm leading-7 text-zinc-400">
              Building meaningful digital experiences
              through creativity, technology and
              thoughtful engineering.
            </p>
          </div>

          {/* Quick Links */}

          <div>
            <p className="mb-5 text-xs uppercase tracking-widest text-zinc-400">
              Quick links
            </p>

            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-zinc-400 transition hover:text-[#c5fa45]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social Links */}

          <div>
            <p className="mb-5 text-xs uppercase tracking-widest text-zinc-400">
              Find me online
            </p>

            <div className="flex flex-wrap gap-3">

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-xl border border-white/10 p-3 text-zinc-400 transition hover:border-[#c5fa45]/40 hover:text-[#c5fa45]"
              >
                <FaGithub size={21} />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-xl border border-white/10 p-3 text-zinc-400 transition hover:border-[#c5fa45]/40 hover:text-[#c5fa45]"
              >
                <FaLinkedin size={21} />
              </a>

              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="rounded-xl border border-white/10 p-3 text-zinc-400 transition hover:border-[#c5fa45]/40 hover:text-[#c5fa45]"
              >
                <Mail size={21} />
              </a>

            </div>
          </div>

        </div>

        {/* Footer Divider */}

        <div className="mt-10 border-t border-white/10 pt-6">

          <div className="flex flex-wrap items-center justify-between gap-5">

            <p className="text-xs text-zinc-500">
              © {currentYear} {profile.firstName}{" "}
              {profile.lastName}. All rights reserved.
            </p>

            <div className="flex items-center gap-2 text-xs text-zinc-500">

              <Code2
                size={15}
                className="text-[#c5fa45]"
              />

              Built with passion

              <Heart
                size={13}
                className="text-[#ff9b48]"
              />

              and purpose.

            </div>

            {/* Back to Top */}

            <a
              href="#home"
              aria-label="Back to top"
              className="group flex items-center gap-3 text-xs text-zinc-400 hover:text-[#c5fa45]"
            >
              Back to top

              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c5fa45]/30 text-[#c5fa45] transition group-hover:bg-[#c5fa45] group-hover:text-black">
                <ArrowUp size={18} />
              </span>
            </a>

          </div>
        </div>
      </div>
    </footer>
  );
}
