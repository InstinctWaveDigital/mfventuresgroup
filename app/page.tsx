import { HomeHero } from "@/components/hero/home-hero";
import { CredibilityStrip } from "@/components/sections/credibility-strip";
import { ServiceList } from "@/components/services/service-list";
import { LeadershipPreview } from "@/components/leadership/leadership-preview";
import { CtaSection } from "@/components/sections/cta-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <>
      <HomeHero />
      <CredibilityStrip />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-4">
            <SectionHeading
              eyebrow="What We Do"
              title="Five service lines, one accountable partner"
              description="From sourcing the right supplier to commissioning the equipment on site — procurement and engineering handled under one roof."
            />
            <Button href="/services" variant="ghost" className="shrink-0">
              All services
            </Button>
          </div>
          <ServiceList />
        </div>
      </section>

      <LeadershipPreview />
      <CtaSection />
    </>
  );
}
