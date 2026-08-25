"use client";

import { motion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TitleBlock } from "@/components/ui/title-block";
import { site } from "@/data/site";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function HomeHero() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--color-border)]">
      <div className="absolute inset-0 bp-grid pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--color-bg)] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 pt-20 pb-24 sm:pt-28 sm:pb-32">
        <motion.div
          initial="hidden"
          animate="visible"
          custom={0}
          variants={fadeUp}
        >
          <TitleBlock
            fields={[
              { label: "Sector", value: "Oil & Gas" },
              { label: "Vendor Status", value: "Chevron NG — Cat. 1" },
              { label: "Base", value: "Lagos, Nigeria" },
            ]}
          />
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="visible"
          custom={1}
          variants={fadeUp}
          className="mt-8 max-w-3xl font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05] text-balance"
        >
          Procurement and engineering support built for the demands of
          international oil companies.
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="visible"
          custom={2}
          variants={fadeUp}
          className="mt-6 max-w-xl text-lg text-[var(--color-text-secondary)] leading-relaxed"
        >
          MF Ventures Services Ltd sources, engineers and delivers — from
          supplier qualification through equipment commissioning — as a
          Category 1 vendor to Chevron Nigeria.
        </motion.p>

        <motion.div
          initial="hidden"
          animate="visible"
          custom={3}
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Button href={site.primaryCta.href} variant="primary">
            {site.primaryCta.label}
          </Button>
          <Button href={site.secondaryCta.href} variant="secondary">
            {site.secondaryCta.label}
          </Button>
        </motion.div>
      </div>

      {/* Tick-marked frame, echoing a drawing sheet's border marks */}
      <div className="hidden lg:block absolute top-8 right-8 tick-corners w-24 h-24 pointer-events-none" />
    </section>
  );
}
