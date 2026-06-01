import type { Category, Locale } from "./locales";

// Versioned rule set. Bump RULES_VERSION on every editorial change so a flag
// is always traceable to a known dictionary. The human owns the criteria; the
// engine just applies it.
export const RULES_VERSION = "2026.06.2";

export interface Marker {
  id: string;
  category: Category;
  // Surface forms that trigger the marker (matched whole-word, accent and
  // case insensitive). Order does not matter.
  forms: string[];
  // Locales where this term is native / acceptable. A marker only fires when
  // the SOURCE locale is in `origin` and the DESTINATION locale is not.
  origin: Locale[];
  // Default explanation of why it does not travel.
  why: string;
  // Replacement per destination locale. `null` means "drop it / rewrite",
  // there is no clean 1:1 swap.
  replace: Partial<Record<Locale, string | null>>;
  // Optional per-destination override of `why`.
  whyByDest?: Partial<Record<Locale, string>>;
  // If the word immediately before a match (lowercased) is in this list, the
  // match is skipped. Cheap context guard for homographs (e.g. "de plata"
  // the metal vs "la plata" the money).
  skipPrev?: string[];
}

// Helpers to keep the table readable.
const allDest = (es: string | null, mx: string | null, neutro: string | null) => ({
  "ES-ES": es,
  "ES-MX": mx,
  "ES-neutro": neutro,
});

export const MARKERS: Marker[] = [
  // ---------------------------------------------------------------- voseo
  {
    id: "voseo-sos",
    category: "voseo",
    forms: ["sos"],
    origin: ["ES-AR"],
    why: "Voseo: segunda persona del singular rioplatense. El destino usa tuteo.",
    replace: allDest("eres", "eres", "eres"),
  },
  {
    id: "voseo-tenes",
    category: "voseo",
    forms: ["tenés", "tenes"],
    origin: ["ES-AR"],
    why: "Conjugación voseante. El destino tutea.",
    replace: allDest("tienes", "tienes", "tienes"),
  },
  {
    id: "voseo-queres",
    category: "voseo",
    forms: ["querés", "queres"],
    origin: ["ES-AR"],
    why: "Conjugación voseante.",
    replace: allDest("quieres", "quieres", "quieres"),
  },
  {
    id: "voseo-podes",
    category: "voseo",
    forms: ["podés", "podes"],
    origin: ["ES-AR"],
    why: "Conjugación voseante.",
    replace: allDest("puedes", "puedes", "puedes"),
  },
  {
    id: "voseo-sabes-vos",
    category: "voseo",
    forms: ["sabés"],
    origin: ["ES-AR"],
    why: "Conjugación voseante.",
    replace: allDest("sabes", "sabes", "sabes"),
  },
  {
    id: "voseo-haces",
    category: "voseo",
    forms: ["hacés", "haces"],
    origin: ["ES-AR"],
    why: "Conjugación voseante.",
    replace: allDest("haces", "haces", "haces"),
  },
  {
    id: "voseo-decis",
    category: "voseo",
    forms: ["decís"],
    origin: ["ES-AR"],
    why: "Conjugación voseante.",
    replace: allDest("dices", "dices", "dices"),
  },
  {
    id: "voseo-vos",
    category: "voseo",
    forms: ["vos"],
    origin: ["ES-AR"],
    why: "Pronombre voseante. En el destino el informal es 'tú'.",
    replace: allDest("tú", "tú", "tú"),
  },
  {
    id: "voseo-imperativo-mira",
    category: "voseo",
    forms: ["mirá"],
    origin: ["ES-AR"],
    why: "Imperativo voseante (aguda). El destino acentúa distinto.",
    replace: allDest("mira", "mira", "mira"),
  },
  {
    id: "voseo-imperativo-fijate",
    category: "voseo",
    forms: ["fijate", "fijáte"],
    origin: ["ES-AR"],
    why: "Imperativo voseante.",
    replace: allDest("fíjate", "fíjate", "fíjate"),
  },
  {
    id: "voseo-imperativo-veni",
    category: "voseo",
    forms: ["vení"],
    origin: ["ES-AR"],
    why: "Imperativo voseante.",
    replace: allDest("ven", "ven", "ven"),
  },
  {
    id: "mul-dale",
    category: "muletilla",
    forms: ["dale"],
    origin: ["ES-AR"],
    why: "'Dale' como asentimiento rioplatense, pero 'dale al botón' o 'dale un respiro' son legítimos. Marcado para revisión, sin reemplazo automático.",
    replace: allDest(null, null, null),
  },

  // ---------------------------------------------------------------- léxico AR
  {
    id: "lex-laburo",
    category: "lexico",
    forms: ["laburo", "laburos"],
    origin: ["ES-AR"],
    why: "Léxico rioplatense para 'trabajo'.",
    replace: allDest("trabajo", "trabajo", "trabajo"),
  },
  {
    id: "lex-laburar",
    category: "lexico",
    forms: ["laburar", "laburás", "laburando"],
    origin: ["ES-AR"],
    why: "Verbo rioplatense para 'trabajar'.",
    replace: allDest("trabajar", "trabajar", "trabajar"),
  },
  {
    id: "lex-quilombo",
    category: "lexico",
    forms: ["quilombo"],
    origin: ["ES-AR"],
    why: "Léxico rioplatense; además puede leerse vulgar fuera de AR.",
    replace: allDest("lío", "desorden", "caos"),
  },
  {
    id: "lex-pibe",
    category: "lexico",
    forms: ["pibe", "pibes", "piba", "pibas"],
    origin: ["ES-AR"],
    why: "Léxico rioplatense para 'chico/joven'.",
    replace: allDest("chaval", "chavo", "chico"),
  },
  {
    id: "lex-guita",
    category: "lexico",
    forms: ["guita"],
    origin: ["ES-AR"],
    why: "Léxico rioplatense informal para 'dinero'.",
    replace: allDest("pasta", "lana", "dinero"),
  },
  {
    id: "lex-plata",
    category: "lexico",
    forms: ["plata"],
    origin: ["ES-AR"],
    why: "'Plata' como dinero suena americano en España.",
    replace: allDest("dinero", "dinero", "dinero"),
    skipPrev: ["de"],
    whyByDest: {
      "ES-MX": "En México 'dinero' es más neutro que 'plata' para copy.",
    },
  },
  {
    id: "lex-copado",
    category: "lexico",
    forms: ["copado", "copada", "groso", "grosa"],
    origin: ["ES-AR"],
    why: "Adjetivo de aprobación rioplatense.",
    replace: allDest("genial", "padre", "genial"),
    whyByDest: {
      "ES-ES": "En España suena más natural 'genial' o 'guay'.",
    },
  },
  {
    id: "lex-birra",
    category: "lexico",
    forms: ["birra", "birras"],
    origin: ["ES-AR"],
    why: "Coloquialismo por 'cerveza'.",
    replace: allDest("cerveza", "cerveza", "cerveza"),
  },
  {
    id: "lex-frutilla",
    category: "lexico",
    forms: ["frutilla", "frutillas"],
    origin: ["ES-AR"],
    why: "Americanismo léxico.",
    replace: allDest("fresa", "fresa", "fresa"),
  },
  {
    id: "lex-remera",
    category: "lexico",
    forms: ["remera", "remeras"],
    origin: ["ES-AR"],
    why: "Americanismo léxico para 'camiseta'.",
    replace: allDest("camiseta", "playera", "camiseta"),
  },
  {
    id: "lex-celular",
    category: "lexico",
    forms: ["celular", "celulares"],
    origin: ["ES-AR", "ES-MX"],
    why: "En España el término es 'móvil'.",
    replace: allDest("móvil", null, "teléfono"),
  },
  {
    id: "lex-computadora",
    category: "lexico",
    forms: ["computadora", "computadoras"],
    origin: ["ES-AR", "ES-MX"],
    why: "En España es 'ordenador'.",
    replace: allDest("ordenador", null, "computadora"),
  },
  {
    id: "lex-auto",
    category: "lexico",
    forms: ["auto"],
    origin: ["ES-AR"],
    why: "En España lo habitual es 'coche'.",
    replace: allDest("coche", "carro", "auto"),
  },

  // ---------------------------------------------------------------- muletillas
  {
    id: "mul-che",
    category: "muletilla",
    forms: ["che"],
    origin: ["ES-AR"],
    why: "Vocativo/muletilla rioplatense. En copy formal se elimina.",
    replace: allDest(null, null, null),
  },
  {
    id: "mul-re",
    category: "muletilla",
    forms: ["re"],
    origin: ["ES-AR"],
    why: "Intensificador coloquial ('re bueno'). Solo-aviso: 're' también aparece como 'Re:' en asuntos o como nota musical, no se reemplaza solo.",
    replace: allDest(null, null, null),
  },
  {
    id: "mul-de-una",
    category: "muletilla",
    forms: ["de una"],
    origin: ["ES-AR"],
    why: "Coloquial por 'enseguida / claro'. Solo-aviso: 'de una vez/manera/forma' es válido, no se reemplaza solo.",
    replace: allDest(null, null, null),
  },
  {
    id: "mul-posta",
    category: "muletilla",
    forms: ["posta"],
    origin: ["ES-AR"],
    why: "Coloquialismo por 'en serio / de verdad'.",
    replace: allDest("de verdad", "de verdad", "de verdad"),
  },

  // ---------------------------------------------------------------- registro
  {
    id: "reg-boludo",
    category: "registro",
    forms: ["boludo", "boluda", "boludos", "boludez"],
    origin: ["ES-AR"],
    why: "Registro muy informal y potencialmente ofensivo fuera de AR. Sacar de copy de marca.",
    replace: allDest(null, null, null),
  },
  {
    id: "reg-pelotudo",
    category: "registro",
    forms: ["pelotudo", "pelotuda", "pelotudez"],
    origin: ["ES-AR"],
    why: "Insulto rioplatense. No va en copy público.",
    replace: allDest(null, null, null),
  },
  {
    id: "reg-concha",
    category: "registro",
    forms: ["concha"],
    origin: ["ES-ES", "ES-MX", "ES-neutro"],
    why: "En el Río de la Plata 'concha' es vulgar. Riesgo de lectura obscena.",
    replace: allDest(null, null, null),
    whyByDest: {
      "ES-AR": "En AR 'concha' es vulgar (genital). Reemplazar por 'caparazón' o reescribir.",
    },
  },

  // ---------------------------------------------------------------- calcos
  {
    id: "calco-aplicar-para",
    category: "calco",
    forms: ["aplicar para", "aplicá para", "aplica para"],
    origin: ["ES-AR", "ES-MX", "ES-neutro"],
    why: "Calco de 'apply for'. En español pleno: 'solicitar' / 'postularse a'.",
    replace: allDest("solicitar", "solicitar", "solicitar"),
  },
  {
    id: "calco-remover",
    category: "calco",
    forms: ["remover", "remové", "remueve"],
    origin: ["ES-AR", "ES-MX", "ES-neutro"],
    why: "Solo es calco si significa 'quitar' ('remover el usuario'). 'Remover' como agitar ('remover la salsa') es correcto. Marcado para revisión, sin reemplazo automático.",
    replace: allDest(null, null, null),
  },
  {
    id: "calco-soportar",
    category: "calco",
    forms: ["soporta", "soportar", "soportamos"],
    origin: ["ES-AR", "ES-MX", "ES-neutro"],
    why: "Solo es calco si significa el 'support' informático ('el plan soporta webhooks'). 'Soportar' como aguantar ('no soporta el calor') es correcto. Marcado para revisión, sin reemplazo automático.",
    replace: allDest(null, null, null),
  },
  {
    id: "calco-libreria",
    category: "calco",
    forms: ["librería"],
    origin: ["ES-AR", "ES-MX", "ES-neutro"],
    why: "Solo es calco en software ('library'). 'Librería' como tienda de libros es correcto. Marcado para revisión, sin reemplazo automático.",
    replace: allDest(null, null, null),
  },

  // ---------------------------------------------------------------- léxico MX
  {
    id: "mx-chido",
    category: "lexico",
    forms: ["chido", "chida", "padrísimo"],
    origin: ["ES-MX"],
    why: "Léxico mexicano de aprobación.",
    replace: allDest("genial", "genial", "genial"),
    whyByDest: { "ES-AR": "En AR suena más natural 'copado' o 'genial'." },
  },
  {
    id: "mx-orale",
    category: "muletilla",
    forms: ["órale", "orale"],
    origin: ["ES-MX"],
    why: "Muletilla mexicana. En copy formal se elimina o se neutraliza.",
    replace: allDest(null, null, null),
  },
  {
    id: "mx-neta",
    category: "muletilla",
    forms: ["neta"],
    origin: ["ES-MX"],
    why: "Solo es slang ('la verdad') si no es el sentido contable ('ganancia neta', 'tarifa neta'). Marcado para revisión, sin reemplazo automático.",
    replace: allDest(null, null, null),
  },
  {
    id: "mx-lana",
    category: "lexico",
    forms: ["lana"],
    origin: ["ES-MX"],
    why: "Coloquialismo mexicano por 'dinero'.",
    replace: allDest("dinero", "dinero", "dinero"),
    skipPrev: ["de"],
  },
];
