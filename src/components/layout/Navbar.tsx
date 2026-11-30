
"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { profile, navigation } from "@/data/portfolio";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50 border-b border-white/5 bg-[#070807]/85 backdrop-blur-xl"
    >
      <div className="relative mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 md:px-12">

        {/* Logo */}
        <a
          href="#home"
          aria-label="Homepage"
          className="text-4xl font-bold tracking-tighter text-[#c5fa45]"
        >
          g<span className="text-white">.</span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#151715]/90 p-1.5 backdrop-blur-xl md:flex"
        >
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`rounded-full px-6 py-3 text-sm transition hover:bg-white/5 hover:text-[#c5fa45] ${
                item.label === "Home"
                  ? "bg-[#c5fa45]/10 text-[#c5fa45]"
                  : "text-zinc-400"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Contact Button */}
        <a
          href={`mailto:${profile.email}`}
          className="group hidden items-center gap-3 rounded-full bg-[#c5fa45] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[#dcff85] md:flex"
        >
          Let&apos;s talk

          <ArrowUpRight
            size={17}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>

        {/* Mobile Menu */}
        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-full border border-white/10 p-3 text-[#c5fa45] md:hidden"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute left-6 right-6 top-24 rounded-3xl border border-white/10 bg-[#151715] p-4 md:hidden"
            >
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-xl px-5 py-4 text-zinc-300 hover:bg-white/5 hover:text-[#c5fa45]"
                >
                  {item.label}
                </a>
              ))}

              <a
                href={`mailto:${profile.email}`}
                className="mt-3 block rounded-full bg-[#c5fa45] py-3 text-center font-semibold text-black"
              >
                Let&apos;s talk
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
