import { Check } from "lucide-react";
import Container from "@/components/shared/Container";
import BCButton from "./BC-Button";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { site, hero } from "../data/BC-content";

export default function BCHero() {
  const { panel } = hero;
  const maxBar = Math.max(...panel.chart);
  const waLink = buildWhatsAppLink(site.whatsapp, site.whatsappMessage);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-bc-hero pt-28 pb-20 sm:pt-32 lg:pt-40 lg:pb-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-bc-grid [background-size:54px_54px] [mask-image:radial-gradient(70%_50%_at_50%_0%,black,transparent)]" />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16">
          {/* Texto */}
          <div>
            <div
              className="flex animate-fade-in items-center gap-3"
              style={{ animationDelay: "0ms" }}
            >
              <span className="font-mono text-xs text-bc-blue">00</span>
              <span className="h-px w-10 bg-bc-line" />
              <span className="text-xs font-semibold uppercase tracking-eyebrow text-bc-gray">
                {hero.eyebrow}
              </span>
            </div>

            <h1
              className="mt-6 animate-fade-up text-balance text-4xl font-bold leading-[1.1] tracking-tight text-bc-ink sm:text-5xl lg:text-[3.4rem]"
              style={{ animationDelay: "80ms" }}
            >
              {hero.title}
            </h1>

            <p
              className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-bc-gray sm:text-lg"
              style={{ animationDelay: "180ms" }}
            >
              {hero.subtitle}
            </p>

            <div
              className="mt-9 flex animate-fade-up flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: "280ms" }}
            >
              <BCButton
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                withArrow
              >
                {hero.primaryCta}
              </BCButton>
              <BCButton href="#servicios" variant="outline" size="lg">
                {hero.secondaryCta}
              </BCButton>
            </div>

            <div
              className="mt-12 grid max-w-lg animate-fade-up grid-cols-3 gap-6 border-t border-bc-line pt-7"
              style={{ animationDelay: "380ms" }}
            >
              {hero.stats.map((s) => (
                <div key={s.label}>
                  <div className="tnum font-mono text-2xl font-bold tracking-tight text-bc-ink sm:text-3xl">
                    {s.value}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-bc-gray sm:text-sm">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Panel decorativo */}
          <div
            className="relative animate-fade-up"
            style={{ animationDelay: "320ms" }}
          >
            <div className="relative z-10 rounded-4xl border border-bc-line bg-white p-6 shadow-bc-md sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-bc-ink">
                    {panel.title}
                  </div>
                  <div className="mt-0.5 text-xs text-bc-gray">
                    {panel.period}
                  </div>
                </div>
                <span className="rounded-lg bg-bc-blue-soft px-2.5 py-1 text-xs font-semibold text-bc-blue">
                  Al día
                </span>
              </div>

              {/* Mini gráfico */}
              <div className="mt-6 flex h-28 items-end gap-2.5">
                {panel.chart.map((v, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-md bg-gradient-to-t from-bc-blue/70 to-bc-blue"
                    style={{ height: `${(v / maxBar) * 100}%` }}
                  />
                ))}
              </div>

              <div className="mt-6 space-y-3 border-t border-bc-line pt-5">
                {panel.rows.map((r) => (
                  <div
                    key={r.label}
                    className="flex items-center justify-between"
                  >
                    <span className="flex items-center gap-2 text-sm text-bc-slate">
                      <Check className="h-4 w-4 text-bc-blue" strokeWidth={2.4} />
                      {r.label}
                    </span>
                    <span className="tnum font-mono text-sm font-semibold text-bc-ink">
                      {r.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tarjeta flotante */}
            <div className="absolute -right-3 -top-5 z-20 hidden animate-float rounded-2xl border border-bc-line bg-white px-4 py-3 shadow-bc-float sm:block">
              <div className="text-[11px] font-medium text-bc-gray">
                Próximo vencimiento
              </div>
              <div className="tnum mt-0.5 font-mono text-sm font-bold text-bc-ink">
                en 6 días
              </div>
            </div>
            <div className="absolute -bottom-6 -left-3 z-20 hidden rounded-2xl border border-bc-line bg-bc-ink px-4 py-3 text-white shadow-bc-float sm:block">
              <div className="text-[11px] font-medium text-white/60">
                Cumplimiento fiscal
              </div>
              <div className="tnum mt-0.5 font-mono text-sm font-bold">100%</div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
