# Balance Consultores — Demo (Prisma Studio)

Landing page **independiente y autocontenida** en **Next.js 14 (App Router) + Tailwind CSS**.

> Demo conceptual ficticia para portfolio. No corresponde a un cliente real.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000`.

Build de producción:

```bash
npm run build
npm run start
```

## Estructura

```
BC/
  app/
    layout.jsx      → layout + fuentes + metadata/SEO
    globals.css     → estilos base + animaciones
    page.jsx        → ensambla la landing
  components/
    BC-*.jsx        → componentes de la demo
    shared/         → UI reutilizable (Container, Reveal)
  data/
    BC-content.js   → TODO el copy y datos editables
  lib/
    whatsapp.js     → helper de links de WhatsApp
```

## Personalizar

Todo el contenido editable está en **`data/BC-content.js`**:

- `site` → nombre, **número de WhatsApp**, email, dirección, horarios, redes.
- Resto de claves → textos de cada sección. El `panel` del hero tiene datos
  ilustrativos (decorativos) que podés ajustar.

> El WhatsApp va en formato internacional, solo dígitos (ej: `5491145678901`).

El formulario de contacto valida del lado del cliente y simula el envío. Para
conectarlo a un backend real, editar el bloque `--- INTEGRACIÓN BACKEND ---`
en `components/BC-Contact.jsx`.

## Stack

Next.js 14 · React 18 · Tailwind CSS 3 · lucide-react · animaciones con
IntersectionObserver nativo · mobile-first · responsive · SEO básico.
