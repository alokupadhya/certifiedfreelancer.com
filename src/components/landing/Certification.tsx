import { motion } from "framer-motion";
import { BadgeCheck, Target, Briefcase, Users } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import certShowcase from "@/assets/cert-showcase.png";

const benefits = [
  { icon: BadgeCheck, title: "Verified badge", text: "Stand out from the crowd with an instantly recognizable seal." },
  { icon: Target, title: "Priority matching", text: "Get matched first with serious, high-paying clients." },
  { icon: Briefcase, title: "Premium-only job board", text: "No lowball projects. Only briefs worth your time." },
  { icon: Users, title: "Vetted community", text: "Connect with like-minded, top-tier professionals." },
];

export function Certification() {
  return (
    <section className="relative py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="The Solution"
          title={<>Certification <span className="text-gradient">Changes Everything.</span></>}
          sub="One assessment. One badge. A completely different class of client."
        />

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-5">
          {/* image showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative lg:col-span-2"
          >
            <div className="glow-border relative overflow-hidden rounded-3xl">
              <img
                src={certShowcase}
                alt="Certified freelancer working with a glowing certification badge"
                loading="lazy"
                width={1024}
                height={1024}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute right-5 top-5 h-14 w-14 rounded-full border border-dashed border-primary/50"
              />
              <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-background/70 px-3 py-1.5 text-xs font-semibold backdrop-blur-md ring-1 ring-primary/30">
                <BadgeCheck className="h-3.5 w-3.5 text-primary" />
                <span className="text-primary uppercase tracking-wider">Tier · I Certified</span>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
            {benefits.map(({ icon: Icon, title, text }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group rounded-2xl border border-border bg-card/60 p-5 transition-all hover:border-primary/40 hover:bg-card"
              >
                <div className="flex items-start gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 ring-1 ring-primary/20">
                    <Icon className="h-4 w-4 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="font-semibold">{title}</div>
                    <div className="mt-1 text-sm text-muted-foreground">{text}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
