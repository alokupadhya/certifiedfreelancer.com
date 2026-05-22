import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";

export function FinalCTA() {
  return (
    <section id="waitlist" className="relative py-12 md:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glow-border relative overflow-hidden rounded-3xl bg-gradient-to-br from-card to-surface-elevated p-12 text-center shadow-elegant md:p-20"
        >
          <div className="absolute inset-0 bg-grid opacity-40" />
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, oklch(0.78 0.17 65 / 0.2), transparent 60%)" }} />

          {/* converging lines */}
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 800 400" preserveAspectRatio="none">
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.line
                key={i}
                x1={i * 200} y1="0" x2="400" y2="200"
                stroke="oklch(0.78 0.17 65 / 0.3)" strokeWidth="1" strokeDasharray="4 6"
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
                transition={{ duration: 1.2, delay: i * 0.1 }}
              />
            ))}
          </svg>

          <div className="relative">
            <motion.div
              animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="mx-auto mb-8 grid h-16 w-16 place-items-center rounded-2xl bg-primary/15 ring-1 ring-primary/30 shadow-glow"
            >
              <ShieldCheck className="h-7 w-7 text-primary" strokeWidth={1.5} />
            </motion.div>

            <h2 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Your Skills Deserve <span className="text-gradient">Better Clients.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
              Join the waitlist. Be the first to get certified. Charge what you're actually worth.
            </p>

            <a
              href="https://certifiedfreelancer.com"
              className="group mt-10 inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-glow transition-all hover:-translate-y-0.5 hover:shadow-glow-strong"
            >
              Join the Waitlist
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
