"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import BCSectionHeading from "./BC-SectionHeading";
import BCButton from "./BC-Button";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { site, contact } from "../data/BC-content";

const initialForm = { name: "", email: "", phone: "", profile: "", message: "" };

export default function BCContact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success

  const waLink = buildWhatsAppLink(site.whatsapp, site.whatsappMessage);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Ingresá tu nombre.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Ingresá un email válido.";
    if (!form.message.trim()) e.message = "Contanos brevemente tu situación.";
    return e;
  };

  const handleChange = (ev) => {
    const { name, value } = ev.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    setStatus("sending");
    // --- INTEGRACIÓN BACKEND ---
    // Acá conectarías el envío real (Formspree, EmailJS, API route, etc.).
    // Demo: simulamos el envío exitoso.
    setTimeout(() => {
      setStatus("success");
      setForm(initialForm);
    }, 1100);
  };

  const fieldBase =
    "w-full rounded-xl border bg-white px-4 py-3 text-sm text-bc-ink placeholder:text-bc-gray/55 transition-colors focus:outline-none focus:ring-2 focus:ring-bc-blue/25";

  const contactItems = [
    { icon: Phone, label: "Teléfono", value: site.phoneDisplay },
    { icon: Mail, label: "Email", value: site.email },
    { icon: MapPin, label: "Oficina", value: site.address },
    { icon: Clock, label: "Horarios", value: site.hours },
  ];

  return (
    <section id="contacto" className="bg-bc-mist py-24 sm:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <BCSectionHeading
              index={contact.index}
              eyebrow={contact.eyebrow}
              title={contact.title}
              subtitle={contact.subtitle}
              align="left"
            />

            <div className="mt-12 space-y-4">
              {contactItems.map((c) => (
                <Reveal
                  key={c.label}
                  className="flex items-start gap-4 rounded-2xl border border-bc-line bg-white p-5"
                >
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-bc-blue-soft text-bc-blue">
                    <c.icon className="h-5 w-5" strokeWidth={1.7} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-eyebrow text-bc-gray">
                      {c.label}
                    </div>
                    <div className="mt-1 text-sm font-medium text-bc-ink">
                      {c.value}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120}>
              <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-bc-line bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-bc-ink">
                    La forma más rápida de empezar
                  </p>
                  <p className="mt-0.5 text-sm text-bc-gray">
                    Escribinos por WhatsApp y te respondemos en el día.
                  </p>
                </div>
                <BCButton
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </BCButton>
              </div>
            </Reveal>
          </div>

          <Reveal delay={100}>
            <div className="rounded-4xl border border-bc-line bg-white p-7 shadow-bc-sm sm:p-10">
              {status === "success" ? (
                <div className="flex min-h-[440px] flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-bc-blue-soft text-bc-blue">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <h3 className="mt-6 text-xl font-bold tracking-tight text-bc-ink">
                    Consulta enviada
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-bc-gray">
                    Gracias por contactarte con Balance Consultores. Te
                    responderemos a la brevedad para coordinar una reunión.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-7 text-sm font-semibold text-bc-blue hover:text-bc-blue-dark"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-semibold text-bc-ink"
                    >
                      Nombre y apellido
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Tu nombre"
                      className={`${fieldBase} ${
                        errors.name ? "border-red-400" : "border-bc-line"
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-500">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-semibold text-bc-ink"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="tu@email.com"
                        className={`${fieldBase} ${
                          errors.email ? "border-red-400" : "border-bc-line"
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-500">
                          {errors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-2 block text-sm font-semibold text-bc-ink"
                      >
                        Teléfono{" "}
                        <span className="font-normal text-bc-gray">
                          (opcional)
                        </span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+54 11 ..."
                        className={`${fieldBase} border-bc-line`}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="profile"
                      className="mb-2 block text-sm font-semibold text-bc-ink"
                    >
                      ¿Qué describe tu situación?{" "}
                      <span className="font-normal text-bc-gray">
                        (opcional)
                      </span>
                    </label>
                    <select
                      id="profile"
                      name="profile"
                      value={form.profile}
                      onChange={handleChange}
                      className={`${fieldBase} border-bc-line`}
                    >
                      <option value="">Seleccioná una opción</option>
                      <option>Profesional independiente</option>
                      <option>Emprendedor / Monotributista</option>
                      <option>PyME</option>
                      <option>Empresa familiar / Sociedad</option>
                      <option>Comercio</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-semibold text-bc-ink"
                    >
                      Contanos tu situación
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Describí brevemente qué necesitás..."
                      className={`${fieldBase} resize-none ${
                        errors.message ? "border-red-400" : "border-bc-line"
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-500">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-bc-blue px-7 py-4 text-sm font-semibold text-white shadow-bc-blue transition-all duration-300 hover:bg-bc-blue-dark disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      "Solicitar asesoramiento"
                    )}
                  </button>

                  <p className="text-center text-xs leading-relaxed text-bc-gray">
                    {contact.formNote}
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
