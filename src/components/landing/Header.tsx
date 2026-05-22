import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

export function Header() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 inset-x-0 z-50"
    >
      <div className="mx-auto mt-4 max-w-7xl px-4">
        <div className="glass flex items-center justify-between rounded-2xl px-4 py-3 shadow-elegant">
          <a href="#" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/15 ring-1 ring-primary/30">
              <ShieldCheck className="h-4 w-4 text-primary" />
            </span>
            <span className="text-sm font-semibold tracking-tight">
              Certified <span className="text-primary">Freelancer</span>
            </span>
          </a>
          <a
            href="#waitlist"
            className="group relative inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-all hover:shadow-glow"
          >
            Join Waitlist
          </a>
        </div>
      </div>
    </motion.header>
  );
}
