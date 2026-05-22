import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { PainPoints } from "@/components/landing/PainPoints";
import { Certification } from "@/components/landing/Certification";
import { Steps } from "@/components/landing/Steps";
import { Testimonials } from "@/components/landing/Testimonials";
import { Perks } from "@/components/landing/Perks";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Certified Freelancer — Stop Competing With Amateurs" },
      { name: "description", content: "Get certified. Charge premium rates. Get matched with clients who pay what you're worth. Join 2,400+ freelancers on the waitlist." },
      { property: "og:title", content: "Certified Freelancer — Stop Competing With Amateurs" },
      { property: "og:description", content: "Get certified. Charge premium rates. Get matched with clients who pay what you're worth." },
    ],
  }),
});

function Index() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Header />
      <Hero />
      <PainPoints />
      <Certification />
      <Steps />
      <Testimonials />
      <Perks />
      <FinalCTA />
      <Footer />
    </main>
  );
}
