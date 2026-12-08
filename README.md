# Mau Fuentes · estilo de reels

Todo lo necesario para editar reels de Mau Fuentes (IA, tech y negocios) con el estilo aprobado por Pau.

- `.claude/skills/mau-fuentes/SKILL.md`: la guía completa (colores, tipografías, subtítulos, motion graphics, sonidos, reglas de composición y lo que se rechazó). Claude la carga sola cuando este repo está en la sesión.
- `.claude/skills/mau-fuentes/referencias/`: cuadros del reel 01 aprobado y el subtítulo de referencia.
- `codigo/Tech01.tsx`: composición de Remotion del reel 01 (base técnica para los siguientes). Va en `editor-video/src/tech/` del repo PauTheCreative, que tiene el editor (Remotion + FFmpeg + whisper.cpp).
- `codigo/tech01-palabras.json`: tiempos por palabra del reel 01.
- `sfx/`: efectos de sonido sin derechos (hechos con ffmpeg; `sonidos.sh` los regenera).

Regla principal: mismo sistema visual en todos los videos, pero los motion graphics se inventan de nuevo según lo que dice cada guion.

## Criterios de animación (obligatorios desde nov 2026)

1. Solo `slideLeft`, `slideUp`, `fadeIn` (sin rebotes, giros, temblores ni cosas que se mecen).
2. Ease in + ease out en todo.
3. Motion blur mientras algo se mueve.
4. Zonas seguras de la plataforma (Instagram Reels: x 60–930, y 220–1500).
5. Identidad de la marca: fuentes, colores y lo que nunca se hace.

Código listo en `codigo/movimiento.ts` (va en `editor-video/src/movimiento.ts` del repo PauTheCreative). Los videos ya aprobados no se tocaron; aplica a los nuevos.

## Catálogo de 10 efectos (para que no se vea plano)

`efectos.tsx`: rompe el marco, la cámara atraviesa una palabra, letras de cristal 3D, órbita, interfaces flotantes, muro de titulares, celular con vida, gráfico que crece, garabatos vivos y zoom digital. Uno por sección (5–8 en un reel de 30 s), detrás de la persona y con los criterios de animación. Detalle en la skill.

## Catálogo 2: efectos de journal + emojis

`efectos.tsx` (11–20): sticker que aparece, polaroid, letra a mano, resaltador, notas del celular, chat, moodboard, portada de revista, planner, fotos desplegadas e índice. Emojis en textos en pantalla, uno por frase. Detalle en la skill.
