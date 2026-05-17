import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import BCSectionHeading from "./BC-SectionHeading";
import { process } from "../data/BC-content";

export default function BCProcess() {
  return (
    <section id="proceso" className="bg-bc-paper py-24 sm:py-32">
      <Container>
        <BCSectionHeading
          index={process.index}
          eyebrow={process.eyebrow}
          title={process.title}
          subtitle={process.subtitle}
        />

        <div className="relative mt-20">
          <div className="absolute left-0 right-0 top-5 hidden h-px bg-bc-line lg:block" />
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {process.steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 100} className="relative">
                <div className="relative z-10 inline-flex items-center gap-3 bg-bc-paper pr-4">
                  <span className="font-mono text-sm font-medium text-bc-blue">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px w-6 bg-bc-line" />
                </div>
                <h3 className="mt-6 text-base font-bold tracking-tight text-bc-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-bc-gray">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
