import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-abyss px-6 text-center">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[380px] w-[600px] -translate-x-1/2 rounded-full bg-violet-deep/20 blur-[140px]" />
      <div className="relative z-10 mb-8">
        <Logo size={36} />
      </div>
      <h1 className="relative z-10 font-display text-6xl font-bold text-white">
        404
      </h1>
      <p className="relative z-10 mt-3 max-w-md text-white/60">
        That page drifted out of orbit. Let me bring you back somewhere warm.
      </p>
      <div className="relative z-10 mt-8">
        <Link href="/">
          <Button>Back to BETU home</Button>
        </Link>
      </div>
    </div>
  );
}