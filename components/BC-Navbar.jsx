"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Container from "@/components/shared/Container";
import BCButton from "./BC-Button";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { site, nav } from "../data/BC-content";

export default function BCNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const waLink = buildWhatsAppLink(site.whatsapp, site.whatsappMessage);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-bc-line bg-white/90 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <Container className="flex h-[68px] items-center justify-between">
        <a
          href="#inicio"
          aria-label={site.name}
          className="flex items-center gap-3"
        >
          <span className="text-[17px] font-bold tracking-tight text-bc-ink">
            Balance{" "}
            <span className="font-medium text-bc-blue">Consultores</span>
          </span>
          <span className="hidden h-4 w-px bg-bc-line sm:block" />
          <span className="hidden font-mono text-[10px] uppercase tracking-eyebrow text-bc-gray sm:block">
            Estudio contable
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-bc-slate transition-colors hover:text-bc-blue"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <BCButton href={waLink} target="_blank" rel="noopener noreferrer">
            Solicitar asesoramiento
          </BCButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-bc-ink lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      <div
        className={`lg:hidden ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          className={`absolute inset-x-0 top-[68px] origin-top border-b border-bc-line bg-white/97 backdrop-blur-xl transition-all duration-300 ${
            open ? "scale-y-100 opacity-100" : "scale-y-95 opacity-0"
          }`}
        >
          <Container className="flex flex-col gap-1 py-6">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-medium text-bc-ink transition-colors hover:bg-bc-mist"
              >
                {item.label}
              </a>
            ))}
            <BCButton
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              className="mt-3 w-full"
            >
              Solicitar asesoramiento
            </BCButton>
          </Container>
        </div>
      </div>
    </header>
  );
}
