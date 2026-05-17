import { ArrowRight } from "lucide-react";

/**
 * Botón / link de Balance Consultores.
 * Estética fintech-clean: rounded-xl, sombras suaves.
 * Variantes: primary | outline | white | ghost
 */
export default function BCButton({
  as = "a",
  href = "#",
  variant = "primary",
  size = "md",
  withArrow = false,
  className = "",
  children,
  ...props
}) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-xl font-semibold tracking-tight transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-bc-blue focus-visible:ring-offset-2";

  const sizes = {
    md: "px-5 py-3 text-sm",
    lg: "px-7 py-4 text-[15px]",
  };

  const variants = {
    primary:
      "bg-bc-blue text-white shadow-bc-blue hover:bg-bc-blue-dark hover:-translate-y-0.5",
    outline:
      "border border-bc-line bg-white text-bc-ink hover:border-bc-blue hover:text-bc-blue",
    white:
      "bg-white text-bc-blue shadow-bc-sm hover:-translate-y-0.5",
    ghost: "text-bc-ink hover:text-bc-blue",
  };

  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  const Tag = as;

  return (
    <Tag href={Tag === "a" ? href : undefined} className={cls} {...props}>
      {children}
      {withArrow && (
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </Tag>
  );
}
