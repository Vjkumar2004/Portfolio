"use client";
import { ReactNode } from "react";
import { motion } from "framer-motion";

type SectionProps = {
  id?: string;
  className?: string;
  children: ReactNode;
  delay?: number;
};

export function Section({ id, className, children, delay = 0 }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 ${className ?? ""}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay }}
      >
        {children}
      </motion.div>
    </section>
  );
}

export function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-8 text-center">
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">{title}</h2>
      {subtitle ? (
        <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>
      ) : null}
    </div>
  );
}


