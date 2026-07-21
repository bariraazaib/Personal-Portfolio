"use client";

import { motion } from "framer-motion";

/**
 * Card — a glassmorphic container with hover effects.
 *
 * @param {React.ReactNode} children
 * @param {string}  className   - Extra classes.
 * @param {boolean} hoverable   - Enable hover lift effect (default true).
 * @param {object}  props       - Any remaining props passed to the wrapper div.
 */
export default function Card({
  children,
  className = "",
  hoverable = true,
  ...props
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      whileHover={hoverable ? { y: -4, transition: { duration: 0.2 } } : {}}
      className={`
        group relative overflow-hidden rounded-2xl
        backdrop-blur-md
        border border-border
        p-6
        transition-shadow duration-300
        ${hoverable ? "hover:shadow-xl hover:shadow-accent/5 hover:border-accent/20" : ""}
        ${className}
      `}
      style={{ background: "linear-gradient(135deg, rgba(250, 142, 120, 0.25), rgba(144, 238, 144, 0.2))" }}
      {...props}
    >
      {/* Subtle gradient shimmer on hover */}
      {hoverable && (
        <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-accent/5 via-transparent to-transparent" />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
