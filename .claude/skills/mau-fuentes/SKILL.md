---
name: mau-fuentes
description: Estilo de edición de los reels de Mau Fuentes (IA, tech y negocios): azul eléctrico, blanco y negro; subtítulo Montserrat de una palabra a la altura del pecho; escenas con infografía animada, chats de celular, tarjetas y sonidos sincronizados. Úsalo siempre que Pau pida un video, reel, storyboard o cambio para Mau Fuentes (o "Mau"), junto con editor-reels para el proceso técnico.
---

# Reels de Mau Fuentes

Mau Fuentes habla a cámara de **IA aplicada a negocios reales** (ventas, atención a clientes, automatización, inmobiliarias, etc.). Es cliente de Pau: **nunca uses el brand kit de Pau** (rosa, vino, matcha, Fraunces, Caveat) en sus videos.

Para el proceso técnico (instalar, transcribir, cortar pausas, render, storyboard, entrega) sigue la skill `editor-reels`. Esta skill define **cómo se ve, se mueve y suena** un video de Mau.

**Regla principal: mismo sistema visual, gráficos nuevos en cada video.** Los colores, letras, subtítulos, ritmo y sonidos se mantienen fijos. Los motion graphics se inventan otra vez para cada guion: cada idea del texto se vuelve una mini infografía que la ilustra. No copies las escenas del reel 01 si el tema no las pide. Usa el catálogo de abajo como vocabulario, no como plantilla.

## Ejemplo aprobado

- Reel 01, "pierdes clientes por tardarte en contestar" (46.7 s). Código: `editor-video/src/tech/Tech01.tsx` (composición `Tech01` en `src/Root.tsx`). Úsalo como base técnica: copia a `src/tech/MauXX.tsx` y cambia escenas, tiempos y textos.
- Cuadros del video aprobado: `referencias/reel01-aprobado.jpg`. Míralo con Read antes de empezar.
- Subtítulo de referencia: `referencias/subtitulo-referencia.jpg`.

## Colores (solo estos)

| Token | Hex | Uso |
|---|---|---|
| azul | `#1F5BFF` | acento: cajas de palabra clave, barras, burbujas propias, bordes, brillos, barra de progreso, barrido |
| azulClaro | `#6E9BFF` | acentos sobre negro (títulos de tarjeta, rayo, cursor) |
| negro | `#0A0A0B` | fondos de escena "golpe", tarjetas oscuras, chips oscuros |
| blanco | `#FFFFFF` | fondos de infografía, chips, tarjetas, texto sobre negro |
| gris | `#ECEEF2` | burbujas ajenas, tarjetas claras, pistas de barras |
| grisTxt | `#7A7F8C` | texto secundario ("ahora", "sin contestar…") |

No metas otros colores (ni rojo, ni verde, ni morado). Los "no" se muestran con gris tachado con una línea azul, no con rojo. Usa el azul con medida: una cosa azul por momento es lo que jala la vista.

## Tipografía

- **Gráficos y títulos:** Inter (`@fontsource/inter` 500/700/800/900). Títulos en 900 con `letter-spacing: -0.055em`, apretados como grotesca de póster. Texto de UI (chats, notificaciones) en 600–800.
- **Subtítulos:** Montserrat ExtraBold 800 (`@fontsource/montserrat`).
- Sin emojis en el render (Chromium no los tiene): los íconos se dibujan en SVG simple (maletín, calendario, rayo, check, reloj, flecha, burbuja de chat, personita).

## Subtítulos (fijos, Pau los pidió así)

- **Una palabra a la vez**, en minúsculas, sin puntuación (`¿?¡!.,` fuera).
- Montserrat 800, **84 px**, `letter-spacing: -0.035em`.
- Blancos con sombra oscura difusa: `0 0 16px rgba(0,0,0,.85), 0 3px 8px rgba(0,0,0,.9), 0 0 32px rgba(0,0,0,.55)`. Sobre fondo blanco van en negro sin sombra.
- **Fijos a la altura del pecho:** `paddingTop: 1450` (centro en y ≈ 1490 de 1920). No se mueven entre escenas.
- Sin cajas de color ni palabras clave resaltadas en el subtítulo: el énfasis va en los gráficos.
- Entrada mínima: escala 0.92 → 1 en 2 cuadros.
- Se ocultan solo cuando la misma frase ya está gigante en pantalla (pantallas negras de frase) y durante la burbuja final "sígueme".

## Reglas de composición (de las notas de Pau)

1. **Nada tapa la cara.** Ni sellos, ni chips, ni encuestas, ni CTAs. Cuando la cara está en pantalla completa, los gráficos van **arriba de la cabeza** (y ≈ 380–720, sobre el techo o fondo) o **entre la barbilla y el subtítulo** solo si caben (y ≈ 1080–1430). Revisa cuadros fijos de cada escena antes de renderizar.
2. **Sin filtros de color en la cara.** Nada de duotono azul ni blanco y negro. Los "golpes" se hacen a color: zoom con ease y flash blanco suave (el temblor se quitó por los criterios de animación).
3. **Cuando la cara se encoge, va en tarjeta vertical**, no en círculo: 380×470 px, esquinas de 36, borde azul de 6 px, centrada arriba (top 200), con `objectPosition: 50% 40%` y escala 1.2. Se ve completa la cabeza y los hombros. El círculo recortaba la cara y Pau lo rechazó.
4. **Nada de dibujitos a mano** (garabatos, monitos). El estilo es limpio, tipo UI de producto.
5. Zona segura: el contenido gráfico va entre y ≈ 200 y y ≈ 1430. Arriba de 200 está la barra de Instagram; de 1450 hacia abajo va el subtítulo, y luego la descripción de IG.
6. Grafismo plano: sombras suaves (`0 14–30px 40–70px rgba(10,20,60,.16–.35)`) y brillo azul en lo importante. Sin degradados de colores.

## Ritmo y retención

- Cambia de "modo" de escena **cada 2–4 s**. Alterna entre:
  - **cara** a pantalla completa con acercamientos en cada frase (zoom de 1.0 a 1.38) y un empuje lento constante (`1 + cuadro × 0.0006`);
  - **infografía sobre blanco** con la cara en tarjeta arriba;
  - **pantalla negra de frase** con la cara en tarjeta arriba;
  - **celular** sobre la cara desenfocada (`blur 18px`, brillo 0.45).
- **Barra de progreso azul** arriba (12 px, con brillo) todo el video.
- **Barrido azul** en diagonal (6 cuadros) en cada cambio de modo.
- **Gancho (0–3.5 s):** etiqueta negra pequeña con punto azul (p. ej. "IA · NEGOCIOS"), pregunta grande en blanco y la palabra clave en caja azul inclinada −2°. Sobre la cara, arriba de la cabeza.
- **Cierre:** CTA con interacción (botón "Seguir" que un cursor presiona y cambia a "Siguiendo ✓", o una burbuja tipo mensaje), y luego 0.9 s de pantalla negra con la frase de despedida (en el reel 01 "nos vemos **mañana**", con la última palabra en caja azul).
- Para que comenten: una encuesta A/B/C o una pregunta que termina en un chip azul "comenta …" con flecha que rebota (arriba de la cabeza).

## Narrativa: piensa como director de cine (regla de Pau para TODOS los videos de TODAS las marcas)

Todo guion, video, carrusel o caption se cuenta como una película, no como una lista. Pau rechazó lo literal: nunca anuncies la estructura ("te cuento un chisme", "lo mejor viene al final", "quédate hasta el final", "y ahora sí").
1. **Arranca en medio de la historia** (in medias res): una escena concreta con tensión desde el cuadro 0. Si no hay personaje real, el protagonista es quien ve ("llevas dos años pagándole a una agencia…"). Nunca inventes casos reales.
2. **Sube la tensión con conectores**, no con secciones: "y eso que…", "pero…", "así que…", "y ahí…", "hasta que…", "porque…". Cada escena complica la anterior.
3. **El tema se revela tarde**, como el título de una película, cuando ya se entendió por qué importa ("por eso las agencias de marketing se están muriendo").
4. **El valor llega en el clímax** (el sistema, la tabla, los pasos) y **cierra con un eco del inicio** (si empezó en "dejas de pagar y todo se apaga", termina en "cada video sigue trabajando aunque dejes de pagar").
5. **CTA** corto, después del clímax.
6. En pantalla, sin etiquetas que expliquen la estructura ("EL PROBLEMA", "POR QUÉ SE MUEREN"): la imagen cuenta la escena.

**Plantilla del formato (probada en el reel 05 de the formulab, que Pau aprobó: "¡qué diferencia!"):**

| Momento | Qué pasa | Ejemplo (reel 05) |
|---|---|---|
| 1 · escena fría | en medio de la acción, con tensión desde el cuadro 0 | "llevas 2 años pagándole a una agencia" + cobros que se apilan |
| 2 · el golpe | la consecuencia que duele | "y el mes que dejas de pagar…" → 0 mensajes |
| 3 · y eso que… | contexto que contradice el golpe | "al principio todo se veía bien" |
| 4 · pero… | la complicación | el chat: impresiones, no clientes |
| 5 · así que… | la decisión y su efecto | "dejas de pagar… y todo se apaga 📉" |
| 6 · y ahí… | la revelación incómoda | "nadie conoció a la persona detrás del logo" |
| 7 · porque… | la verdad de fondo | "la gente le compra a personas" |
| 8 · el título | el tema, tarde, como película | "por eso las agencias se están muriendo 🪦" |
| 9 · clímax con valor | lo que se guarda: pasos, tabla, sistema | agencia ❌ vs orgánico ✅ + sistema en 4 pasos |
| 10 · eco | cierra la herida del inicio | "y cada video sigue trabajando aunque dejes de pagar" |
| 11 · CTA | una sola acción | "guárdalo 📌 y comenta ORGÁNICO" |

Aplica igual para un restaurante (Yamamoto, Magnolia: la escena fría es una mesa, un platillo, una noche), un experto (Mau Fuentes: un cliente, un error, un número) o un teaser (la escena fría es el misterio y el "título" es la revelación). El guion de voz en off sigue los mismos conectores.

## Criterios de animación: que no parezca editado con IA (obligatorio en TODOS los videos)

Pau los adoptó de una referencia (reel "5 criterios que le debes dar a Claude para que tus videos no parezcan editados con IA", nov 2026). Mandan sobre cualquier animación anterior de esta skill.

1. **No sobreanimar: solo tres animaciones.** `slideLeft`, `slideUp` y `fadeIn` (y su salida). Nada de rebotes (`spring` con rebote), giros, temblores, escalas que se pasan ni elementos que se mecen. Si una animación no es una de las tres, no va.
2. **Ease in + ease out en todo.** Todo arranca y frena suave con la misma curva (`EASE` = bezier 0.42, 0, 0.58, 1), ~0.45 s por entrada o salida. Nunca movimiento lineal ni cortes de golpe en gráficos.
3. **Motion blur siempre.** Mientras algo se mueve lleva desenfoque proporcional a su velocidad; en reposo, cero. Ya viene en `slideLeft`/`slideUp` de `editor-video/src/movimiento.ts`.
4. **Zonas seguras de la plataforma.** Pregunta o confirma para qué red es el video. Nada de texto ni gráficos en la interfaz: Instagram Reels deja libre `x 60–930, y 220–1500` (sin la barra de arriba, los botones de la derecha ni el caption de abajo); TikTok y Shorts en `ZONA_SEGURA`. Revisa cada gráfico con `dentroDeZona()` antes del render.
5. **Identidad.** Usa solo las fuentes, colores y reglas de la marca (su skill) y respeta su lista de "lo que nunca debe hacer".

**En código:** `import {slideLeft, slideUp, fadeIn, EASE, ZONA_SEGURA, dentroDeZona} from '../movimiento';` → `style={slideUp(frame, t0, {salida: hasta})}`. El texto que se escribe letra por letra (con tecla) sigue permitido, porque no es animación de movimiento; cada palabra que aparece puede entrar con `fadeIn`.

**Velocidad (Pau, dic 2026):** las apariciones de 0.45 s se sienten lentas. En textos, tarjetas, burbujas y pendientes usa `POP` (`{dur: 0.2, distancia: 28}` de `movimiento.ts`): rápido como un pop pero sin rebote. Los dibujos (garabato, resaltador, palomita) van en 0.25–0.3 s.

## Catálogo de 10 efectos para que el video no se vea plano (obligatorio pensarlo en TODOS los videos)

Referencia de Pau (reel DfDOvols8DU, nov 2026). Código listo en `editor-video/src/efectos.tsx` (copia en `codigo/` de cada repo de marca). Cada reel nuevo usa **un efecto por sección del guion** (en un reel de 30 s salen 5–8), cada uno donde ilustre lo que se dice y nunca dos a la vez y siempre con los colores/fuentes de la marca:

| # | Efecto | Componente | Cuándo usarlo |
|---|---|---|---|
| 1 | **Rompe el marco**: el video se encoge en una tarjeta y la persona se sale por arriba | `rompeMarco()` + `MarcoTarjeta` | presentar un sistema, un "antes/después", una idea clave |
| 2 | **La cámara atraviesa una palabra** gigante | `Atraviesa` | transición entre secciones (no más de 1 por video) |
| 3 | **Letras de cristal 3D** detrás de la persona | `LetrasCristal` | palabra del CTA, nombre de la serie, número grande |
| 4 | **Órbita**: elementos que giran alrededor y pasan por detrás | `Orbita` (dos capas: `atras` antes de la persona, `frente` después) | listas cortas (3–5 piezas de un sistema) |
| 5 | **Interfaces flotantes** a un lado | `InterfazFlotante` | métricas, notificaciones, resultados |
| 6 | **Muro de titulares** detrás | `MuroTitulares` | reglas, misión, puntos que se acumulan |
| 7 | **Celular con vida** (perfil + feed que se mueve) | `CelularVivo` | hablar de una cuenta, un perfil, una app |
| 8 | **Gráfico que crece** | `GraficoCrece` | números y crecimiento. Solo datos reales; lo que no se sabe va como "?" |
| 9 | **Garabatos vivos** que se dibujan solos | `Garabato` | subrayar, encerrar, tachar o señalar algo que se dice |
| 10 | **Zoom digital** con esquinas de cámara y "×1.3" | `zoomDigital()` + `MarcoCamara` | remate o frase corta ("eso es todo") |

Cómo se combinan con los criterios de animación: las entradas y salidas siguen siendo solo slideLeft / slideUp / fadeIn con `EASE` y motion blur; los movimientos propios del efecto (órbita, scroll del celular, barras, trazos, zoom) también van con `EASE`, lentos y sin rebotes. Todo lo que no sea subtítulo va **detrás de la persona** (capa recortada con `persona.py`) salvo la mitad frontal de la órbita, y dentro de `ZONA_SEGURA`. Los subtítulos siguen palabra por palabra y limpios encima de todo. Antes de exportar, el panel de aprobación lista qué efecto va en cada sección.

## Catálogo 2: 10 efectos "de journal" + emojis

Referencia de Pau (reel DgiSOp3JCCJ, dic 2026). Mismo archivo `src/efectos.tsx`, componentes 11–20. Se combinan con el catálogo 1 bajo la misma regla: **un efecto por sección**, solo si ilustra lo que se dice, con los criterios de animación (nada rebota ni gira: las inclinaciones son fijas) y los colores/fuentes de la marca.

| # | Efecto | Componente | Cuándo usarlo |
|---|---|---|---|
| 11 | **Sticker que aparece** cuando lo nombras | `StickerAparece` (imagen o emoji) | objetos o ideas concretas; detrás de la persona |
| 12 | **Polaroid**: el video dentro de un marco polaroid con pie a mano | `rompeMarco()` + `Polaroid` | un momento personal, un "antes", un recuerdo |
| 13 | **Letra a mano** que se escribe sola | `LetraMano` | una frase íntima o de journal (en la fuente "a mano" de la marca) |
| 14 | **Resaltador** detrás de la palabra mientras se dice | `Resaltador` | la palabra clave de una frase o de un subtítulo |
| 15 | **Notas del celular** que se teclean | `NotaIphone` | ideas, listas rápidas, "apúntalo" |
| 16 | **Chat** de WhatsApp/iMessage que va llegando | `Chat` | conversaciones con clientes, objeciones, preguntas frecuentes |
| 17 | **Moodboard** tipo Pinterest | `Moodboard` | inspiración, estética, referencias |
| 18 | **Portada de revista** detrás de la persona | `PortadaRevista` | presentaciones, "edición especial", resultados |
| 19 | **Planner** con pendientes que se palomean | `Planner` | pasos, procesos, rutinas, la semana de contenido |
| 20 | **Fotos desplegadas** detrás | `FotosDetras` | trabajos, clientes, resultados (solo fotos reales y con permiso) |
| + | **Índice** del video arriba con el punto actual resaltado | `Indice` | listas de varios puntos: ayuda a quedarse y a guardar |

**Emojis (pedido de Pau):** úsalos en textos en pantalla, chats, notas y planners. Máximo uno por frase, al final, y que diga algo (📉 caída, 💸 dinero, ✅/❌ comparar, 📌 guárdalo). Se renderizan con Noto Color Emoji (`EMOJI` en `efectos.tsx`, ponlo al final de la pila de fuentes). En subtítulos palabra por palabra, no.

## Movimiento

- ~~Todo entra con spring con rebote~~ → **reemplazado por los criterios de animación**: tarjetas, paneles y sellos entran con `slideUp`/`slideLeft`/`fadeIn`, ease in-out y motion blur (`src/movimiento.ts`).
- Sellos y cajas de énfasis entran rotados (−3° a −10°) y se asientan.
- ~~Chips flotantes se mecen~~ → quietos una vez que entran (criterio 1).
- Las tarjetas entran deslizándose desde lados opuestos cuando se comparan (tú vs. competencia).
- Los números y estados se animan, no aparecen: contadores que corren (5 min → 1 AÑO), cronómetros (00:00:00 → 02:00:00), barras que crecen, personitas que se pintan una por una, texto que se escribe con cursor `_` parpadeando.
- Los tachados se dibujan con una línea azul que crece en 0.18 s.
- Brillos que laten (`boxShadow` con `sin(frame/4)`).

## Catálogo de escenas (vocabulario, no plantilla)

Elige o inventa una por idea del guion. Que cada infografía cuente lo que Mau dice en ese momento.

| Idea del guion | Escena que funcionó |
|---|---|
| un dato o estadística | personitas o íconos que se pintan de azul + número gigante (azul) con su unidad en negro |
| mensajes, clientes escribiendo | notificaciones tipo iOS que bajan y se apilan (app, mensaje, "ahora") |
| comparación de velocidad o resultado | carrera de barras horizontales; la ganadora en azul + sello negro "VENDIDO ✓" |
| "no X, ni Y, sino Z" | pantalla negra: X e Y salen y se tachan, Z entra en caja azul grande con rayo y brillo |
| tú vs. otro | dos tarjetas (gris "TÚ" vs. negra "TU COMPETENCIA") con cronómetro, burbujas y sello |
| un concepto central (IA, automatización) | pantalla negra con cuadrícula azul que se mueve, palabra gigante azul con brillo, subtítulo que se escribe |
| cómo funciona la IA | celular con chat del "Asistente" (avatar azul "IA", "en línea 24/7"), "escribiendo…", respuesta azul, chip "10 seg", tarjeta de resultado ("Cita agendada ✓") |
| tiempo perdido | burbuja "Visto · sin respuesta" + chip de reloj con contador que escala hasta lo absurdo |
| situaciones de la vida diaria | chips blancos con ícono SVG azul (chambeando, en junta, cenando) arriba de la cabeza |
| beneficio para el dueño | interruptor tipo iOS que se prende ("modo vida ON") |
| pregunta al público | encuesta blanca compacta con opciones A/B/C que salen una por una → chip "comenta A, B o C" |

Ideas para variar en otros temas (mismo sistema): dashboard con métricas que suben, flujo de pasos con flechas que se conectan, inbox que se vacía solo, calendario que se llena, buscador que escribe una consulta, ticket o factura que se genera, mapa de propiedades con pines que se prenden, embudo de ventas, antes/después en dos tarjetas, lista de tareas que se palomea sola.

## Sonidos (`editor-video/public/sfx/`)

**Actualización de Pau (dic 2026, reel 02): manda sobre la tabla de abajo.** Los efectos estaban muy fuertes y no le gustan los dings, boings, tic-tac, alarma, trombón ni golpes. Usa solo cuatro, **bajitos**: `mf-click` (algo aparece), `mf-tecla` (typewriting: texto, listas, casillas), `mf-shutter` (camera shutter: logro, sello, "seguir") y `mf-whoosh` (cambio de escena o zoom). Están en `sfx/sutiles/` (los genera `sfx/sonidos-sutiles.sh`, hechos a partir de su referencia "sound effects breakdown"); cópialos a `editor-video/public/sfx/` con el prefijo `mf-`. Volúmenes: click 0.16, tecla 0.12, shutter 0.2, whoosh 0.14.


Sincroniza un sonido con **cada** animación. Volúmenes entre 0.25 y 0.7, por debajo de la voz.

| Momento | Sonido |
|---|---|
| cambio de escena / barrido | `whoosh` 0.3–0.4 |
| algo entra (chip, tarjeta, burbuja) | `pop` 0.35–0.5 |
| golpe de énfasis / frase grande | `golpe` 0.5–0.7 |
| tachado | `scratch` 0.35 |
| notificación, respuesta de la IA, logro | `ding` 0.3–0.35 |
| venta / dinero / cita cerrada | `kaching` 0.45–0.55 |
| tiempo corriendo | `tictac` 0.45; cuando llega al extremo, `alarma` 0.35 |
| fracaso / "cliente perdido" | `trombon` 0.4 |
| texto que se escribe, opciones, personitas | `tecla` 0.3–0.4 (una cada ~0.08 s) |
| chips que saltan, "comenta" | `boing` 0.4–0.45 |
| clic final (seguir) | `camara` 0.55 + `ding` |

Su voz siempre es la original (sin efectos), con el audio a −14 LUFS. La música la agrega Pau desde la app de Instagram.

## Proceso y aprobación

1. Corte base, transcripción y pausas como en `editor-reels`. Corrige las palabras mal transcritas (p. ej. "Sea honesto" → "Sé honesto").
2. Escribe el plan de escenas por frase. Cada 2–4 s algo nuevo, y en cada escena revisa que nada tape la cara.
3. Revisa cuadros fijos (hoja de 8–12 cuadros) antes del render completo.
4. Haz un render de **vista previa** y publica el storyboard interactivo (panel de aprobación con colección nueva por versión). **No exportes el final hasta que Pau apruebe todo en el panel.** Lee sus notas con `ArtifactData` (también las de colecciones anteriores) y aplícalas.
5. Exporta a `pendientes/` (git las ignora), mándalo con SendUserFile y agrega portada, caption con la voz de Mau (directa, mexicana: "la neta", "chambeando", "cañón") y el recordatorio de la música.

## Lo que Pau rechazó (no repetir)

- Filtro azul o duotono sobre la cara.
- La cara en círculo (se recorta).
- Sellos o chips encima de la cara ("DATO REAL", "comenta A, B o C").
- Dibujitos a mano.
- Subtítulos grandes con cajas azules en las palabras clave arriba de la cabeza (los cambió por los de Montserrat al pecho).
- (Reel 02, dic 2026) Tapar o difuminar el título que Pau ya le puso al video: se queda tal cual, sin gancho encima ni zoom mientras aparece.
- (Reel 02) Mau en tarjeta con marco, celular encima de él o pantallas blancas/negras que lo saquen de cuadro: Mau va **siempre en pantalla completa y sin marcos**. Nada de animaciones que tapen mucho: gráficos chicos arriba de la cabeza (o sobre tomas sin él) y sin barrido azul a pantalla completa. Esto manda sobre el modo "infografía sobre blanco", "pantalla negra de frase" y "celular" de arriba.
