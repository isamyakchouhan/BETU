import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { DemoBadge } from "@/components/ui/DemoBadge";

const SECTIONS = [
  {
    title: "Product",
    links: [
      { label: "Live Demo", href: "/#demo" },
      { label: "Create BETU", href: "/onboarding" },
      { label: "Talk to BETU", href: "/discuss" },
      { label: "Dashboard", href: "/dashboard" },
    ],
  },
  {
    title: "Companion",
    links: [
      { label: "Commands", href: "/dashboard/commands" },
      { label: "Memory", href: "/dashboard/memory" },
      { label: "Voice", href: "/dashboard/voice" },
      { label: "Personality", href: "/dashboard/personality" },
    ],
  },
  {
    title: "Trust",
    links: [
      { label: "Privacy", href: "/#privacy" },
      { label: "Voice consent", href: "/dashboard/voice" },
      { label: "Data export", href: "/dashboard/memory" },
      { label: "Integrations", href: "/dashboard/integrations" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-midnight/40 py-14">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-deep/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Logo size={30} />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              Speak. Command. Connect. BETU is the AI that listens, understands
              and talks with you naturally.
            </p>
            <div className="mt-4">
              <DemoBadge />
            </div>
          </div>
          {SECTIONS.map((s) => (
            <div key={s.title}>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                {s.title}
              </p>
              <ul className="space-y-2.5">
                {s.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-white/60 transition-colors hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} BETU. Your Voice. Your Companion.</p>
          <p className="font-mono">
            A personal AI voice companion — never a chatbot.
          </p>
        </div>
      </div>
    </footer>
  );
}