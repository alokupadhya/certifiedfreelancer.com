import { motion } from "framer-motion";
import { Wallet, BadgeCheck, Building2, Vote } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const perks = [
  { icon: Wallet, title: "0% Platform Fees", text: "Forever. Keep every dollar you earn." },
  { icon: BadgeCheck, title: "Permanent Verified Badge", text: "Your founding-member status, locked in for life." },
  { icon: Building2, title: "Priority Enterprise Access", text: "First in line for high-budget enterprise briefs." },
  { icon: Vote, title: "Shape the Platform", text: "Direct input on features, policies, and the road ahead." },
];

export function Perks() {
  return (
    <section className="relative py-12 md:py-16">
      <div className="absolute inset-0 bg-dots opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Founding Members"
          title={<>Founding Members Get <span className="text-gradient">Perks For Life.</span></>}
          sub="Only 500 founding spots remaining."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glow-border group relative overflow-hidden rounded-2xl bg-card/60 p-6 backdrop-blur-sm transition-all hover:-translate-y-1"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-primary/10 ring-1 ring-primary/20">
                  <Icon className="h-5 w-5 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
