import Reveal from "@/components/shared/Reveal";

/**
 * Encabezado de sección de Balance Consultores.
 * Identidad "ledger": índice monospace + línea guía + label.
 */
export default function BCSectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
  className = "",
}) {
  const isCenter = align === "center";

  return (
    <div
      className={`${isCenter ? "mx-auto text-center" : "text-left"} max-w-2xl ${className}`}
    >
      {eyebrow && (
        <Reveal>
          <div
            className={`flex items-center gap-3 ${
              isCenter ? "justify-center" : ""
            }`}
          >
            {index && (
              <span
                className={`font-mono text-xs ${
                  light ? "text-white/60" : "text-bc-blue"
                }`}
              >
                {index}
              </span>
            )}
            <span
              className={`h-px w-10 ${light ? "bg-white/25" : "bg-bc-line"}`}
            />
            <span
              className={`text-xs font-semibold uppercase tracking-eyebrow ${
                light ? "text-white/70" : "text-bc-gray"
              }`}
            >
              {eyebrow}
            </span>
          </div>
        </Reveal>
      )}

      <Reveal delay={80}>
        <h2
          className={`mt-5 text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl ${
            light ? "text-white" : "text-bc-ink"
          }`}
        >
          {title}
        </h2>
      </Reveal>

      {subtitle && (
        <Reveal delay={150}>
          <p
            className={`mt-4 text-base leading-relaxed sm:text-lg ${
              isCenter ? "mx-auto" : ""
            } ${light ? "text-white/70" : "text-bc-gray"}`}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
