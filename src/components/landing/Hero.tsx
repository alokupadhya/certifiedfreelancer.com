import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BackgroundFX } from "./BackgroundFX";
import { CertCard } from "./CertCard";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const } }),
};

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-28 pb-12 md:pt-32 md:pb-16">
      <BackgroundFX />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2">
        <div>
          <motion.div initial="hidden" animate="show" custom={0} variants={fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
              </span>
              Now accepting early access members
            </span>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="show"
            custom={1}
            variants={fadeUp}
            className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl"
          >
            Stop Competing<br />With <span className="text-gradient">Amateurs.</span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="show"
            custom={2}
            variants={fadeUp}
            className="mt-6 max-w-xl text-lg text-muted-foreground"
          >
            Get certified. Charge premium rates. Get matched with clients who pay what you're worth.
          </motion.p>

          <motion.div initial="hidden" animate="show" custom={3} variants={fadeUp} className="mt-8 flex flex-col items-start gap-4">
            <a
              href="#waitlist"
              className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:-translate-y-0.5 hover:shadow-glow-strong"
            >
              Get Early Access
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <p className="text-sm text-muted-foreground">Join 2,400+ freelancers on the waitlist. No spam.</p>
          </motion.div>
        </div>

        <CertCard />
      </div>
    </section>
  );
}
