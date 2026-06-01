import type { Locale } from "./locales";

export interface Fixture {
  id: string;
  label: string;
  source: Locale;
  dest: Locale;
  text: string;
}

// Real-ish río-platense copy so the thesis is testable without typing a word.
export const FIXTURES: Fixture[] = [
  {
    id: "landing-saas",
    label: "Landing de SaaS (AR → ES)",
    source: "ES-AR",
    dest: "ES-ES",
    text: "Che, si querés laburar tranquilo, esta app está re copada. Sos vos quien manda: mirá los reportes, fijate la guita que ahorrás y aplicá para el plan pro. Posta que anda bárbaro.",
  },
  {
    id: "ecommerce",
    label: "Ficha de producto (AR → MX)",
    source: "ES-AR",
    dest: "ES-MX",
    text: "Llevate esta remera con tu celular y pagá la plata en cuotas. Un pibe la usó y dijo que está bárbara. De una, no te la pierdas.",
  },
  {
    id: "docs-dev",
    label: "Nota técnica con calcos (neutro → ES)",
    source: "ES-neutro",
    dest: "ES-ES",
    text: "Para remover el registro, abrí la librería de componentes desde tu computadora. El módulo soporta el plugin y podés aplicar para acceso anticipado.",
  },
];
