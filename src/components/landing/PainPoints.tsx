import { motion } from "framer-motion";
import { Swords, Ghost, Percent } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const items = [
  { icon: Swords, title: "Bidding wars", text: "Racing against $5/hr profiles in endless proposal threads." },
  { icon: Ghost, title: "Ghosting clients", text: "Clients who disappear the moment they see your actual rate." },
  { icon: Percent, title: "20% platform fees", text: "Marketplaces taking a fifth of every dollar you earn." },
];

export function PainPoints() {
  return (
    <section className="relative py-12 md:py-16">
      <div className="absolute inset-0 bg-dots opacity-40" />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="The Problem"
          title={<>The Freelance Race To <span className="text-gradient">The Bottom</span> Ends Here.</>}
        />

        <div className="relative mt-16 grid gap-6 md:grid-cols-3">
          {/* connection line */}
          <svg className="absolute left-0 right-0 top-1/2 hidden -translate-y-1/2 md:block" viewBox="0 0 1000 4" preserveAspectRatio="none" height="4">
            <motion.line
              x1="0" y1="2" x2="1000" y2="2"
              stroke="oklch(0.78 0.17 65 / 0.4)" strokeWidth="1" strokeDasharray="6 6"
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.5 }}
            />
          </svg>

          {items.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-2xl border border-border bg-card/60 p-7 backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow"
            >
              <div className="mb-5 inline-grid h-12 w-12 place-items-center rounded-xl bg-primary/10 ring-1 ring-primary/20">
                <Icon className="h-5 w-5 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
              <div className="absolute right-5 top-5 text-xs font-mono text-muted-foreground/40">0{i + 1}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
