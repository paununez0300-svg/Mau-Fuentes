# Mau Fuentes · estilo de reels

Todo lo necesario para editar reels de Mau Fuentes (IA, tech y negocios) con el estilo aprobado por Pau.

- `.claude/skills/mau-fuentes/SKILL.md`: la guía completa (colores, tipografías, subtítulos, motion graphics, sonidos, reglas de composición y lo que se rechazó). Claude la carga sola cuando este repo está en la sesión.
- `.claude/skills/mau-fuentes/referencias/`: cuadros del reel 01 aprobado y el subtítulo de referencia.
- `codigo/Tech01.tsx`: composición de Remotion del reel 01 (base técnica para los siguientes). Va en `editor-video/src/tech/` del repo PauTheCreative, que tiene el editor (Remotion + FFmpeg + whisper.cpp).
- `codigo/tech01-palabras.json`: tiempos por palabra del reel 01.
- `sfx/`: efectos de sonido sin derechos (hechos con ffmpeg; `sonidos.sh` los regenera).

Regla principal: mismo sistema visual en todos los videos, pero los motion graphics se inventan de nuevo según lo que dice cada guion.
