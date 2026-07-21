"use client";

import { motion } from "framer-motion";

/**
 * Button — a versatile button/link component.
 *
 * @param {"primary" | "secondary" | "ghost"} variant
 * @param {"md" | "lg"} size
 * @param {string} href       - If provided, renders as <a>.
 * @param {React.ReactNode} icon  - Optional icon element.
 * @param {React.ReactNode} children
 * @param {string} className
 */
export default function Button({
  variant = "primary",
  size = "md",
  href,
  icon,
  children,
  className = "",
  ...props
}) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

  const sizes = {
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3.5 text-base",
  };

  const variants = {
    primary:
      "bg-accent text-white hover:brightness-110 hover:shadow-lg hover:shadow-accent/25 active:scale-[0.97]",
    secondary:
      "bg-surface-elevated text-foreground border border-border hover:border-accent/30 hover:bg-accent/5 active:scale-[0.97]",
    ghost:
      "text-muted hover:text-foreground hover:bg-surface-elevated active:scale-[0.97]",
  };

  const cls = `${baseClasses} ${sizes[size]} ${variants[variant]} ${className}`;

  const inner = (
    <>
      {children}
      {icon && <span className="flex-shrink-0">{icon}</span>}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={cls}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        {...props}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      className={cls}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      {...props}
    >
      {inner}
    </motion.button>
  );
}
