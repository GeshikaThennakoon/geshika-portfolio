
"use client";

import { useState, useRef, type FormEvent } from "react";
import { motion, MotionConfig } from "motion/react";
import emailjs from "@emailjs/browser";

import {
  Mail,
  MapPin,
  ArrowUpRight,
  Download,
  Send,
  MessagesSquare,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import { profile } from "@/data/portfolio";

const contactLinks = [
  {
    title: "Email",
    description: "Send me an email",
    icon: Mail,
    href: `mailto:${profile.email}`,
    color: "#c5fa45",
  },
  {
    title: "LinkedIn",
    description: "Connect professionally",
    icon: FaLinkedin,
    href: profile.linkedin,
    color: "#60a5fa",
  },
  {
    title: "GitHub",
    description: "Explore my repositories",
    icon: FaGithub,
    href: profile.github,
    color: "#f5f5f5",
  },
];

const subjects = [
  "Job Opportunity",
  "Project Collaboration",
  "Freelance Project",
  "Professional Networking",
  "General Inquiry",
  "Other",
];

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#191919] px-4 py-3.5 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-[#c5fa45]/60 focus:ring-2 focus:ring-[#c5fa45]/10";

type FormStatus = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const sendingRef = useRef(false);

  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!formRef.current || sendingRef.current) return;

    const form = formRef.current;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "");
    const message = String(data.get("message") ?? "").trim();

    if (
      name.length < 2 ||
      !email ||
      !subjects.includes(subject) ||
      message.length < 10 ||
      message.length > 2000
    ) {
      setStatus("error");
      setFeedback("Please complete all fields correctly.");
      return;
    }

    const serviceId =
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;

    const templateId =
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;

    const publicKey =
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      setFeedback(
        "The contact service is unavailable. Please contact me directly by email."
      );
      return;
    }

    sendingRef.current = true;
    setStatus("sending");
    setFeedback("");

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name,
          email,
          subject,
          message,
        },
        {
          publicKey,
          limitRate: {
            id: "portfolio-contact",
            throttle: 10000,
          },
        }
      );

      setStatus("success");
      setFeedback(
        "Thank you! Your message has been submitted successfully."
      );

      form.reset();
    
} catch (error) {
  const emailError = error as {
    status?: number;
    text?: string;
    message?: string;
  };

  console.log("EmailJS Status:", emailError.status);
  console.log("EmailJS Response:", emailError.text);
  console.log("EmailJS Message:", emailError.message);

  setStatus("error");

  setFeedback(
    "Unable to send your message. Please try again or email me directly."
  );
} finally {
  sendingRef.current = false;
}

  }

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="contact"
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
            07 / LET&apos;S CONNECT
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
            Let&apos;s build something{" "}
            <span className="gradient-text block w-fit">
              meaningful.
            </span>
          </h2>

          <p className="mt-5 max-w-xl leading-relaxed text-zinc-400">
            Have an idea, an opportunity or just want
            to connect? Great things start with a
            conversation.
          </p>
        </motion.div>

        {/* Contact Bento Grid */}

        <div className="grid gap-5 lg:grid-cols-5">

          {/* Contact Information */}

          <motion.article
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bento-card grid-background flex flex-col p-6 md:p-8 lg:col-span-2"
          >
            <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#c5fa45]/10 blur-[100px]" />

            <div className="relative mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#c5fa45]/20 bg-[#c5fa45]/10">
              <MessagesSquare
                size={30}
                strokeWidth={1.5}
                className="text-[#c5fa45]"
              />
            </div>

            <h3 className="relative text-3xl font-bold">
              Start a conversation
              <span className="text-[#c5fa45]">.</span>
            </h3>

            <p className="mt-4 text-sm leading-7 text-zinc-400">
              Feel free to reach out regarding professional
              opportunities, collaborations or interesting
              ideas.
            </p>

            {/* Contact Links */}

            <div className="mt-8 space-y-3">

              {contactLinks.map((item) => {
                const Icon = item.icon;
                const external = item.href.startsWith("https://");

                return (
                  <a
                    key={item.title}
                    href={item.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4 transition hover:border-[#c5fa45]/30 hover:bg-white/5"
                  >
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border"
                      style={{
                        color: item.color,
                        backgroundColor: `${item.color}10`,
                        borderColor: `${item.color}20`,
                      }}
                    >
                      <Icon size={22} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">
                        {item.title}
                      </p>

                      <p className="mt-1 text-xs text-zinc-400">
                        {item.description}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-zinc-500 transition group-hover:text-[#c5fa45]"
                    />
                  </a>
                );
              })}

              {/* Location */}

              <div className="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-orange-400/20 bg-orange-400/10 text-[#ff9b48]">
                  <MapPin size={22} />
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    Location
                  </p>

                  <p className="mt-1 text-xs text-zinc-400">
                    {profile.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Resume Download */}

            <div className="mt-auto pt-8">
              <a
                href={profile.resume}
                download
                className="inline-flex items-center gap-3 rounded-full border border-[#c5fa45]/30 px-5 py-3 text-sm text-[#c5fa45] transition hover:bg-[#c5fa45] hover:text-black"
              >
                <Download size={17} />
                Download Resume
              </a>
            </div>

          </motion.article>

          {/* Contact Form */}

          <motion.article
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bento-card p-6 md:p-10 lg:col-span-3"
          >
            <h3 className="text-3xl font-bold">
              Drop me a message
              <span className="text-[#c5fa45]">.</span>
            </h3>

            <p className="mt-3 text-sm text-zinc-400">
              Tell me a little about yourself and what
              you have in mind.
            </p>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="mt-8 space-y-6"
            >
              <fieldset
                disabled={status === "sending"}
                className="min-w-0 space-y-6"
              >
                {/* Name & Email */}

                <div className="grid gap-5 sm:grid-cols-2">

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-sm text-zinc-300"
                    >
                      Your name
                      <span className="text-[#c5fa45]"> *</span>
                    </label>

                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={100}
                      autoComplete="name"
                      placeholder="John Doe"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-sm text-zinc-300"
                    >
                      Your email
                      <span className="text-[#c5fa45]"> *</span>
                    </label>

                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      placeholder="john@example.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Subject */}

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-sm text-zinc-300"
                  >
                    What&apos;s it about?
                    <span className="text-[#c5fa45]"> *</span>
                  </label>

                  <select
                    id="contact-subject"
                    name="subject"
                    required
                    defaultValue=""
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="" disabled>
                      Select a subject
                    </option>

                    {subjects.map((subject) => (
                      <option key={subject} value={subject}>
                        {subject}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm text-zinc-300"
                  >
                    Your message
                    <span className="text-[#c5fa45]"> *</span>
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    minLength={10}
                    maxLength={2000}
                    rows={6}
                    placeholder="Tell me what's on your mind..."
                    className={`${inputClass} resize-y`}
                  />

                  <p className="mt-2 text-xs text-zinc-500">
                    Maximum 2,000 characters.
                  </p>
                </div>

                {/* Submit Button */}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-[#c5fa45] px-7 py-4 text-sm font-semibold text-black transition hover:bg-[#dcff85] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "sending" ? (
                    <>
                      <LoaderCircle
                        size={19}
                        className="animate-spin motion-reduce:animate-none"
                      />
                      Sending message...
                    </>
                  ) : (
                    <>
                      Send message
                      <Send
                        size={18}
                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </>
                  )}
                </button>
              </fieldset>

              {/* Feedback */}

              <div aria-live="polite">
                {status === "success" && (
                  <div className="flex items-start gap-3 rounded-xl border border-[#c5fa45]/20 bg-[#c5fa45]/5 p-4 text-sm text-[#c5fa45]">
                    <CheckCircle2
                      size={20}
                      className="shrink-0"
                    />
                    {feedback}
                  </div>
                )}

                {status === "error" && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-red-400/20 bg-red-400/5 p-4 text-sm text-red-400"
                  >
                    <AlertCircle
                      size={20}
                      className="shrink-0"
                    />
                    {feedback}
                  </div>
                )}
              </div>

              <p className="text-center text-xs leading-6 text-zinc-500">
                Your contact details will be used to
                respond to your message.
              </p>
            </form>
          </motion.article>
        </div>
      </section>
    </MotionConfig>
  );
}
