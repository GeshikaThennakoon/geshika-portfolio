
"use client";

import { motion, MotionConfig } from "motion/react";

import {
  Monitor,
  Server,
  BrainCircuit,
  Cloud,
  Database,
  Smartphone,
  Layers3,
  ArrowRight,
  Code2,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Frontend Engineering",
    description:
      "Building responsive and user-friendly interfaces with modern web technologies.",
    icon: Monitor,
    color: "#c5fa45",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    number: "02",
    title: "Backend & API Development",
    description:
      "Developing RESTful APIs, server-side functionality and seamless application integrations.",
    icon: Server,
    color: "#ff9b48",
    technologies: [
      "Node.js",
      "Express.js",
      "Spring Boot",
      "PHP",
    ],
  },
  {
    number: "03",
    title: "AI & Machine Learning",
    description:
      "Exploring intelligent solutions through computer vision, deep learning and predictive modelling.",
    icon: BrainCircuit,
    color: "#c5fa45",
    technologies: [
      "Python",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
    ],
  },
  {
    number: "04",
    title: "Cloud & Microservices",
    description:
      "Working with cloud technologies, containerization and microservices-based architectures.",
    icon: Cloud,
    color: "#60a5fa",
    technologies: [
      "AWS",
      "Docker",
      "Kubernetes",
      "Microservices",
    ],
  },
  {
    number: "05",
    title: "Database Management",
    description:
      "Managing application data through database queries, CRUD operations and data validation.",
    icon: Database,
    color: "#2dd4bf",
    technologies: [
      "MongoDB",
      "MySQL",
      "PostgreSQL",
      "SQL",
    ],
  },
  {
    number: "06",
    title: "Mobile Development",
    description:
      "Creating intuitive mobile interfaces and functional application experiences.",
    icon: Smartphone,
    color: "#ff9b48",
    technologies: ["React Native", "Figma"],
  },
];

export default function Services() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="services"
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
            02 / WHAT I DO
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
            More than just{" "}
            <span className="gradient-text">code.</span>
          </h2>

          <p className="mt-4 max-w-xl leading-relaxed text-zinc-400">
            Combining creativity, problem-solving and
            engineering to build reliable software solutions.
          </p>
        </motion.div>

        {/* Featured Full-Stack Card */}

        <motion.article
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bento-card grid-background mb-5 p-6 md:p-10"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#c5fa45]/10 blur-[100px]" />

          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="mb-6 inline-flex rounded-2xl border border-[#c5fa45]/20 bg-[#c5fa45]/10 p-4">
                <Layers3
                  size={30}
                  className="text-[#c5fa45]"
                />
              </div>

              <p className="mb-3 text-xs uppercase tracking-widest text-[#c5fa45]">
                Core Capability
              </p>

              <h3 className="text-3xl font-bold md:text-4xl">
                Full-Stack{" "}
                <span className="gradient-text">
                  Development.
                </span>
              </h3>

              <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-400">
                Connecting responsive frontend interfaces,
                reliable backend services and efficient
                database operations to create complete
                application experiences.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "MERN Stack",
                  "REST APIs",
                  "CRUD Operations",
                  "API Integration",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Application Workflow */}

            <div className="rounded-3xl border border-[#c5fa45]/10 bg-black/30 p-5 md:p-7">
              <div className="mb-6 flex items-center gap-2 text-xs uppercase tracking-widest text-zinc-400">
                <Workflow
                  size={16}
                  className="text-[#c5fa45]"
                />
                Application workflow
              </div>

              <div className="flex flex-col items-center gap-3 sm:flex-row">
                <WorkflowNode
                  icon={Monitor}
                  title="Frontend"
                  subtitle="React"
                />

                <ArrowRight
                  size={20}
                  className="shrink-0 rotate-90 text-[#c5fa45] sm:rotate-0"
                />

                <WorkflowNode
                  icon={Server}
                  title="Backend"
                  subtitle="REST API"
                />

                <ArrowRight
                  size={20}
                  className="shrink-0 rotate-90 text-[#c5fa45] sm:rotate-0"
                />

                <WorkflowNode
                  icon={Database}
                  title="Database"
                  subtitle="MongoDB"
                />
              </div>

              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-zinc-400">
                <Code2
                  size={16}
                  className="text-[#c5fa45]"
                />
                Connected. Reliable. Maintainable.
              </div>
            </div>
          </div>
        </motion.article>

        {/* Capability Cards */}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                }}
                className="bento-card group flex flex-col p-6"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-0 blur-[70px] transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    backgroundColor: `${service.color}25`,
                  }}
                />

                <div className="relative flex items-center justify-between">
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-2xl border"
                    style={{
                      backgroundColor: `${service.color}10`,
                      borderColor: `${service.color}25`,
                      color: service.color,
                    }}
                  >
                    <Icon size={28} strokeWidth={1.6} />
                  </div>

                  <span className="text-xs tracking-widest text-zinc-600">
                    / {service.number}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-zinc-400">
                  {service.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </MotionConfig>
  );
}

function WorkflowNode({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: LucideIcon;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex w-full min-w-0 flex-1 flex-col items-center rounded-2xl border border-[#c5fa45]/15 bg-[#c5fa45]/5 px-3 py-5">
      <Icon
        size={26}
        strokeWidth={1.5}
        className="mb-3 text-[#c5fa45]"
      />

      <p className="text-xs font-medium text-white">
        {title}
      </p>

      <p className="mt-1 text-[10px] text-zinc-400">
        {subtitle}
      </p>
    </div>
  );
}
