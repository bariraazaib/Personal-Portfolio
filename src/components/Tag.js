"use client";

/**
 * Tag — a pill / chip for skills and project tech tags.
 *
 * @param {React.ReactNode} children
 * @param {"default" | "accent" | "outline"} variant
 * @param {string} className
 */
export default function Tag({
  children,
  variant = "default",
  className = "",
  ...props
}) {
  const variants = {
    default:
      "bg-accent/10 text-accent border-accent/15",
    accent:
      "bg-accent/20 text-accent border-accent/25",
    outline:
      "bg-transparent text-muted border-border hover:text-foreground hover:border-accent/30",
  };

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 rounded-full
        border px-3 py-1 text-xs font-medium
        transition-colors duration-200
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </span>
  );
}
