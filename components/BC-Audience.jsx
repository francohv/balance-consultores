import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import BCSectionHeading from "./BC-SectionHeading";
import { audience } from "../data/BC-content";

export default function BCAudience() {
  return (
    <section id="para-quienes" className="bg-bc-mist py-24 sm:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-20">
          <BCSectionHeading
            index={audience.index}
            eyebrow={audience.eyebrow}
            title={audience.title}
            subtitle={audience.subtitle}
            align="left"
          />

          <div className="grid grid-cols-1 gap-x-10 border-t border-bc-line sm:grid-cols-2">
            {audience.items.map((item, i) => (
              <Reveal
                key={item.title}
                delay={(i % 2) * 80}
                className="flex items-baseline gap-4 border-b border-bc-line py-5"
              >
                <span className="font-mono text-xs text-bc-blue">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-base font-bold tracking-tight text-bc-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-bc-gray">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
