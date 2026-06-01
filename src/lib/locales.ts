export type Locale = "ES-AR" | "ES-ES" | "ES-MX" | "ES-neutro";

export const LOCALES: { id: Locale; label: string; flag: string }[] = [
  { id: "ES-AR", label: "Español rioplatense (AR)", flag: "🇦🇷" },
  { id: "ES-ES", label: "Español de España", flag: "🇪🇸" },
  { id: "ES-MX", label: "Español de México", flag: "🇲🇽" },
  { id: "ES-neutro", label: "Español neutro", flag: "🌎" },
];

export type Category =
  | "voseo"
  | "lexico"
  | "calco"
  | "muletilla"
  | "registro"
  | "puntuacion";

export const CATEGORY_LABEL: Record<Category, string> = {
  voseo: "voseo",
  lexico: "léxico regional",
  calco: "calco / anglicismo",
  muletilla: "muletilla",
  registro: "registro (informal/ofensivo)",
  puntuacion: "puntuación",
};
