
"use client";

import Image from "next/image";
import { motion, MotionConfig } from "motion/react";

import {
  ArrowUpRight,
  ArrowDown,
  Download,
  MapPin,
  Mail,
  Sparkles,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import { profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="home"
        className="mx-auto max-w-[1440px] px-6 pb-12 pt-10 md:px-12 lg:pt-8"
      >
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >

            {/* Role Badge */}
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#c5fa45]/20 bg-[#c5fa45]/5 px-4 py-2">

              <span className="h-2 w-2 animate-pulse rounded-full bg-[#c5fa45]" />

              <span className="text-xs uppercase tracking-[0.2em] text-[#c5fa45]">
                Software Engineer
              </span>

            </div>

            {/* Main Heading */}
            <h1 className="text-[clamp(3rem,6vw,6rem)] font-bold leading-[0.95] tracking-[-0.065em]">

              <span className="block text-white">
                Hello, I&apos;m
              </span>

              <span className="gradient-text block w-fit">
                {profile.firstName}.
              </span>

            </h1>

            <p className="mt-3 text-sm uppercase tracking-[0.4em] text-zinc-500">
              {profile.lastName}
            </p>

            {/* Description */}
            <p className="mt-6 text-xl text-zinc-400 md:text-2xl">

              Creative by nature.

              <span className="block text-white">
                Engineer by choice.
              </span>

            </p>

            <p className="mt-4 max-w-md text-base leading-8 text-zinc-400">
              {profile.description}
            </p>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap gap-4">

              <a
                href="#projects"
                className="group inline-flex items-center gap-5 rounded-full bg-[#c5fa45] px-7 py-4 text-sm font-semibold text-black transition hover:bg-[#dcff85]"
              >
                Explore my work

                <ArrowUpRight
                  size={19}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />

              </a>

              <a
                href={profile.resume}
                download
                className="inline-flex items-center gap-3 rounded-full border border-white/10 px-6 py-4 text-sm text-zinc-300 transition hover:border-[#c5fa45]/50 hover:text-[#c5fa45]"
              >
                <Download size={17} />
                Resume
              </a>

            </div>

            {/* Social Links */}
            <div className="mt-6 flex flex-wrap items-center gap-6">

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-zinc-400 transition hover:text-[#c5fa45]"
              >
                <FaGithub size={24} />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-zinc-400 transition hover:text-[#c5fa45]"
              >
                <FaLinkedin size={24} />
              </a>

              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="text-zinc-400 transition hover:text-[#c5fa45]"
              >
                <Mail size={24} />
              </a>

              <span className="h-6 w-px bg-white/10" />

              <span className="flex items-center gap-2 text-xs text-zinc-500">
                <MapPin size={15} />
                {profile.location}
              </span>

            </div>
          </motion.div>

          {/* Hero Illustration Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bento-card relative min-h-[350px] bg-[#080808] sm:min-h-[440px] lg:min-h-[480px]"
          >

            {/* Background Effects */}
            <div className="grid-background absolute inset-0" />

            <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-orange-500/20 blur-[120px]" />

            <div className="pointer-events-none absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-[#c5fa45]/15 blur-[120px]" />

            {/* Hero Image */}
            <Image
              src="/images/hero/developer.webp"
              alt="Illustration of a software developer working on a laptop"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-[center_35%]"
            />

            {/* Overlay Gradient */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/10" />

            {/* Top Label */}
            <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-2 backdrop-blur-md">

              <Sparkles
                size={15}
                className="text-[#c5fa45]"
              />

              <span className="text-[10px] uppercase tracking-widest text-zinc-300">
                The creative side of code
              </span>

            </div>

            {/* Bottom Label */}
            <div className="absolute bottom-7 left-7 right-7 flex items-center justify-between">

              <div>
                <p className="text-xl font-semibold text-white">
                  Think. Build. Evolve.
                </p>

                <p className="mt-2 text-xs text-zinc-400">
                  Always learning, always creating.
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#c5fa45]/40 bg-black/30 text-[#c5fa45]">
                <ArrowUpRight size={22} />
              </div>

            </div>

          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">

          <span className="text-[10px] uppercase tracking-[0.25em] text-zinc-500">
            Scroll to explore
          </span>

          <a
            href="#projects"
            aria-label="Explore projects"
            className="rounded-full border border-white/10 p-3 text-[#c5fa45] transition hover:border-[#c5fa45]"
          >
            <ArrowDown size={18} />
          </a>

        </div>
      </section>
    </MotionConfig>
  );
}
