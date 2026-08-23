import { cn } from "@/lib/utils";

export function Logo({
  size = 34,
  className,
  wordmark = true,
}: {
  size?: number;
  className?: string;
  wordmark?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className="relative inline-block rounded-full"
        style={{ width: size, height: size }}
        aria-hidden
      >
        <span
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 35% 30%, #e0e7ff, #a78bfa 45%, #6d4aff 70%, #1e1b4b 100%)",
            boxShadow: "0 0 24px rgba(139,92,246,0.55)",
          }}
        />
        <span
          className="absolute inset-[22%] rounded-full border border-violet-soft/70"
          style={{ boxShadow: "inset 0 0 10px rgba(224,231,255,0.6)" }}
        />
        <span
          className="absolute inset-[46%] rounded-full bg-white/90"
          style={{ boxShadow: "0 0 8px rgba(224,231,255,0.9)" }}
        />
      </span>
      {wordmark ? (
        <span className="font-display text-xl font-bold tracking-[0.22em] text-white">
          BETU
        </span>
      ) : null}
    </span>
  );
}