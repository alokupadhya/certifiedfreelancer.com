import { motion } from "framer-motion";
import { FileText, ShieldCheck, TrendingUp } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const steps = [
  { n: "01", icon: FileText, title: "Apply", text: "Submit your skills & portfolio — takes under 2 minutes." },
  { n: "02", icon: ShieldCheck, title: "Get Certified", text: "Pass our skill assessment and show clients you're the real deal." },
  { n: "03", icon: TrendingUp, title: "Earn More", text: "Get matched with serious clients at premium rates. No bidding, no fee race." },
];

export function Steps() {
  return (
    <section className="relative py-12 md:py-16">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="The Process" title={<>Three Steps To <span className="text-gradient">Better Clients.</span></>} />

        <div className="relative mt-20 grid gap-8 md:grid-cols-3">
          {steps.map(({ n, icon: Icon, title, text }, i) => (
            <motion.div
              key={n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative"
            >
              <div className="relative rounded-2xl border border-border bg-card/60 p-8 backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 + 0.2 }}
                    className="text-5xl font-bold text-gradient"
                  >
                    {n}
                  </motion.span>
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 ring-1 ring-primary/20">
                    <Icon className="h-5 w-5 text-primary" strokeWidth={1.5} />
                  </div>
                </div>
                <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{text}</p>
              </div>
              {i < steps.length - 1 && (
                <svg className="pointer-events-none absolute top-14 hidden md:block" style={{ left: "calc(100% + 0px)", width: "2rem" }} height="2" preserveAspectRatio="none" viewBox="0 0 32 2">
                  <motion.line
                    x1="0" y1="1" x2="32" y2="1" stroke="oklch(0.78 0.17 65)" strokeWidth="1" strokeDasharray="4 4"
                    initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.15 + 0.4 }}
                  />
                </svg>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
