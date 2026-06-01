<p align="center">
  <img src="./brand/nova-mark-badge.svg" width="170" alt="Nova mark" />
</p>

<h1 align="center">tropicaliza</h1>

<p align="center"><strong>El español no es uno solo. Tu copy tampoco.</strong></p>

<p align="center">
  <em>A regional Spanish linter: it flags río-platense markers, calques and registers that do not travel between locales, and proposes a tropicalized rewrite.</em>
</p>

---

"Español es español" es la mentira más cara del copy. No mandarías un texto rioplatense a una web española y esperarías que pegue igual. El voseo, los calcos, el registro: todo cambia de mercado a mercado.

**tropicaliza** agarra tu copy, le ponés un origen y un destino (`ES-AR → ES-ES`), y te marca qué no viaja, por qué, y con qué reemplazarlo. Después te arma la versión tropicalizada lista para copiar.

Lingüística aplicada a SEO y UX. Corre entero en tu navegador: sin backend, sin API, sin costo.

## La tesis

Técnico, contenido y UX no son conversaciones distintas. Son la misma. Acá lo comprobás solo: el mismo párrafo, dos mercados, dos lecturas. La regionalización no es un detalle de traducción, es parte de la arquitectura del mensaje.

Parecen disciplinas separadas. No lo son.

## Demo en 30 segundos

```bash
pnpm install
pnpm dev
```

Abrí `http://localhost:4321`, tocá el ejemplo **"Landing de SaaS (AR → ES)"** y mirá:

- el texto con los marcadores **resaltados** (voseo, léxico, calcos, registro),
- la tabla `término → por qué no pega → sugerencia`,
- la **versión tropicalizada** propuesta,
- y el botón para exportar todo a **markdown**.

Cambiá el destino a `ES-MX` y mirá cómo cambian los flags. Eso es la tesis en vivo.

## Cómo funciona

Un motor de **reglas versionadas** (`src/lib/rules.ts`, versión `2026.06.0`) más heurísticas simples:

- **voseo** vs tuteo (`sos → eres`, `tenés → tienes`, `mirá → mira`)
- **léxico regional** (`laburar → trabajar`, `guita → pasta`, `frutilla → fresa`)
- **calcos / anglicismos** (`aplicar para → solicitar`, `remover → eliminar`, `librería → biblioteca`)
- **registro** informal u ofensivo fuera de su región (se marca para sacar)
- **muletillas** (`che`, `re`, `posta`)

Una regla solo dispara cuando el término es nativo del **origen** y NO del **destino**. Mismo origen y destino: cero flags. El criterio editorial lo controla el humano, no un modelo: las reglas están en el repo, versionadas y auditables.

Un LLM con tu propia key queda como mejora opcional para sugerencias finas. Por defecto no hay ninguna llamada externa.

## Locales soportados

`ES-AR` (rioplatense) · `ES-ES` (España) · `ES-MX` (México) · `ES-neutro`

## Stack

Astro + TypeScript. Lógica pura y testeable en `src/lib`, UI en `src/pages/index.astro`. Todo client-side.

## Paleta

Tierra y otoñal, pixel y terminal, cálida.

`#E7CDA6` arena · `#2E2117` tinta · `#7A5230` marrón · `#C46A2B` terracota

## Estado

MVP funcional. Próximos pasos: ampliar el diccionario por locale, agregar más pares de origen/destino, y el modo LLM opcional con plantillas de prompt versionadas en el repo.

---

<p align="center"><sub>Parte de la suite de Nova. Todo es lenguaje.</sub></p>
