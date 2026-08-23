"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Live Demo", href: "#demo" },
  { label: "How it works", href: "#how" },
  { label: "Personality", href: "#personality" },
  { label: "Voice", href: "#voice" },
  { label: "Commands", href: "#commands" },
  { label: "Privacy", href: "#privacy" },
];

export default function LandingNav() {
  const [open, setOpen] = useState(false);

  const scrollTo = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="mx-auto mt-3 flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-abyss/60 px-4 py-2.5 backdrop-blur-2xl md:px-6">
        <Link
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          aria-label="BETU home"
        >
          <Logo />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => scrollTo(l.href)}
              className="text-sm text-white/65 transition-colors hover:text-white"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <DemoBadge className="hidden xl:inline-flex" />
          <Link href="/onboarding">
            <Button size="sm">Create Your BETU</Button>
          </Link>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* mobile menu */}
      {open ? (
        <motion.nav
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-2 w-[calc(100%-2rem)] rounded-2xl border border-white/10 bg-midnight/95 p-4 backdrop-blur-2xl lg:hidden"
          aria-label="Mobile"
        >
          {LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => scrollTo(l.href)}
              className="block w-full rounded-lg px-3 py-2.5 text-left text-sm text-white/75 hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </button>
          ))}
          <div className="mt-3">
            <Link href="/onboarding" className="block w-full">
              <Button className="w-full">Create Your BETU</Button>
            </Link>
          </div>
        </motion.nav>
      ) : null}
    </motion.header>
  );
}