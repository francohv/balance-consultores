import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import BCSectionHeading from "./BC-SectionHeading";
import { benefits } from "../data/BC-content";

export default function BCBenefits() {
  return (
    <section
      id="beneficios"
      className="relative overflow-hidden bg-bc-ink py-24 text-white sm:py-32"
    >
      <div className="pointer-events-none absolute -right-32 top-0 h-[460px] w-[460px] rounded-full bg-bc-blue/25 blur-[150px]" />

      <Container className="relative">
        <BCSectionHeading
          index={benefits.index}
          eyebrow={benefits.eyebrow}
          title={benefits.title}
          subtitle={benefits.subtitle}
          light
        />

        <div className="mt-16 grid grid-cols-1 gap-x-14 border-t border-white/12 lg:grid-cols-2">
          {benefits.items.map((item, i) => (
            <Reveal
              key={item.title}
              delay={(i % 2) * 80}
              className="flex items-baseline gap-5 border-b border-white/12 py-7"
            >
              <span className="font-mono text-xs text-bc-blue-bright">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-lg font-bold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/55">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
