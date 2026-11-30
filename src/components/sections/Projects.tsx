
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import {
  motion,
  AnimatePresence,
  MotionConfig,
} from "motion/react";

import {
  ArrowUpRight,
  ArrowDownRight,
  Layers3,
  X,
  CheckCircle2,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import {
  projects,
  profile,
  type Project,
} from "@/data/portfolio";

const categories = [
  "All",
  "AI & Machine Learning",
  "Cloud & Microservices",
  "Frontend Development",
  "Backend Development",
  "Full-Stack Development",
  "Mobile Development",
];

export default function Projects() {
  const [activeCategory, setActiveCategory] =
    useState("All");

  const [selected, setSelected] =
    useState<Project | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) =>
            project.category === activeCategory
        );

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="projects"
        className="mx-auto max-w-[1440px] px-6 py-16 md:px-12"
      >

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex items-end justify-between"
        >
          <div>
            <p className="mb-4 text-xs tracking-[0.25em] text-[#c5fa45]">
              01 / SELECTED WORK
            </p>

            <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
              Built with{" "}
              <span className="gradient-text">
                purpose.
              </span>
            </h2>

            <p className="mt-4 max-w-xl leading-relaxed text-zinc-400">
              Exploring ideas through research,
              full-stack development, cloud architecture
              and creative engineering.
            </p>
          </div>

          <ArrowDownRight
            size={48}
            strokeWidth={1}
            className="hidden text-[#c5fa45] md:block"
          />
        </motion.div>

        {/* Category Filters */}
        <div className="mb-8 flex flex-wrap gap-2">

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() =>
                setActiveCategory(category)
              }
              className={`cursor-pointer rounded-full border px-4 py-2.5 text-xs transition ${
                activeCategory === category
                  ? "border-[#c5fa45] bg-[#c5fa45] font-semibold text-black"
                  : "border-white/10 bg-white/5 text-zinc-400 hover:border-[#c5fa45]/40 hover:text-[#c5fa45]"
              }`}
            >
              {category}
            </button>
          ))}

        </div>

        {/* Project Count */}
        <div className="mb-5 flex items-center justify-between">

          <p
            aria-live="polite"
            className="text-xs text-zinc-500"
          >
            Showing {filteredProjects.length} of{" "}
            {projects.length} projects
          </p>

          <Layers3
            size={17}
            className="text-[#c5fa45]"
          />

        </div>

        {/* Bento Grid */}
        <motion.div
          layout
          className="relative grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">

            {filteredProjects.map(
              (project, index) => (
                <motion.article
                  layout
                  key={project.id}
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.95,
                  }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.05,
                  }}
                  className={`bento-card group flex flex-col p-5 md:p-6 ${
  activeCategory === "All" && project.featured
    ? "md:col-span-2 lg:col-span-2 lg:row-span-2"
    : ""
}`}
                >

                  {/* Card Header */}
                  <div className="mb-5 flex items-center justify-between">

                    <span
                      className="text-[10px] uppercase tracking-widest"
                      style={{
                        color: project.accent,
                      }}
                    >
                      {project.number} / {project.type}
                    </span>

                    <ArrowUpRight
                      size={20}
                      style={{
                        color: project.accent,
                      }}
                      className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />

                  </div>

                  {/* Project Image */}
                  <ProjectVisual project={project} />

                  {/* Information */}
                  <div className="mt-6">

                    <p
                      className="mb-2 text-xs uppercase tracking-wider"
                      style={{
                        color: project.accent,
                      }}
                    >
                      {project.category}
                    </p>

                    <h3
                      className={`font-bold tracking-tight ${
                        project.featured
                          ? "text-3xl md:text-5xl"
                          : "text-2xl md:text-3xl"
                      }`}
                    >
                      {project.name}

                      <span
                        style={{
                          color: project.accent,
                        }}
                      >
                        .
                      </span>
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-zinc-400">
                      {project.description}
                    </p>

                  </div>

                  {/* Research Results */}
                  {project.featured && (
                    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">

                      <Metric
                        value="90.54%"
                        label="Test accuracy"
                      />

                      <Metric
                        value="0.907"
                        label="Macro-F1"
                      />

                      <Metric
                        value="0.303"
                        label="MAE (days)"
                      />

                    </div>
                  )}


{/* Featured Research Highlights */}
{project.featured && (
  <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.02] p-6">

    <p className="mb-2 text-xs uppercase tracking-widest text-[#c5fa45]">
      Research & Innovation
    </p>

    <h4 className="mb-5 text-xl font-semibold">
      Key research highlights
    </h4>

    <div className="grid gap-4 sm:grid-cols-2">
      {[
        "Multi-modal deep learning",
        "MobileNetV2 transfer learning",
        "Environmental sensor fusion",
        "Early spoilage detection",
        "Shelf-life prediction",
        "Batch-level risk ranking",
      ].map((highlight) => (
        <div
          key={highlight}
          className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-4"
        >
          <CheckCircle2
            size={18}
            className="shrink-0 text-[#c5fa45]"
          />

          <span className="text-sm text-zinc-300">
            {highlight}
          </span>
        </div>
      ))}
    </div>

  </div>
)}


                  {/* Technologies */}
                  <div className="mt-5 flex flex-wrap gap-2">

                    {project.technologies.map(
                      (tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      )
                    )}

                  </div>

                  {/* Project Button */}
                  <div className="mt-auto pt-6">

                    <button
                      type="button"
                      onClick={() =>
                        setSelected(project)
                      }
                      className="inline-flex cursor-pointer items-center gap-3 rounded-full border border-white/10 px-5 py-3 text-sm transition hover:border-[#c5fa45] hover:text-[#c5fa45]"
                    >
                      View project

                      <ArrowUpRight size={17} />

                    </button>

                  </div>

                </motion.article>
              )
            )}

          </AnimatePresence>
        </motion.div>

        {/* GitHub Button */}
        <div className="mt-12 flex justify-center">

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-[#c5fa45]/30 px-7 py-4 text-sm text-[#c5fa45] transition hover:bg-[#c5fa45] hover:text-black"
          >
            <FaGithub size={19} />

            Explore my GitHub

            <ArrowUpRight size={17} />

          </a>

        </div>

        {/* Project Details */}
        {selected && (
          <ProjectDialog
            project={selected}
            onClose={() => setSelected(null)}
          />
        )}

      </section>
    </MotionConfig>
  );
}

/* ==============================
   Project Image Component
============================== */

function ProjectVisual({
  project,
}: {
  project: Project;
}) {
  const [imageError, setImageError] =
    useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/5 ${
  project.featured
   ? "aspect-[16/10]"
    : "aspect-video"
}`}
      style={{
        background: `radial-gradient(circle, ${project.accent}20, #090909)`,
      }}
    >
      {!imageError ? (
        <Image
          src={project.image}
          alt={`${project.name} conceptual project illustration`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 65vw"
          onError={() => setImageError(true)}
          className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">

          <Layers3
            size={56}
            strokeWidth={1}
            style={{
              color: project.accent,
            }}
          />

          <span className="font-semibold text-white">
            {project.name}
          </span>

          <span className="text-xs text-zinc-500">
            Project illustration
          </span>

        </div>
      )}
    </div>
  );
}

/* ==============================
   Research Metric Component
============================== */

function Metric({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-2xl border border-[#c5fa45]/10 bg-[#c5fa45]/5 p-4">

      <p className="text-2xl font-bold text-[#c5fa45] md:text-3xl">
        {value}
      </p>

      <p className="mt-2 text-xs text-zinc-400">
        {label}
      </p>

    </div>
  );
}

/* ==============================
   Project Details Dialog
============================== */

function ProjectDialog({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const dialogRef =
    useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;

      if (dialog.open) {
        dialog.close();
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-3xl border border-white/10 bg-[#131313] p-0 text-white backdrop:bg-black/85 backdrop:backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative p-6 md:p-8"
      >

        {/* Close Button */}
        <button
          autoFocus
          type="button"
          aria-label="Close project details"
          onClick={onClose}
          className="absolute right-5 top-5 z-10 cursor-pointer rounded-full border border-white/10 bg-black/60 p-2 text-zinc-300 hover:text-[#c5fa45]"
        >
          <X size={22} />
        </button>

        {/* Project Category */}
        <p
          className="mb-4 pr-10 text-xs uppercase tracking-widest"
          style={{ color: project.accent }}
        >
          {project.category}
        </p>

        {/* Title */}
        <h3
          id="project-dialog-title"
          className="pr-10 text-3xl font-bold md:text-4xl"
        >
          {project.name}
        </h3>

        {/* Period */}
        {project.period && (
          <p className="mt-3 text-sm text-zinc-500">
            {project.period}
          </p>
        )}

        {/* Project Cover */}
        <div className="mt-6">
          <ProjectVisual project={project} />

          <p className="mt-2 text-xs text-zinc-500">
            Conceptual project illustration
          </p>
        </div>

        {/* Description */}
        <h4 className="mt-8 text-xl font-semibold">
          Project overview
        </h4>

        <p className="mt-3 leading-8 text-zinc-400">
          {project.description}
        </p>

        {/* Highlights */}
        <h4 className="mt-8 text-xl font-semibold">
          Key highlights
        </h4>

        <ul className="mt-5 space-y-4">

          {(project.highlights ?? []).map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
            >
              <CheckCircle2
                size={17}
                className="mt-0.5 shrink-0"
                style={{
                  color: project.accent,
                }}
              />

              {highlight}

            </li>
          ))}

        </ul>




        {/* Technologies */}
        <h4 className="mt-8 text-xl font-semibold">
          Technologies used
        </h4>

        <div className="mt-4 flex flex-wrap gap-2">

          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs"
              style={{
                color: project.accent,
              }}
            >
              {tech}
            </span>
          ))}

        </div>

      </motion.div>
    </dialog>
  );
}
