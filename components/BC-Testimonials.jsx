import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import BCSectionHeading from "./BC-SectionHeading";
import { testimonials } from "../data/BC-content";

export default function BCTestimonials() {
  return (
    <section className="bg-bc-paper py-24 sm:py-32">
      <Container>
        <BCSectionHeading
          index={testimonials.index}
          eyebrow={testimonials.eyebrow}
          title={testimonials.title}
        />

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-bc-line bg-bc-line lg:grid-cols-3">
          {testimonials.items.map((t, i) => (
            <Reveal
              key={t.author}
              delay={(i % 3) * 90}
              className="flex flex-col justify-between bg-white p-8 sm:p-9"
            >
              <p className="text-base leading-relaxed text-bc-ink sm:text-lg">
                “{t.quote}”
              </p>
              <div className="mt-8 flex items-center gap-3 border-t border-bc-line pt-5">
                <span className="font-mono text-xs text-bc-blue">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="text-sm font-bold text-bc-ink">
                    {t.author}
                  </div>
                  <div className="font-mono text-xs text-bc-gray">
                    {t.role}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
