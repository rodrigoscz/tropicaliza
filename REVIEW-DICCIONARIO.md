# Diccionario de marcadores · tropicaliza

Reglas `2026.06.2` · 40 markers · fuente: `src/lib/rules.ts`

Una regla solo dispara cuando el término es nativo del **origen** y NO del **destino**.
Sugerencia compacta: `ES`=ES-ES · `MX`=ES-MX · `neu`=ES-neutro.

**Estado** de cada marker (decisión "híbrido seguro"):

- **activo**: detecta y propone reemplazo en la versión tropicalizada.
- **solo-aviso**: detecta y resalta, pero NO reemplaza solo. Doble sentido válido según contexto; el reemplazo queda a criterio del humano.
- **strip**: detecta y resalta para sacar del copy (registro ofensivo o vocativo). Se reescribe a mano.

## Voseo (11)

| marker | formas | origen | sugerencia | por qué no pega | ejemplo real | estado |
| --- | --- | --- | --- | --- | --- | --- |
| voseo-sos | sos | AR | eres | Voseo: 2ª persona rioplatense. El destino tutea. | "Vos sos el que decide" | activo |
| voseo-tenes | tenés, tenes | AR | tienes | Conjugación voseante. | "Tenés todo listo" | activo |
| voseo-queres | querés, queres | AR | quieres | Conjugación voseante. | "Si querés, probá" | activo |
| voseo-podes | podés, podes | AR | puedes | Conjugación voseante. | "Podés cancelar cuando quieras" | activo |
| voseo-sabes-vos | sabés | AR | sabes | Conjugación voseante. | "Ya sabés cómo va" | activo |
| voseo-haces | hacés, haces | AR | haces | Conjugación voseante. | "Hacés clic y listo" | activo |
| voseo-decis | decís | AR | dices | Conjugación voseante. | "Vos decís que sí" | activo |
| voseo-vos | vos | AR | tú | Pronombre voseante. El informal del destino es 'tú'. | "Esto lo armás vos" | activo |
| voseo-imperativo-mira | mirá | AR | mira | Imperativo voseante (aguda). | "Mirá los reportes" | activo |
| voseo-imperativo-fijate | fijate, fijáte | AR | fíjate | Imperativo voseante. | "Fijate el precio" | activo |
| voseo-imperativo-veni | vení | AR | ven | Imperativo voseante. | "Vení a probarlo" | activo |

## Léxico (15)

| marker | formas | origen | sugerencia | por qué no pega | ejemplo real | estado |
| --- | --- | --- | --- | --- | --- | --- |
| lex-laburo | laburo, laburos | AR | trabajo | Léxico rioplatense para 'trabajo'. | "Mi laburo es ese" | activo |
| lex-laburar | laburar, laburás, laburando | AR | trabajar | Verbo rioplatense para 'trabajar'. | "Para laburar tranquilo" | activo |
| lex-quilombo | quilombo | AR | ES: lío · MX: desorden · neu: caos | Léxico rioplatense; puede leerse vulgar fuera de AR. | "Se armó un quilombo" | activo |
| lex-pibe | pibe, pibes, piba, pibas | AR | ES: chaval · MX: chavo · neu: chico | Léxico rioplatense para 'chico/joven'. | "Un pibe lo usó" | activo |
| lex-guita | guita | AR | ES: pasta · MX: lana · neu: dinero | Léxico rioplatense informal por 'dinero'. | "Junté la guita" | activo |
| lex-plata | plata | AR | dinero | 'Plata' como dinero suena americano en España. Guard `skipPrev:["de"]` salta "de plata" (metal). | "Ahorrás plata" | activo |
| lex-copado | copado, copada, groso, grosa | AR | ES: genial · MX: padre · neu: genial | Adjetivo de aprobación rioplatense. | "Está copado el laburo" | activo |
| lex-birra | birra, birras | AR | cerveza | Coloquialismo por 'cerveza'. | "Unas birras frías" | activo |
| lex-frutilla | frutilla, frutillas | AR | fresa | Americanismo léxico. | "Sabor frutilla" | activo |
| lex-remera | remera, remeras | AR | ES: camiseta · MX: playera · neu: camiseta | Americanismo léxico para 'camiseta'. | "Esta remera negra" | activo |
| lex-celular | celular, celulares | AR, MX | ES: móvil · neu: teléfono | En España el término es 'móvil'. | "Desde tu celular" | activo |
| lex-computadora | computadora, computadoras | AR, MX | ES: ordenador · neu: computadora | En España es 'ordenador'. | "Abrí la computadora" | activo |
| lex-auto | auto | AR | ES: coche · MX: carro · neu: auto | En España lo habitual es 'coche'. | "Llaves del auto" | activo |
| mx-chido | chido, chida, padrísimo | MX | genial | Léxico mexicano de aprobación. | "Está bien chido" | activo |
| mx-lana | lana | MX | dinero | Coloquialismo mexicano por 'dinero'. Guard `skipPrev:["de"]` salta "de lana" (oveja). | "Hacer lana rápido" | activo |

## Calcos / anglicismos (4)

| marker | formas | origen | sugerencia | por qué no pega | ejemplo real | estado |
| --- | --- | --- | --- | --- | --- | --- |
| calco-aplicar-para | aplicar para, aplicá para, aplica para | AR, MX, neu | solicitar | Calco de 'apply for'. En español pleno: 'solicitar' / 'postularse a'. | "Aplicar para el puesto" | activo |
| calco-remover | remover, remové, remueve | AR, MX, neu | (marca, no reemplaza) | Solo es calco si significa 'quitar'. 'Remover' como agitar es correcto. | "Remover el usuario" | solo-aviso |
| calco-soportar | soporta, soportar, soportamos | AR, MX, neu | (marca, no reemplaza) | Solo es calco en el 'support' informático. 'Soportar' como aguantar es correcto. | "El plan soporta webhooks" | solo-aviso |
| calco-libreria | librería | AR, MX, neu | (marca, no reemplaza) | Solo es calco en software ('library'). 'Librería' como tienda de libros es correcto. | "Importá la librería" | solo-aviso |

## Registro (informal / ofensivo) (3)

| marker | formas | origen | sugerencia | por qué no pega | ejemplo real | estado |
| --- | --- | --- | --- | --- | --- | --- |
| reg-boludo | boludo, boluda, boludos, boludez | AR | (sacar, manual) | Muy informal y potencialmente ofensivo fuera de AR. | "No seas boludo" | strip |
| reg-pelotudo | pelotudo, pelotuda, pelotudez | AR | (sacar, manual) | Insulto rioplatense. No va en copy público. | "Qué pelotudez" | strip |
| reg-concha | concha | ES, MX, neu | (sacar, manual) | En el Río de la Plata 'concha' es vulgar (genital). | "La concha de la tortuga" | strip |

## Muletillas (7)

| marker | formas | origen | sugerencia | por qué no pega | ejemplo real | estado |
| --- | --- | --- | --- | --- | --- | --- |
| mul-che | che | AR | (sacar, manual) | Vocativo/muletilla rioplatense. En copy formal se elimina. | "Che, mirá esto" | strip |
| mul-dale | dale | AR | (marca, no reemplaza) | 'Dale' como asentimiento, pero 'dale al botón' / 'dale un respiro' son legítimos. | "Dale, lo vemos" | solo-aviso |
| mul-re | re | AR | (marca, no reemplaza) | Intensificador ('re bueno'), pero 're' es también 'Re:' o nota musical. | "Está re bueno" | solo-aviso |
| mul-de-una | de una | AR | (marca, no reemplaza) | Coloquial por 'enseguida', pero 'de una vez/manera/forma' es válido. | "De una, lo hago" | solo-aviso |
| mul-posta | posta | AR | de verdad | Coloquialismo por 'en serio / de verdad'. | "Posta que anda" | activo |
| mx-orale | órale, orale | MX | (sacar, manual) | Muletilla mexicana. En copy formal se elimina. | "Órale, vamos" | strip |
| mx-neta | neta | MX | (marca, no reemplaza) | Slang ('la verdad') solo si no es el sentido contable ('ganancia neta'). | "La neta no sé" | solo-aviso |

---

## Cómo se resuelven los homógrafos

El motor es solo léxico (sin análisis sintáctico), así que una palabra con doble sentido válido no se puede reemplazar a ciegas. Dos mecanismos lo cubren:

- **Guard de contexto (`skipPrev`)**: si la palabra anterior está en la lista, el match se salta. Hoy aplica a `lex-plata` y `mx-lana` con `["de"]`, para no marcar "anillo **de** plata" (metal) ni "suéter **de** lana" (oveja). El sentido "dinero" ("la plata", "junté la lana") sigue disparando.
- **Solo-aviso (`replace: null`)**: el marker resalta el término pero deja el texto intacto en la versión tropicalizada. Cubre los calcos que solo lo son en un sentido (`remover`, `soportar`, `librería`), la slang contable (`neta`), y las muletillas con uso legítimo (`dale`, `re`, `de una`). El humano decide.

## Resumen por estado

- **activo** (reemplaza): 28
- **solo-aviso** (marca, no reemplaza): 7
- **strip** (sacar, manual): 5
