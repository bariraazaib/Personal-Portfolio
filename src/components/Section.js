"use client";

import { motion } from "framer-motion";

/**
 * Section — full-width section wrapper with consistent padding, optional title & subtitle.
 *
 * @param {string}  id         - The section anchor id (e.g. "about").
 * @param {string}  title      - Section heading.
 * @param {string}  subtitle   - Optional description below the heading.
 * @param {React.ReactNode} children
 * @param {string}  className  - Extra classes for the inner container.
 */
export default function Section({
  id,
  title,
  subtitle,
  children,
  className = "",
}) {
  return (
    <section id={id} className="relative scroll-mt-24 py-20 md:py-28">
      <div className={`mx-auto max-w-6xl px-6 ${className}`}>
        {title && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-12 md:mb-16"
          >
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {title}
              <span className="text-accent">.</span>
            </h2>
            {subtitle && (
              <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
                {subtitle}
              </p>
            )}
            {/* Accent underline */}
            <div className="mt-4 h-1 w-12 rounded-full bg-accent" />
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
