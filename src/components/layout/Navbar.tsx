
"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import { navigation } from "@/data/portfolio";

const trackedSections = [
  { id: "home", navigation: "#home" },
  { id: "projects", navigation: "#projects" },
  { id: "services", navigation: "#skills" },
  { id: "skills", navigation: "#skills" },
  { id: "about", navigation: "#about" },
  { id: "experience", navigation: "#about" },
  { id: "education", navigation: "#about" },
  { id: "contact", navigation: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    let frame = 0;

    function updateActiveSection() {
      const marker = Math.max(
        150,
        window.innerHeight * 0.3
      );

      let currentSection = "#home";

      for (const section of trackedSections) {
        const element = document.getElementById(section.id);

        if (
          element &&
          element.getBoundingClientRect().top <= marker
        ) {
          currentSection = section.navigation;
        }
      }

      const reachedBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 10;

      if (
        reachedBottom &&
        document.getElementById("contact")
      ) {
        currentSection = "#contact";
      }

      setActiveSection(currentSection);
    }

    function handleScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateActiveSection);
    }

    updateActiveSection();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);
    window.addEventListener("hashchange", handleScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("hashchange", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 border-b border-white/5 bg-[#070807]/90 backdrop-blur-xl"
    >
      <div className="relative mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 md:px-12">

        {/* Logo */}

        <a
          href="#home"
          aria-label="Homepage"
          onClick={() => setIsOpen(false)}
          className="text-4xl font-bold tracking-tighter text-[#c5fa45]"
        >
          g<span className="text-white">.</span>
        </a>

        {/* Desktop Navigation */}

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#151715]/90 p-1.5 md:flex"
        >
          {navigation.map((item) => {
            const isActive = activeSection === item.href;

            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative rounded-full px-6 py-3 text-sm transition-colors ${
                  isActive
                    ? "text-[#c5fa45]"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-navigation"
                    className="absolute inset-0 rounded-full bg-[#c5fa45]/10"
                    transition={{ duration: 0.25 }}
                  />
                )}

                <span className="relative z-10">
                  {item.label}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Contact Button */}

        <a
          href="#contact"
          aria-current={
            activeSection === "#contact"
              ? "location"
              : undefined
          }
          className="group hidden items-center gap-3 rounded-full bg-[#c5fa45] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[#dcff85] md:flex"
        >
          Let&apos;s talk

          <ArrowUpRight
            size={17}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>

        {/* Mobile Menu Toggle */}

        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-full border border-white/10 p-3 text-[#c5fa45] md:hidden"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Mobile Navigation */}

        <AnimatePresence>
          {isOpen && (
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute left-6 right-6 top-full mt-2 rounded-3xl border border-white/10 bg-[#151715] p-4 shadow-2xl md:hidden"
            >
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={
                    activeSection === item.href
                      ? "location"
                      : undefined
                  }
                  onClick={() => setIsOpen(false)}
                  className={`block rounded-xl px-5 py-4 text-sm ${
                    activeSection === item.href
                      ? "bg-[#c5fa45]/10 text-[#c5fa45]"
                      : "text-zinc-300 hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </a>
              ))}

              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-3 flex items-center justify-center gap-3 rounded-full bg-[#c5fa45] py-3 text-sm font-semibold text-black"
              >
                Let&apos;s talk
                <ArrowUpRight size={17} />
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
