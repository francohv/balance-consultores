/**
 * Genera un link de WhatsApp (wa.me) con mensaje precargado.
 * @param {string} phone - Número en formato internacional, solo dígitos. Ej: "5491145678901"
 * @param {string} message - Mensaje a precargar.
 * @returns {string} URL lista para usar en un <a href>.
 */
export function buildWhatsAppLink(phone, message = "") {
  const digits = String(phone).replace(/\D/g, "");
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}
