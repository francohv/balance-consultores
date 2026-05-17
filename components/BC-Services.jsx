import { ArrowUpRight } from "lucide-react";
import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import BCSectionHeading from "./BC-SectionHeading";
import { services } from "../data/BC-content";

export default function BCServices() {
  return (
    <section id="servicios" className="bg-bc-paper py-24 sm:py-32">
      <Container>
        <BCSectionHeading
          index={services.index}
          eyebrow={services.eyebrow}
          title={services.title}
          subtitle={services.subtitle}
        />

        <div className="mt-16 border-t border-bc-line">
          {services.items.map((item, i) => (
            <Reveal key={item.title}>
              <a
                href="#contacto"
                className="group grid grid-cols-1 items-baseline gap-2 border-b border-bc-line py-7 transition-all duration-300 hover:bg-bc-mist/60 hover:px-5 sm:grid-cols-[64px_1fr_auto] sm:gap-8"
              >
                <span className="font-mono text-xs text-bc-blue">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-bc-ink sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-bc-gray">
                    {item.description}
                  </p>
                </div>
                <ArrowUpRight className="hidden h-5 w-5 flex-shrink-0 text-bc-line transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-bc-blue sm:block" />
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
