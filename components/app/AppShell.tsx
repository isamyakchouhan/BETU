"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  AudioLines,
  Brain,
  Mic2,
  Smile,
  Plug,
  Settings,
  SquareTerminal,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/dashboard/talk", label: "Talk", icon: AudioLines },
  { href: "/dashboard/commands", label: "Commands", icon: SquareTerminal },
  { href: "/dashboard/memory", label: "Memory", icon: Brain },
  { href: "/dashboard/voice", label: "Voice", icon: Mic2 },
  { href: "/dashboard/personality", label: "Personality", icon: Smile },
  { href: "/dashboard/integrations", label: "Integrations", icon: Plug },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

const MOBILE_NAV = NAV.filter((n) =>
  ["/dashboard", "/dashboard/talk", "/dashboard/commands", "/dashboard/memory", "/dashboard/settings"].includes(n.href)
);

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="relative min-h-screen bg-abyss">
      <div className="pointer-events-none fixed inset-0 bg-aurora opacity-70" />

      {/* sidebar — desktop */}
      <aside className="fixed left-0 top-0 z-40 hidden w-60 flex-col border-r border-white/10 bg-midnight/70 backdrop-blur-2xl lg:flex">
        <div className="p-5">
          <Link href="/dashboard" aria-label="BETU dashboard">
            <Logo />
          </Link>
        </div>
        <nav className="mt-2 flex-1 space-y-1 overflow-y-auto px-3" aria-label="Dashboard navigation">
          {NAV.map((n) => {
            const active = n.href === "/dashboard" ? pathname === n.href : pathname.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                  active
                    ? "bg-violet-deep/25 text-white shadow-glow-violet border border-violet-deep/30"
                    : "text-white/60 hover:bg-white/5 hover:text-white"
                )}
              >
                <n.icon size={17} />
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4">
          <Link href="/" className="block text-xs text-white/45 hover:text-white">
            ← Back to site
          </Link>
        </div>
      </aside>

      <div className="lg:pl-60">{children}</div>

      {/* bottom nav — mobile */}
      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-midnight/80 backdrop-blur-2xl lg:hidden"
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-around px-2 py-2">
          {MOBILE_NAV.map((n) => {
            const active = n.href === "/dashboard" ? pathname === n.href : pathname.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-label={n.label}
                className={cn(
                  "flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 text-[10px] transition-colors",
                  active ? "text-white" : "text-white/50"
                )}
              >
                <n.icon size={20} className={active ? "text-electric-soft" : "text-white/40"} />
                {n.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}