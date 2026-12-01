
"use client";

import { useState } from "react";

import {
  motion,
  AnimatePresence,
  MotionConfig,
} from "motion/react";

import {
  BriefcaseBusiness,
  CalendarDays,
  ChevronDown,
  CheckCircle2,
  Code2,
} from "lucide-react";

import { experience } from "@/data/portfolio";

export default function Experience() {
  const [expanded, setExpanded] =
    useState<string[]>(["iiml"]);

  function toggleExperience(id: string) {
    setExpanded((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="experience"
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
            05 / MY PROFESSIONAL JOURNEY
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
            Experience that{" "}
            <span className="gradient-text">
              shapes me.
            </span>
          </h2>

          <p className="mt-4 max-w-xl leading-relaxed text-zinc-400">
            Growing through real-world challenges,
            collaboration and hands-on software development.
          </p>
        </motion.div>

        {/* Experience Timeline */}

        <div className="relative">

          {/* Timeline Line */}

          <div className="absolute bottom-8 left-[23px] top-8 hidden w-px bg-gradient-to-b from-[#c5fa45]/60 via-[#c5fa45]/20 to-[#ff9b48]/40 md:block" />

          <div className="space-y-6">

            {experience.map((item, index) => {
              const isExpanded =
                expanded.includes(item.id);

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="relative md:pl-20"
                >

                  {/* Timeline Icon */}

                  <div
                    className="absolute left-0 top-8 z-10 hidden h-12 w-12 items-center justify-center rounded-2xl border bg-[#111111] md:flex"
                    style={{
                      color: item.color,
                      borderColor: `${item.color}40`,
                    }}
                  >
                    {item.current ? (
                      <BriefcaseBusiness size={22} />
                    ) : (
                      <Code2 size={22} />
                    )}
                  </div>

                  {/* Experience Card */}

                  <article className="bento-card p-6 md:p-8">

                    {/* Card Header */}

                    <div className="flex flex-wrap items-start justify-between gap-4">

                      <div>

                        <p
                          className="mb-3 text-xs uppercase tracking-widest"
                          style={{ color: item.color }}
                        >
                          {item.company}
                        </p>

                        <h3 className="text-2xl font-bold md:text-3xl">
                          {item.role}
                        </h3>

                        <div className="mt-4 flex items-center gap-2 text-sm text-zinc-400">

                          <CalendarDays size={16} />

                          {item.period}

                        </div>

                      </div>

                      {item.current && (
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#c5fa45]/20 bg-[#c5fa45]/5 px-4 py-2 text-xs text-[#c5fa45]">

                          <span className="h-2 w-2 animate-pulse rounded-full bg-[#c5fa45] motion-reduce:animate-none" />

                          Current role

                        </span>
                      )}

                    </div>

                    {/* Description */}

                    <p className="mt-6 max-w-3xl text-sm leading-7 text-zinc-400 md:text-base">
                      {item.description}
                    </p>

                    {/* Technology Tags */}

                    <div className="mt-6 flex flex-wrap gap-2">

                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}

                    </div>

                    {/* Expand Button */}

                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={`experience-${item.id}`}
                      onClick={() => toggleExperience(item.id)}
                      className="mt-6 flex w-full cursor-pointer items-center justify-between border-t border-white/10 pt-5 text-left text-sm font-medium text-zinc-300 hover:text-[#c5fa45]"
                    >
                      Responsibilities & Contributions

                      <motion.span
                        animate={{
                          rotate: isExpanded ? 180 : 0,
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown size={20} />
                      </motion.span>

                    </button>

                    {/* Expandable Responsibilities */}

                    <AnimatePresence initial={false}>

                      {isExpanded && (
                        <motion.div
                          id={`experience-${item.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <ul className="grid gap-4 pt-6 lg:grid-cols-2">

                            {item.responsibilities.map(
                              (responsibility) => (
                                <li
                                  key={responsibility}
                                  className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-4"
                                >
                                  <CheckCircle2
                                    size={18}
                                    className="mt-0.5 shrink-0"
                                    style={{ color: item.color }}
                                  />

                                  <span className="text-sm leading-6 text-zinc-400">
                                    {responsibility}
                                  </span>

                                </li>
                              )
                            )}

                          </ul>
                        </motion.div>
                      )}

                    </AnimatePresence>

                  </article>
                </motion.div>
              );
            })}

          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
