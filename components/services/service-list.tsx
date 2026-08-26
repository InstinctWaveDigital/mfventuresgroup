"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { serviceIcons } from "@/components/illustrations/service-icons";

export function ServiceList() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="border-t border-[var(--color-border)]">
      {services.map((service) => {
        const Icon = serviceIcons[service.id as keyof typeof serviceIcons];
        return (
          <Link
            key={service.id}
            href={`/services/${service.slug}`}
            onMouseEnter={() => setHovered(service.id)}
            onMouseLeave={() => setHovered(null)}
            className="group relative block border-b border-[var(--color-border)] overflow-hidden"
          >
            <motion.div
              className="absolute inset-0 bg-[var(--color-surface)]"
              initial={{ x: "-100%" }}
              animate={{ x: hovered === service.id ? "0%" : "-100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
            <div className="relative flex items-center gap-5 sm:gap-8 px-2 py-8 sm:py-10">
              <span className="font-mono text-sm text-[var(--color-accent-light)] shrink-0 w-6">
                {service.number}
              </span>
              {Icon && (
                <Icon className="hidden sm:block w-9 h-9 shrink-0 text-[var(--color-brand)] transition-colors group-hover:text-[var(--color-accent-light)]" />
              )}
              <div className="flex-1 min-w-0">
                <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-semibold leading-tight">
                  {service.title}
                </h3>
                <p className="mt-2 hidden sm:block text-sm text-[var(--color-text-secondary)] max-w-xl">
                  {service.shortDescription}
                </p>
              </div>
              <ArrowUpRight
                size={22}
                strokeWidth={1.75}
                className="shrink-0 text-[var(--color-text-muted)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--color-accent-light)]"
              />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
