import Link from "next/link";
import { Terminal, Home } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#030303] text-foreground p-6 text-center select-none relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="space-y-6 max-w-md relative z-10">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary border border-primary/20 rounded-xl px-4 py-2 text-xs font-mono font-bold uppercase select-none">
          <Terminal className="h-4 w-4" />
          <span>ERROR 404 // ROUTE_NOT_FOUND</span>
        </div>

        <h1 className="font-display text-4xl sm:text-6xl font-black tracking-tight uppercase text-zinc-100">
          Lost in Space
        </h1>

        <p className="font-sans text-sm text-zinc-400 leading-relaxed font-light">
          The coordinates you requested do not point to any active node in the ecosystem. Verify the URL or return to the main dashboard.
        </p>

        <div className="pt-2 flex justify-center">
          <MagneticButton>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-2xl font-medium transition-all duration-300 shadow-[0_0_15px_rgba(99,102,241,0.25)] hover:shadow-[0_0_25px_rgba(99,102,241,0.45)] hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <Home className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
