import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze } from "./analyze";

const ids = (text: string, src: any, dst: any) =>
  analyze(text, src, dst).findings.map((f) => f.markerId);

// --- skipPrev context guards ---------------------------------------------

test("skipPrev: 'de plata' (metal) is not flagged", () => {
  assert.ok(!ids("Un anillo de plata fina", "ES-AR", "ES-ES").includes("lex-plata"));
});

test("skipPrev: 'la plata' (money) is still flagged", () => {
  assert.ok(ids("Ahorrás la plata del mes", "ES-AR", "ES-ES").includes("lex-plata"));
});

test("skipPrev: 'de lana' (wool) is not flagged", () => {
  assert.ok(!ids("Un suéter de lana gruesa", "ES-MX", "ES-ES").includes("mx-lana"));
});

test("skipPrev: 'la lana' (money) is still flagged", () => {
  assert.ok(ids("Junté la lana para el viaje", "ES-MX", "ES-ES").includes("mx-lana"));
});

// --- solo-aviso: flagged but no auto-replacement -------------------------

test("solo-aviso markers flag with null replacement", () => {
  const cases: [string, string][] = [
    ["El plan soporta webhooks", "calco-soportar"],
    ["Hay que remover el usuario", "calco-remover"],
    ["Importá la librería de componentes", "calco-libreria"],
    ["Dale, lo vemos mañana", "mul-dale"],
  ];
  for (const [text, id] of cases) {
    const f = analyze(text, "ES-AR", "ES-ES").findings.find((x) => x.markerId === id);
    assert.ok(f, `${id} should fire for "${text}"`);
    assert.equal(f!.replacement, null, `${id} must not auto-replace`);
  }
});

test("solo-aviso: mx-neta flags without replacement", () => {
  const f = analyze("La neta no sé", "ES-MX", "ES-ES").findings.find(
    (x) => x.markerId === "mx-neta",
  );
  assert.ok(f);
  assert.equal(f!.replacement, null);
});

test("solo-aviso preserves the original word in the tropicalized output", () => {
  const r = analyze("Hay que remover el usuario", "ES-AR", "ES-ES");
  assert.match(r.tropicalized, /remover/);
});

// --- removed / renamed markers ------------------------------------------

test("removed markers no longer fire", () => {
  const r = ids("Está re bueno y de una lo hago", "ES-AR", "ES-ES");
  assert.ok(!r.includes("mul-re"));
  assert.ok(!r.includes("mul-de-una"));
});

test("'dale' is now mul-dale (muletilla), not voseo-imperativo-deci", () => {
  const f = analyze("Dale que arrancamos", "ES-AR", "ES-ES").findings.find(
    (x) => x.markerId === "mul-dale",
  );
  assert.ok(f);
  assert.equal(f!.category, "muletilla");
  assert.ok(!ids("Dale que arrancamos", "ES-AR", "ES-ES").includes("voseo-imperativo-deci"));
});

test("lex-copado no longer matches bárbaro/bárbara", () => {
  assert.ok(!ids("Está bárbaro el che", "ES-AR", "ES-ES").includes("lex-copado"));
  assert.ok(ids("Está copado el laburo", "ES-AR", "ES-ES").includes("lex-copado"));
});

// --- regression: core behaviour still holds ------------------------------

test("same locale flags nothing", () => {
  assert.equal(analyze("Sos un capo, tenés razón", "ES-AR", "ES-AR").findings.length, 0);
});

test("voseo still converts", () => {
  const r = analyze("Sos vos quien decide", "ES-AR", "ES-ES");
  assert.match(r.tropicalized, /Eres tú quien decide/);
});
