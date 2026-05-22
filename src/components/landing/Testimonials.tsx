import { motion } from "framer-motion";
import { Quote, Users } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import avatar1 from "@/assets/avatar-1.jpg";
import avatar2 from "@/assets/avatar-2.jpg";
import avatar3 from "@/assets/avatar-3.jpg";

const items = [
  {
    quote: "Finally a platform that treats serious freelancers like serious professionals. The certification process actually filters out the noise.",
    name: "Freelance Designer", loc: "Berlin, DE", avatar: avatar1,
  },
  {
    quote: "I've doubled my rate since joining the waitlist for early access. Premium clients see the badge and don't even negotiate.",
    name: "Full-Stack Developer", loc: "Toronto, CA", avatar: avatar2,
  },
  {
    quote: "No more bidding wars. No more ghosting. Just clients who respect what I bring to the table.",
    name: "Product Consultant", loc: "Austin, TX", avatar: avatar3,
  },
];

export function Testimonials() {
  return (
    <section className="relative py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Social Proof"
          title={<>Trusted by <span className="text-gradient">2,400+ Freelancers.</span></>}
          sub="Backed by industry experts • Community-driven platform"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((t, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-2xl border border-border bg-card/60 p-7 backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow"
            >
              <Quote className="h-6 w-6 text-primary/60" strokeWidth={1.5} />
              <blockquote className="mt-4 text-sm leading-relaxed text-foreground/90">"{t.quote}"</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="h-11 w-11 rounded-full object-cover ring-2 ring-primary/30"
                />
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.loc}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground"
        >
          <Users className="h-4 w-4 text-primary" />
          <span>2,400+ freelancers on the waitlist · 500 founding spots remaining</span>
        </motion.div>
      </div>
    </section>
  );
}
