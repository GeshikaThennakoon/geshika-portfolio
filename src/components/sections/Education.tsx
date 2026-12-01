
"use client";

import { motion, MotionConfig } from "motion/react";

import {
  GraduationCap,
  BookOpen,
  CalendarDays,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

import { education } from "@/data/portfolio";

export default function Education() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="education"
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
            06 / EDUCATION
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
            Learning without{" "}
            <span className="gradient-text">
              limits.
            </span>
          </h2>

          <p className="mt-4 max-w-xl leading-relaxed text-zinc-400">
            The academic foundation behind my
            engineering journey.
          </p>
        </motion.div>

        {/* Education Bento Grid */}

        <div className="grid gap-5 lg:grid-cols-3">

          {education.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className={`bento-card grid-background group flex flex-col p-6 md:p-8 ${
                index === 0 ? "lg:col-span-2" : ""
              }`}
            >

              {/* Background Glow */}

              <div
                className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full blur-[90px]"
                style={{
                  backgroundColor: `${item.color}12`,
                }}
              />

              {/* Header */}

              <div className="relative flex items-center justify-between">

                <div
                  className="flex h-16 w-16 items-center justify-center rounded-2xl border"
                  style={{
                    backgroundColor: `${item.color}10`,
                    borderColor: `${item.color}25`,
                    color: item.color,
                  }}
                >
                  {index === 0 ? (
                    <GraduationCap size={32} />
                  ) : (
                    <BookOpen size={29} />
                  )}
                </div>

                <ArrowUpRight
                  size={24}
                  style={{ color: item.color }}
                  aria-hidden="true"
                />

              </div>

              {/* Education Information */}

              <p
                className="mt-8 text-xs uppercase tracking-widest"
                style={{ color: item.color }}
              >
                {item.shortName}
              </p>

              <h3 className="mt-3 text-2xl font-bold leading-tight md:text-3xl">
                {item.qualification}
              </h3>

              <p
                className="mt-3 text-sm font-medium"
                style={{ color: item.color }}
              >
                {item.specialization}
              </p>

              <p className="mt-4 text-sm leading-7 text-zinc-300">
                {item.institution}
              </p>

              <p className="mt-4 text-sm leading-7 text-zinc-400">
                {item.description}
              </p>

              {/* Period */}

              <div className="mt-auto flex items-center gap-2 pt-8 text-sm text-zinc-400">

                <CalendarDays
                  size={17}
                  style={{ color: item.color }}
                />

                {item.period}

              </div>

            </motion.article>
          ))}

        </div>

        {/* Continuous Learning Banner */}

        <div className="mt-5 flex flex-wrap items-center gap-4 rounded-2xl border border-[#c5fa45]/10 bg-[#c5fa45]/5 p-5">

          <Sparkles
            size={22}
            className="text-[#c5fa45]"
          />

          <div>
            <p className="text-sm font-medium">
              Education is only the beginning.
            </p>

            <p className="mt-1 text-xs text-zinc-400">
              Continuously exploring new technologies,
              improving skills and growing as an engineer.
            </p>
          </div>

        </div>
      </section>
    </MotionConfig>
  );
}
