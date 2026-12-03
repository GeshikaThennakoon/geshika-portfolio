
"use client";

import { motion, MotionConfig } from "motion/react";
import Image from "next/image";

import {
  Quote,
  MapPin,
  Mail,
  Sparkles,
  ArrowUpRight,
  Download,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import {
  about,
  profile,
  experience,
  projects,
} from "@/data/portfolio";

export default function About() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="about"
        className="mx-auto max-w-[1440px] px-6 py-16 md:px-12"
      >
        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p className="mb-4 text-xs tracking-[0.25em] text-[#c5fa45]">
            04 / BEHIND THE CODE
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
            The person behind the{" "}
            <span className="gradient-text">
              pixels.
            </span>
          </h2>

          <p className="mt-4 max-w-xl leading-relaxed text-zinc-400">
            A little about who I am, what drives me
            and how I approach software engineering.
          </p>
        </motion.div>

        {/* About Bento Grid */}

        <div className="grid gap-5 lg:grid-cols-5">

          {/* Profile Card */}

          <motion.article
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bento-card flex flex-col p-6 lg:col-span-2"
          >
            
{/* Profile Visual */}

<div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/5 bg-[#10130e]">

  {/* Profile Image */}
  <Image
    src="/images/profile/profile.webp"
    alt="Geshika Thennakoon"
    fill
    sizes="(max-width: 1024px) 100vw, 40vw"
    className="object-cover object-[center_25%]"
  />

  {/* Gradient Overlay */}
  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

  {/* Image Label */}
  <div className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-3 py-2 text-[10px] uppercase tracking-widest text-zinc-300 backdrop-blur-md">

    <Sparkles
      size={13}
      className="text-[#c5fa45]"
    />

    Behind the code

  </div>

</div>

{/* Personal Details */}


            <h3 className="mt-6 text-3xl font-bold">
              {profile.firstName} {profile.lastName}
              <span className="text-[#c5fa45]">.</span>
            </h3>

            <p className="mt-2 text-sm text-[#c5fa45]">
              {profile.title}
            </p>

            <p className="mt-4 flex items-center gap-2 text-sm text-zinc-400">
              <MapPin size={16} />
              {profile.location}
            </p>

            {/* Social Links */}

            <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">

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
          </motion.article>

          {/* About Story Card */}

          <motion.article
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bento-card flex flex-col p-6 md:p-10 lg:col-span-3"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#c5fa45]/5 blur-[90px]" />

            <Quote
              size={45}
              strokeWidth={1.5}
              className="mb-6 text-[#c5fa45]"
            />

            <h3 className="relative text-3xl font-bold leading-tight md:text-4xl">
              Driven by curiosity.
              <span className="gradient-text block">
                Inspired by technology.
              </span>
            </h3>

            <div className="relative mt-6 space-y-4 text-sm leading-8 text-zinc-400 md:text-base">
              <p>{about.introduction}</p>
              <p>{about.description}</p>
              <p>{about.passion}</p>
            </div>

            {/* Dynamic Statistics */}

            <div className="mt-8 grid grid-cols-2 gap-4">

              <StatCard
                value={String(experience.length).padStart(2, "0")}
                label="Professional roles"
                color="#c5fa45"
              />

              <StatCard
                value={String(projects.length).padStart(2, "0")}
                label="Featured projects"
                color="#ff9b48"
              />

            </div>

            {/* Personal Strengths */}

            <div className="mt-8 border-t border-white/10 pt-6">

              <p className="mb-4 text-xs uppercase tracking-widest text-zinc-400">
                What defines me
              </p>

              <div className="flex flex-wrap gap-2">

                {about.strengths.map((strength) => (
                  <span
                    key={strength}
                    className="rounded-full border border-[#c5fa45]/10 bg-[#c5fa45]/5 px-4 py-2 text-xs text-[#c5fa45]"
                  >
                    {strength}
                  </span>
                ))}

              </div>
            </div>

            {/* Resume Button */}

            <div className="mt-auto pt-8">

              <a
                href={profile.resume}
                download
                className="group inline-flex items-center gap-3 rounded-full border border-[#c5fa45]/30 px-6 py-3 text-sm text-[#c5fa45] transition hover:bg-[#c5fa45] hover:text-black"
              >
                <Download size={17} />

                Download Resume

                <ArrowUpRight size={16} />

              </a>

            </div>

          </motion.article>

        </div>
      </section>
    </MotionConfig>
  );
}

function StatCard({
  value,
  label,
  color,
}: {
  value: string;
  label: string;
  color: string;
}) {
  return (
    <div
      className="rounded-2xl border p-5"
      style={{
        backgroundColor: `${color}08`,
        borderColor: `${color}18`,
      }}
    >
      <p
        className="text-4xl font-bold md:text-5xl"
        style={{ color }}
      >
        {value}
      </p>

      <p className="mt-2 text-xs text-zinc-400 md:text-sm">
        {label}
      </p>
    </div>
  );
}
