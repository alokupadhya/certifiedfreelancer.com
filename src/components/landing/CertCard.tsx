import { motion } from "framer-motion";
import { BadgeCheck, Sparkles } from "lucide-react";

export function CertCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateY: -8 }}
      animate={{ opacity: 1, y: 0, rotateY: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
      className="relative mx-auto w-full max-w-md"
      style={{ perspective: 1200 }}
    >
      {/* floating connection nodes */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-6 -right-6 z-20 flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground shadow-glow"
      >
        <Sparkles className="h-3 w-3" /> VERIFIED
      </motion.div>

      <div className="glow-border relative overflow-hidden rounded-3xl bg-card/80 p-8 shadow-elegant animate-pulse-glow">
        {/* scan line */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent animate-scanline" />

        {/* corner ticks */}
        <div className="absolute top-3 left-3 h-3 w-3 border-l border-t border-primary/60" />
        <div className="absolute top-3 right-3 h-3 w-3 border-r border-t border-primary/60" />
        <div className="absolute bottom-3 left-3 h-3 w-3 border-l border-b border-primary/60" />
        <div className="absolute bottom-3 right-3 h-3 w-3 border-r border-b border-primary/60" />

        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          <span>CF–ID 0024</span>
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" /> LIVE
          </span>
        </div>

        <div className="mt-6 flex items-center gap-4">
          <div className="relative">
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-primary to-primary-glow text-xl font-bold text-primary-foreground">
              JD
            </div>
            <BadgeCheck className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-background text-primary" />
          </div>
          <div>
            <div className="text-lg font-semibold">Jane Doe</div>
            <div className="text-sm text-muted-foreground">Full-Stack Developer</div>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <div>
            <div className="mb-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Skills</div>
            <div className="flex flex-wrap gap-2">
              {["React", "Node.js", "TypeScript"].map((s) => (
                <span key={s} className="rounded-md border border-border bg-secondary/60 px-2.5 py-1 text-xs font-medium">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-end justify-between border-t border-border pt-4">
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Hourly Rate</div>
              <div className="text-2xl font-bold text-gradient">$120<span className="text-sm text-muted-foreground">/hr</span></div>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary ring-1 ring-primary/30">
              <BadgeCheck className="h-3.5 w-3.5" /> Certified
            </div>
          </div>
        </div>
      </div>

      {/* connecting line dots */}
      <svg className="absolute -left-12 top-1/2 hidden h-32 w-12 -translate-y-1/2 md:block" viewBox="0 0 48 128" fill="none">
        <motion.path
          d="M0 64 L48 64"
          stroke="oklch(0.78 0.17 65)"
          strokeWidth="1"
          strokeDasharray="4 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, delay: 0.8 }}
        />
        <circle cx="0" cy="64" r="3" fill="oklch(0.78 0.17 65)" />
      </svg>
    </motion.div>
  );
}
