import { MessageCircle, ArrowRight } from "lucide-react";
import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { site, finalCta } from "../data/BC-content";

export default function BCFinalCta() {
  const waLink = buildWhatsAppLink(site.whatsapp, site.whatsappMessage);

  return (
    <section className="bg-bc-mist py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-bc-line bg-white lg:grid-cols-[1.2fr_1fr]">
            {/* Texto */}
            <div className="border-b border-bc-line p-9 sm:p-12 lg:border-b-0 lg:border-r">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-bc-line" />
                <span className="text-xs font-semibold uppercase tracking-eyebrow text-bc-gray">
                  {finalCta.eyebrow}
                </span>
              </div>
              <h2 className="mt-6 max-w-md text-3xl font-bold leading-[1.15] tracking-tight text-bc-ink sm:text-4xl">
                {finalCta.title}
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-bc-gray">
                {finalCta.text}
              </p>
            </div>

            {/* Acciones */}
            <div className="flex flex-col justify-center gap-3 p-9 sm:p-12">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-between gap-4 rounded-2xl bg-bc-blue px-6 py-5 text-white shadow-bc-blue transition-all duration-300 hover:-translate-y-0.5 hover:bg-bc-blue-dark"
              >
                <span>
                  <span className="flex items-center gap-2 text-sm font-bold">
                    <MessageCircle className="h-4 w-4" />
                    {finalCta.primaryButton}
                  </span>
                  <span className="mt-0.5 block text-xs text-white/75">
                    Te respondemos en el día
                  </span>
                </span>
                <ArrowRight className="h-5 w-5 flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#contacto"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-bc-line px-6 py-4 text-sm font-semibold text-bc-ink transition-colors duration-300 hover:border-bc-blue hover:text-bc-blue"
              >
                {finalCta.secondaryButton}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
