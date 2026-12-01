
"use client";

import { useState } from "react";
import { motion, MotionConfig } from "motion/react";

import {
  FaJava,
  FaGithub,
  FaAws,
  FaCss3Alt,
} from "react-icons/fa";

import {
  Database,
  Code2,
  Terminal,
} from "lucide-react";

import {
  SiReact,
  SiJavascript,
  SiPython,
  SiPhp,
  SiHtml5,
  SiNodedotjs,
  SiExpress,
  SiSpringboot,
  SiBootstrap,
  SiTailwindcss,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiDocker,
  SiKubernetes,
  SiTensorflow,
  SiKeras,
  SiScikitlearn,
  SiGit,
  SiPostman,
  SiFigma,
} from "react-icons/si";

const technologies = [
  // Programming Languages

  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E", category: "Languages" },
  { name: "Java", icon: FaJava, color: "#F89820", category: "Languages" },
  { name: "Python", icon: SiPython, color: "#FFDE57", category: "Languages" },
  { name: "PHP", icon: SiPhp, color: "#8993BE", category: "Languages" },
  { name: "SQL", icon: Database, color: "#60A5FA", category: "Languages" },

  // Frontend

  { name: "React", icon: SiReact, color: "#61DAFB", category: "Frontend" },
  { name: "HTML5", icon: SiHtml5, color: "#E34F26", category: "Frontend" },
  { name: "CSS3", icon: FaCss3Alt, color: "#3699E2", category: "Frontend" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8", category: "Frontend" },
  { name: "Bootstrap", icon: SiBootstrap, color: "#A970FF", category: "Frontend" },

  // Backend

  { name: "Node.js", icon: SiNodedotjs, color: "#68A063", category: "Backend" },
  { name: "Express.js", icon: SiExpress, color: "#E5E5E5", category: "Backend" },
  { name: "Spring Boot", icon: SiSpringboot, color: "#6DB33F", category: "Backend" },
  { name: "REST APIs", icon: Code2, color: "#C5FA45", category: "Backend" },

  // Databases

  { name: "MongoDB", icon: SiMongodb, color: "#47A248", category: "Databases" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1", category: "Databases" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#699ECA", category: "Databases" },

  // Cloud & DevOps

  { name: "AWS", icon: FaAws, color: "#FF9900", category: "Cloud" },
  { name: "Docker", icon: SiDocker, color: "#2496ED", category: "Cloud" },
  { name: "Kubernetes", icon: SiKubernetes, color: "#527AF4", category: "Cloud" },

  // AI & Machine Learning

  { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00", category: "AI & ML" },
  { name: "Keras", icon: SiKeras, color: "#D00000", category: "AI & ML" },
  { name: "Scikit-learn", icon: SiScikitlearn, color: "#F7931E", category: "AI & ML" },

  // Mobile

  { name: "React Native", icon: SiReact, color: "#61DAFB", category: "Mobile" },

  // Development Tools

  { name: "Git", icon: SiGit, color: "#F05032", category: "Tools" },
  { name: "GitHub", icon: FaGithub, color: "#FFFFFF", category: "Tools" },
  { name: "Postman", icon: SiPostman, color: "#FF6C37", category: "Tools" },
  { name: "Figma", icon: SiFigma, color: "#A259FF", category: "Tools" },
  { name: "VS Code", icon: Terminal, color: "#007ACC", category: "Tools" },
];

const categories = [
  "All",
  "Languages",
  "Frontend",
  "Backend",
  "Databases",
  "Cloud",
  "AI & ML",
  "Mobile",
  "Tools",
];

export default function TechStack() {
  const [activeCategory, setActiveCategory] =
    useState("All");

  const filteredTechnologies =
    activeCategory === "All"
      ? technologies
      : technologies.filter(
          (tech) => tech.category === activeCategory
        );

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="skills"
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
            03 / MY TOOLKIT
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
            Powered by{" "}
            <span className="gradient-text">
              technology.
            </span>
          </h2>

          <p className="mt-4 max-w-xl leading-relaxed text-zinc-400">
            The languages, frameworks and tools I have
            worked with through professional experience,
            academic research and personal projects.
          </p>
        </motion.div>

        {/* Main Technology Card */}

        <div className="bento-card grid-background p-5 md:p-8">

          {/* Category Filters */}

          <div className="mb-6 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer rounded-full border px-4 py-2.5 text-xs transition ${
                  activeCategory === category
                    ? "border-[#c5fa45] bg-[#c5fa45] font-semibold text-black"
                    : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-[#c5fa45]/40 hover:text-[#c5fa45]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Technology Count */}

          <div className="mb-5 flex items-center justify-between">
            <p
              aria-live="polite"
              className="text-xs text-zinc-400"
            >
              Showing {filteredTechnologies.length} of{" "}
              {technologies.length} technologies
            </p>

            <Code2
              size={18}
              className="text-[#c5fa45]"
            />
          </div>

          {/* Technology Grid */}

          <motion.div
            layout
            className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8"
          >
            {filteredTechnologies.map((tech) => {
              const Icon = tech.icon;

              return (
                <motion.div
                  layout
                  key={tech.name}
                  initial={{
                    opacity: 0,
                    scale: 0.95,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  transition={{ duration: 0.25 }}
                  className="group relative flex min-h-[125px] flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-white/5 bg-[#171717] p-4 transition-colors hover:border-white/20"
                >
                  {/* Hover Glow */}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(circle, ${tech.color}20, transparent 75%)`,
                    }}
                  />

                  {/* Technology Icon */}

                  <Icon
                    size={36}
                    aria-hidden="true"
                    className="relative transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none"
                    style={{ color: tech.color }}
                  />

                  {/* Technology Name */}

                  <span className="relative text-center text-xs font-medium text-zinc-300">
                    {tech.name}
                  </span>

                  {/* Technology Category */}

                  <span className="relative text-center text-[10px] text-zinc-500">
                    {tech.category}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Footer Caption */}

          <div className="mt-8 border-t border-white/5 pt-6 text-center">
            <p className="text-sm text-zinc-400">
              Always learning.{" "}
              <span className="text-[#c5fa45]">
                Always evolving.
              </span>
            </p>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
