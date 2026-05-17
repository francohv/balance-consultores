import { ShieldCheck } from "lucide-react";
import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import BCSectionHeading from "./BC-SectionHeading";
import BCImage from "./BC-Image";
import { team } from "../data/BC-content";

export default function BCTeam() {
  return (
    <section id="equipo" className="bg-bc-mist py-24 sm:py-32">
      <Container>
        <BCSectionHeading
          index={team.index}
          eyebrow={team.eyebrow}
          title={team.title}
          subtitle={team.subtitle}
        />

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
          {team.members.map((m, i) => (
            <Reveal
              key={m.name}
              delay={i * 120}
              className="group overflow-hidden rounded-2xl border border-bc-line bg-white transition-all duration-300 hover:shadow-bc-md"
            >
              <div className="flex flex-col sm:flex-row">
                <div className="h-60 w-full flex-shrink-0 overflow-hidden sm:h-auto sm:w-40">
                  <BCImage
                    src={m.imageUrl}
                    alt={m.imageAlt}
                    fallbackLabel={m.name}
                    className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                  />
                </div>
                <div className="flex flex-col p-7">
                  <span className="font-mono text-xs text-bc-blue">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-lg font-bold tracking-tight text-bc-ink">
                    {m.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-bc-blue">
                    {m.role}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-bc-gray">
                    {m.bio}
                  </p>
                  <p className="mt-auto flex items-center gap-2 pt-5 font-mono text-xs uppercase tracking-eyebrow text-bc-gray">
                    <ShieldCheck className="h-3.5 w-3.5 text-bc-blue" />
                    {m.credential}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
