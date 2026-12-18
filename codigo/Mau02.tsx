// Mau Fuentes · reel 02 · "si yo automatizara una escuela de esquí con IA" (Suiza).
// Sistema visual de la skill mau-fuentes (azul eléctrico, blanco y negro; Inter + Montserrat al pecho).
// Criterios de animación: solo slideUp / slideLeft / fadeIn con EASE y motion blur (movimiento.ts), apariciones POP.
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import '@fontsource/inter/900.css';
import '@fontsource/montserrat/800.css';
import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {EASE, POP, fadeIn, slideLeft, slideUp} from '../movimiento';
import palabras from './mau02-palabras.json';

export const K = {azul: '#1F5BFF', azulClaro: '#6E9BFF', negro: '#0A0A0B', blanco: '#FFFFFF', gris: '#ECEEF2', grisTxt: '#7A7F8C'};
const EMOJI = "'Noto Color Emoji'";
const FONT = `'Inter', sans-serif, ${EMOJI}`;
const VIDEO = 'mau02-base.mp4';
export const DUR_VIDEO = 50.92;
export const DUR_TOTAL = 51.82;
const FIN_TITULO = 7.93; // el crudo trae un título quemado hasta aquí: se difumina debajo del gancho
// Zona segura Instagram: x 60–930, y 220–1500 → el contenido se centra en x = 495
const ZX = 60, ZW = 870;

type Modo = 'face' | 'broll' | 'blanco' | 'negro' | 'phone' | 'end';
type Esc = {t: number; m: Modo; z?: number; flash?: boolean};
const S: Esc[] = [
  {t: 0, m: 'face', z: 1.0},
  {t: 3.4, m: 'face', z: 1.06},
  {t: 5.18, m: 'face', z: 1.16},
  {t: 7.93, m: 'blanco'}, // 1 · la fila
  {t: 12.46, m: 'face', z: 1.28, flash: true}, // pero…
  {t: 13.6, m: 'face', z: 1.08},
  {t: 15.13, m: 'phone'}, // asistente por WhatsApp
  {t: 19.64, m: 'face', z: 1.14}, // equipo listo con tu nombre
  {t: 21.8, m: 'negro'}, // 2 · las clases
  {t: 25.54, m: 'face', z: 1.04},
  {t: 28.0, m: 'face', z: 1.2},
  {t: 28.8, m: 'blanco'}, // agenda que se llena
  {t: 30.7, m: 'broll'}, // 3 · lo que más dinero deja (toma de pista)
  {t: 41.63, m: 'face', z: 1.0},
  {t: 42.56, m: 'face', z: 1.14},
  {t: 44.62, m: 'face', z: 1.04},
  {t: 46.3, m: 'face', z: 1.16},
  {t: 48.78, m: 'face', z: 1.0},
  {t: 50.18, m: 'face', z: 1.22},
  {t: DUR_VIDEO, m: 'end'},
];
const sceneAt = (t: number) => { let i = 0; S.forEach((s, k) => { if (t >= s.t) i = k; }); return {...S[i], i}; };
const fondo = (m: Modo) => (m === 'blanco' ? K.blanco : K.negro);
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const useT = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); return {frame: f, fps, t: f / fps}; };
const ease = (t: number, a: number, d: number) => EASE(interpolate(t, [a, a + d], [0, 1], cl));

// atajos: entradas rápidas tipo pop (sin rebote)
const up = (frame: number, t0: number, salida?: number) => slideUp(frame, t0, {...POP, salida});
const left = (frame: number, t0: number, salida?: number) => slideLeft(frame, t0, {...POP, distancia: 60, salida});
const fade = (frame: number, t0: number, salida?: number) => fadeIn(frame, t0, {dur: 0.2, salida});

// ===================== Video =====================
const VideoLayer: React.FC = () => {
  const {t} = useT();
  const s = sceneAt(t);
  if (s.m === 'end') return null;
  const vid = (style: React.CSSProperties = {}) => <OffthreadVideo src={staticFile(VIDEO)} style={{width: '100%', height: '100%', objectFit: 'cover', ...style}} />;
  if (s.m === 'face' || s.m === 'broll' || s.m === 'phone') {
    const prevZ = s.i > 0 && S[s.i - 1].m === 'face' ? S[s.i - 1].z ?? 1 : 1.12;
    const target = s.z ?? 1;
    const z = prevZ + (target - prevZ) * ease(t, s.t, 0.25);
    const push = 1 + (t - s.t) * 0.018; // empuje lento para que nunca esté quieto
    const flash = s.flash ? interpolate(t - s.t, [0, 0.17], [0.55, 0], cl) : 0;
    const phone = s.m === 'phone';
    const sc = phone ? 1.15 : z * push;
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{transform: `scale(${sc})`, transformOrigin: '50% 40%', filter: phone ? 'blur(18px) brightness(0.45) saturate(0.6)' : undefined}}>
          {vid()}
          {/* el crudo trae un título quemado arriba: copia difuminada solo en esa franja */}
          {t < FIN_TITULO && (
            <AbsoluteFill style={{maskImage: 'linear-gradient(180deg, transparent 6%, black 9%, black 31%, transparent 36%)', WebkitMaskImage: 'linear-gradient(180deg, transparent 6%, black 9%, black 31%, transparent 36%)'}}>
              {vid({filter: 'blur(34px) brightness(0.8)', transform: 'scale(1.08)'})}
            </AbsoluteFill>
          )}
        </AbsoluteFill>
        {!phone && <AbsoluteFill style={{background: s.m === 'broll' ? 'linear-gradient(180deg, rgba(5,10,30,.6) 0%, rgba(5,10,30,.35) 45%, rgba(5,10,30,0) 62%, rgba(5,10,30,.4) 100%)' : 'linear-gradient(180deg, rgba(5,10,30,.5) 0%, rgba(5,10,30,0) 30%, rgba(5,10,30,0) 70%, rgba(5,10,30,.4) 100%)'}} />}
        {flash > 0 && <AbsoluteFill style={{background: 'white', opacity: flash}} />}
      </AbsoluteFill>
    );
  }
  // tarjeta vertical (cabeza y hombros) arriba, en escenas de infografía y frase negra
  const w = 380, h = 470;
  return (
    <div style={{position: 'absolute', left: (1080 - w) / 2, top: 220, width: w, height: h, borderRadius: 36, overflow: 'hidden', border: `6px solid ${K.azul}`,
      boxShadow: '0 16px 50px rgba(31,91,255,.35)', ...slideUp(Math.round(t * 30), s.t, {...POP})}}>
      {vid({objectPosition: '50% 30%', transform: 'scale(1.3)', transformOrigin: '50% 32%'})}
    </div>
  );
};

// ===================== Subtítulos =====================
type W = {t: number; e: number; w: string};
const words = palabras as W[];
const sinSubs = (t: number) => (t >= 30.78 && t < 32.5) || t >= 48.78; // frase gigante en pantalla y cierre "sígueme"
const Subs: React.FC = () => {
  const {frame, fps, t} = useT();
  const s = sceneAt(t);
  if (s.m === 'end' || sinSubs(t)) return null;
  const i = words.findIndex((w, k) => t >= w.t && t < Math.min(words[k + 1]?.t ?? w.e + 0.3, w.e + 0.5));
  if (i < 0) return null;
  const cur = words[i];
  const txt = cur.w.toLowerCase().replace(/[.,;:!¡?¿"…]/g, '');
  const sc = interpolate(frame - Math.round(cur.t * fps), [0, 2], [0.92, 1], cl);
  const blanco = fondo(s.m) === K.blanco;
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 1450}}>
      <span style={{fontFamily: "'Montserrat', sans-serif", fontWeight: 800, fontSize: 84, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap', transform: `scale(${sc})`,
        color: blanco ? K.negro : K.blanco, textShadow: blanco ? 'none' : '0 0 16px rgba(0,0,0,.85), 0 3px 8px rgba(0,0,0,.9), 0 0 32px rgba(0,0,0,.55)'}}>{txt}</span>
    </AbsoluteFill>
  );
};

// ===================== Piezas =====================
const Dot: React.FC<{c?: string; s?: number}> = ({c = K.azul, s = 22}) => <span style={{width: s, height: s, borderRadius: '50%', background: c, display: 'inline-block', flexShrink: 0}} />;
const Check: React.FC<{c?: string; s?: number}> = ({c = K.blanco, s = 40}) => (
  <svg width={s} height={s} viewBox="0 0 40 40"><path d="M8 21 L17 30 L33 11" stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Reloj: React.FC<{s?: number; c?: string}> = ({s = 60, c = 'white'}) => {
  const {frame} = useT();
  return (
    <svg width={s} height={s} viewBox="0 0 40 40">
      <circle cx={20} cy={20} r={16} stroke={c} strokeWidth={4} fill="none" />
      <line x1={20} y1={20} x2={20 + 10 * Math.sin(frame / 2)} y2={20 - 10 * Math.cos(frame / 2)} stroke={c} strokeWidth={4} strokeLinecap="round" />
      <line x1={20} y1={20} x2={20 + 6 * Math.sin(frame / 24)} y2={20 - 6 * Math.cos(frame / 24)} stroke={c} strokeWidth={4} strokeLinecap="round" />
    </svg>
  );
};
const Tel: React.FC<{s?: number; c?: string}> = ({s = 52, c = K.azul}) => (
  <svg width={s} height={s} viewBox="0 0 40 40"><path d="M11 5 L17 5 L19 13 L15 16 C17 21 19 23 24 25 L27 21 L35 23 L35 29 C35 32 33 35 29 35 C16 34 6 24 5 11 C5 7 8 5 11 5 Z" fill={c} /></svg>
);
const Avion: React.FC<{s?: number; c?: string}> = ({s = 50, c = 'white'}) => (
  <svg width={s} height={s} viewBox="0 0 40 40"><path d="M4 19 L36 5 L28 35 L19 25 L30 12 L15 22 Z" fill={c} /></svg>
);
const Burbuja: React.FC<{at: number; mia?: boolean; children: React.ReactNode; w?: number; tam?: number}> = ({at, mia, children, w = 520, tam = 38}) => {
  const {frame, t} = useT();
  if (t < at) return null;
  return (
    <div style={{alignSelf: mia ? 'flex-end' : 'flex-start', maxWidth: w, ...up(frame, at),
      background: mia ? K.azul : K.gris, color: mia ? K.blanco : K.negro, fontFamily: FONT, fontWeight: 600, fontSize: tam, lineHeight: 1.2, letterSpacing: '-0.01em',
      padding: '20px 28px', borderRadius: 34, borderBottomRightRadius: mia ? 8 : 34, borderBottomLeftRadius: mia ? 34 : 8}}>
      {children}
    </div>
  );
};
const Escribiendo: React.FC<{from: number; to: number; mia?: boolean}> = ({from, to, mia = true}) => {
  const {frame, t} = useT();
  if (t < from || t >= to) return null;
  return (
    <div style={{alignSelf: mia ? 'flex-end' : 'flex-start', background: mia ? K.azul : K.gris, borderRadius: 34, padding: '24px 30px', display: 'flex', gap: 10}}>
      {[0, 1, 2].map((k) => <span key={k} style={{width: 16, height: 16, borderRadius: '50%', background: mia ? 'white' : K.grisTxt, opacity: 0.35 + 0.65 * Math.max(0, Math.sin((frame - k * 4) / 4))}} />)}
    </div>
  );
};
const Chip: React.FC<{at: number; hasta?: number; children: React.ReactNode; oscuro?: boolean; azul?: boolean; tam?: number; r?: number; style?: React.CSSProperties}> = ({at, hasta, children, oscuro, azul, tam = 48, r = 0, style}) => {
  const {frame, t} = useT();
  if (t < at || (hasta !== undefined && t >= hasta)) return null;
  return (
    <div style={{...up(frame, at, hasta), ...style}}>
      <div style={{display: 'inline-flex', alignItems: 'center', gap: 16, transform: `rotate(${r}deg)`, fontFamily: FONT, fontWeight: 800, fontSize: tam, letterSpacing: '-0.03em', whiteSpace: 'nowrap',
        color: oscuro || azul ? K.blanco : K.negro, background: azul ? K.azul : oscuro ? K.negro : K.blanco, padding: '16px 30px', borderRadius: 999, boxShadow: azul ? '0 14px 40px rgba(31,91,255,.5)' : '0 14px 40px rgba(0,0,0,.3)'}}>
        {children}
      </div>
    </div>
  );
};
const Numero: React.FC<{n: string; at: number; claro?: boolean}> = ({n, at, claro}) => {
  const {frame} = useT();
  return (
    <div style={{position: 'absolute', left: 80, top: 240, width: 120, height: 120, borderRadius: 30, background: claro ? K.negro : K.azul, color: 'white', fontFamily: FONT, fontWeight: 900, fontSize: 84,
      display: 'flex', alignItems: 'center', justifyContent: 'center', letterSpacing: '-0.05em', ...left(frame, at)}}>{n}</div>
  );
};
const Centro: React.FC<{top: number; children: React.ReactNode; gap?: number}> = ({top, children, gap = 18}) => (
  <div style={{position: 'absolute', left: ZX, width: ZW, top, display: 'flex', flexDirection: 'column', alignItems: 'center', gap}}>{children}</div>
);

// ===================== Escenas =====================
// 0 · gancho (tapa el título quemado del crudo)
const Gancho: React.FC = () => {
  const {frame} = useT();
  return (
    <div style={{position: 'absolute', left: ZX, width: ZW, top: 250, textAlign: 'center', fontFamily: FONT, letterSpacing: '-0.055em', lineHeight: 0.95}}>
      <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, fontWeight: 800, fontSize: 36, letterSpacing: '0.12em', color: K.blanco, background: K.negro, padding: '12px 22px', borderRadius: 10, marginBottom: 22, ...fade(frame, 0.02)}}>
        <Dot s={16} /> EP. 4 · IA · NEGOCIOS
      </div>
      <div style={{fontWeight: 900, fontSize: 104, color: K.blanco, textShadow: '0 6px 30px rgba(0,0,0,.55)', ...up(frame, 0.05)}}>Pierde clientes</div>
      <div style={{fontWeight: 900, fontSize: 84, color: K.blanco, textShadow: '0 6px 30px rgba(0,0,0,.55)', marginTop: 8, ...up(frame, 2.14)}}>antes de tocar la</div>
      <div style={{display: 'inline-block', marginTop: 14, ...up(frame, 3.0)}}>
        <div style={{fontWeight: 900, fontSize: 120, color: K.blanco, background: K.azul, padding: '2px 30px 16px', borderRadius: 18, transform: 'rotate(-2deg)', boxShadow: '0 0 50px rgba(31,91,255,.6)'}}>nieve ❄️</div>
      </div>
    </div>
  );
};

// 0b · Suiza + las tres cosas (lo tercero se queda escondido)
const TresCosas: React.FC = () => {
  const {frame, t} = useT();
  const filas = [{n: '1', at: 5.18}, {n: '2', at: 5.3}, {n: '3', at: 5.42}];
  return (
    <>
      <Centro top={300}><Chip at={3.86} hasta={5.1} tam={56}>📍 Suiza</Chip></Centro>
      {t >= 5.18 && (
        <div style={{position: 'absolute', left: 190, width: 610, top: 250, background: 'rgba(10,10,11,.92)', borderRadius: 34, padding: '26px 30px', fontFamily: FONT, boxShadow: '0 20px 60px rgba(0,0,0,.4)', ...up(frame, 5.1)}}>
          <div style={{fontWeight: 800, fontSize: 32, letterSpacing: '0.1em', color: K.azulClaro, marginBottom: 14}}>ESCUELA DE ESQUÍ + IA</div>
          {filas.map((f) => (
            <div key={f.n} style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 12, ...left(frame, f.at)}}>
              <span style={{width: 58, height: 58, borderRadius: 16, background: f.n === '3' ? K.azul : '#2A2C33', color: 'white', fontWeight: 900, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{f.n}</span>
              {f.n === '3'
                ? <span style={{fontWeight: 900, fontSize: 40, color: 'white', letterSpacing: '-0.03em'}}>🔒 ???</span>
                : <span style={{height: 26, flex: 1, borderRadius: 999, background: '#2A2C33'}} />}
            </div>
          ))}
        </div>
      )}
      {t < 0 && <span>{t}</span>}
    </>
  );
};

// 1 · llegas: una hora de fila y te preguntan talla, peso y nivel
const Personita: React.FC<{on?: boolean; s?: number}> = ({on, s = 1}) => (
  <svg width={86 * s} height={124 * s} viewBox="0 0 130 170">
    <circle cx={65} cy={42} r={32} fill={on ? K.azul : '#C9CEDA'} />
    <path d="M10 165 C10 105 120 105 120 165 Z" fill={on ? K.azul : '#C9CEDA'} />
  </svg>
);
const Fila: React.FC = () => {
  const {frame, t} = useT();
  const min = Math.floor(interpolate(t, [8.96, 9.75], [0, 60], cl));
  const lleno = min >= 60;
  const preguntas: [number, string][] = [[10.8, '¿talla?'], [11.3, '¿peso?'], [11.98, '¿nivel?']];
  return (
    <AbsoluteFill>
      <Numero n="1" at={8.02} />
      <div style={{position: 'absolute', left: ZX, width: ZW, top: 740, display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 8}}>
        {Array.from({length: 8}).map((_, k) => (
          <div key={k} style={fade(frame, 8.42 + k * 0.05)}><Personita on={k === 7} /></div>
        ))}
      </div>
      <div style={{position: 'absolute', left: ZX, width: ZW, top: 895, textAlign: 'right', paddingRight: 10, fontFamily: FONT, fontWeight: 800, fontSize: 34, color: K.azul, ...fade(frame, 8.8)}}>tú ↑</div>
      {t >= 8.96 && (
        <Centro top={960}>
          <div style={{display: 'inline-flex', alignItems: 'center', gap: 18, fontFamily: FONT, fontWeight: 900, letterSpacing: '-0.04em', fontSize: lleno ? 88 : 70, color: K.blanco,
            background: lleno ? K.azul : K.negro, padding: '14px 36px', borderRadius: 999, fontVariantNumeric: 'tabular-nums', ...up(frame, 8.96)}}>
            <Reloj s={lleno ? 72 : 58} /> {lleno ? '1 hora de fila' : `${min} min`}
          </div>
        </Centro>
      )}
      <div style={{position: 'absolute', left: ZX, width: ZW, top: 1150, display: 'flex', justifyContent: 'center', gap: 20}}>
        {preguntas.map(([at, q]) => t >= at && (
          <div key={q} style={{fontFamily: FONT, fontWeight: 800, fontSize: 50, letterSpacing: '-0.03em', color: K.negro, background: K.gris, padding: '18px 28px', borderRadius: 30, borderBottomLeftRadius: 8, ...up(frame, at)}}>{q}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// pero… ¿y si ya lo supieran antes de que llegaras?
const UnDiaAntes: React.FC = () => (
  <Centro top={330}><Chip at={14.06} hasta={15.13} oscuro tam={54}>📅 antes de que llegues</Chip></Centro>
);

// 1b · el asistente escribe un día antes por WhatsApp
const Whats: React.FC = () => {
  const {frame, t} = useT();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 120, top: 250, width: 760, height: 1150, borderRadius: 80, background: K.negro, padding: 18, boxShadow: '0 40px 120px rgba(31,91,255,.45)', ...slideUp(frame, 15.13, {dur: 0.3, distancia: 120})}}>
        <div style={{width: '100%', height: '100%', borderRadius: 64, background: K.blanco, overflow: 'hidden', position: 'relative', fontFamily: FONT}}>
          <div style={{height: 170, background: '#F4F5F8', display: 'flex', alignItems: 'center', gap: 22, padding: '40px 36px 0', borderBottom: '2px solid #E4E6EC'}}>
            <div style={{width: 84, height: 84, borderRadius: '50%', background: K.azul, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, color: 'white', fontSize: 36}}>IA</div>
            <div>
              <div style={{fontWeight: 800, fontSize: 38, color: K.negro}}>Escuela de esquí</div>
              <div style={{fontWeight: 600, fontSize: 28, color: K.azul, display: 'flex', alignItems: 'center', gap: 8}}><Dot s={14} /> asistente · WhatsApp</div>
            </div>
          </div>
          <div style={{padding: 30, display: 'flex', flexDirection: 'column', gap: 18}}>
            <div style={{alignSelf: 'center', fontWeight: 700, fontSize: 28, color: K.grisTxt, background: K.gris, padding: '6px 18px', borderRadius: 12, ...fade(frame, 17.34)}}>un día antes</div>
            <Burbuja at={17.06} mia>¡Hola, Ana! Mañana es tu clase 🎿</Burbuja>
            <Escribiendo from={17.7} to={18.04} />
            <Burbuja at={18.04} mia>¿Me pasas tu talla, peso y nivel?</Burbuja>
            <Burbuja at={18.96}>27 · 62 kg · principiante</Burbuja>
          </div>
        </div>
      </div>
      {t < 0 && <span />}
    </AbsoluteFill>
  );
};

// 1c · llegas y tu equipo ya está listo con tu nombre (arriba de la cabeza)
const EquipoListo: React.FC = () => {
  const {frame, t} = useT();
  return (
    <Centro top={250}>
      <div style={{display: 'flex', alignItems: 'center', gap: 26, background: K.negro, borderRadius: 34, padding: '24px 34px', fontFamily: FONT, border: `4px solid ${K.azul}`, boxShadow: '0 20px 60px rgba(0,0,0,.4)', ...up(frame, 20.6)}}>
        <div style={{width: 96, height: 96, borderRadius: 24, background: K.azul, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Check s={64} /></div>
        <div>
          <div style={{fontWeight: 900, fontSize: 50, color: 'white', letterSpacing: '-0.03em'}}>Equipo listo</div>
          <div style={{fontWeight: 700, fontSize: 36, color: '#BFC6D6', minHeight: 44}}>
            {t >= 21.32 ? <span style={fade(frame, 21.32)}>a nombre de <span style={{color: K.azulClaro}}>Ana</span></span> : 'talla 27 · principiante'}
          </div>
        </div>
      </div>
    </Centro>
  );
};

// 2 · las clases: solo por teléfono y en tres idiomas
const Clases: React.FC = () => {
  const {frame, t} = useT();
  const idiomas: [number, string][] = [[24.74, 'Hallo?'], [24.96, 'Bonjour?'], [25.12, 'Hello?']];
  return (
    <AbsoluteFill>
      <Numero n="2" at={21.92} />
      <Centro top={760}>
        {t >= 22.34 && <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 96, letterSpacing: '-0.055em', color: 'white', ...up(frame, 22.34)}}>las clases</div>}
        {t >= 23.6 && (
          <div style={{display: 'inline-flex', alignItems: 'center', gap: 18, fontFamily: FONT, fontWeight: 800, fontSize: 52, letterSpacing: '-0.03em', color: K.negro, background: K.blanco, padding: '16px 32px', borderRadius: 999, marginTop: 10, ...up(frame, 23.6)}}>
            <Tel /> solo por teléfono
          </div>
        )}
      </Centro>
      <div style={{position: 'absolute', left: ZX, width: ZW, top: 1110, display: 'flex', justifyContent: 'center', gap: 18}}>
        {idiomas.map(([at, s]) => t >= at && (
          <div key={s} style={{fontFamily: FONT, fontWeight: 700, fontSize: 46, color: 'white', background: '#2A2C33', padding: '16px 26px', borderRadius: 30, borderBottomLeftRadius: 8, ...up(frame, at)}}>{s}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// 2b · la IA contesta en el idioma y a la hora que sea (arriba de la cabeza)
const Contesta: React.FC = () => {
  const {frame, t} = useT();
  const resp: [number, string][] = [[26.7, 'Ja, morgen um 10!'], [27.1, 'Oui, demain à 10h !'], [27.38, 'Sure, tomorrow at 10!']];
  if (t >= 28.0) {
    return (
      <Centro top={330}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 18, fontFamily: FONT, fontWeight: 900, fontSize: 64, letterSpacing: '-0.04em', color: 'white', background: K.negro, padding: '16px 34px', borderRadius: 999, ...up(frame, 28.06)}}>
          <Reloj s={60} /> 3:12 a.m.
          <span style={{display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 40, background: K.azul, padding: '8px 18px', borderRadius: 999}}><Check s={34} /> respondido</span>
        </div>
      </Centro>
    );
  }
  return (
    <div style={{position: 'absolute', left: 150, width: 700, top: 250, display: 'flex', flexDirection: 'column', gap: 14}}>
      {resp.map(([at, s]) => <Burbuja key={s} at={at} mia w={680} tam={42}>{s}</Burbuja>)}
    </div>
  );
};

// 2c · la agenda de los instructores se llena sola
const Agenda: React.FC = () => {
  const {frame, t} = useT();
  const instr = ['Lukas', 'Marie', 'Tom'];
  const horas = ['9', '11', '13', '15'];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 95, width: 800, top: 740, background: K.blanco, borderRadius: 36, padding: '26px 30px', fontFamily: FONT, boxShadow: '0 20px 60px rgba(10,20,60,.18)', border: '2px solid #E1E4EC', ...up(frame, 28.85)}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16}}>
          <span style={{fontWeight: 900, fontSize: 44, letterSpacing: '-0.035em', color: K.negro}}>Agenda de instructores</span>
          <span style={{fontWeight: 700, fontSize: 30, color: K.grisTxt}}>mañana</span>
        </div>
        <div style={{display: 'grid', gridTemplateColumns: '150px repeat(4, 1fr)', gap: 12, alignItems: 'center'}}>
          <span />
          {horas.map((h) => <span key={h} style={{fontWeight: 700, fontSize: 28, color: K.grisTxt, textAlign: 'center'}}>{h}:00</span>)}
          {instr.map((n, r) => (
            <React.Fragment key={n}>
              <span style={{fontWeight: 800, fontSize: 36, color: K.negro}}>{n}</span>
              {horas.map((h, c) => {
                const at = 29.12 + (r * 4 + c) * 0.11;
                const on = t >= at;
                return (
                  <div key={h} style={{height: 78, borderRadius: 16, background: K.gris, position: 'relative', overflow: 'hidden'}}>
                    {on && <div style={{position: 'absolute', inset: 0, background: K.azul, display: 'flex', alignItems: 'center', justifyContent: 'center', ...fade(frame, at)}}><Check s={40} /></div>}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
      {t >= 30.45 && (
        <Centro top={1290}>
          <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 56, letterSpacing: '-0.04em', color: 'white', background: K.negro, padding: '12px 32px', borderRadius: 16, transform: 'rotate(-3deg)', ...up(frame, 30.45)}}>
            agenda llena ✅
          </div>
        </Centro>
      )}
    </AbsoluteFill>
  );
};

// 3 · lo que más dinero deja (frase gigante sobre el cielo de la toma)
const Tres: React.FC = () => {
  const {frame, t} = useT();
  return (
    <div style={{position: 'absolute', left: ZX, width: ZW, top: 300, textAlign: 'center', fontFamily: FONT, letterSpacing: '-0.055em', lineHeight: 0.95}}>
      <div style={{display: 'inline-flex', width: 150, height: 150, borderRadius: 36, background: K.azul, color: 'white', fontWeight: 900, fontSize: 110, alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 60px rgba(31,91,255,.7)', ...up(frame, 30.86)}}>3</div>
      {t >= 31.34 && <div style={{fontWeight: 900, fontSize: 104, color: 'white', marginTop: 30, textShadow: '0 6px 30px rgba(0,0,0,.45)', ...up(frame, 31.34)}}>lo que más</div>}
      {t >= 31.83 && (
        <div style={{display: 'inline-block', marginTop: 12, ...up(frame, 31.83)}}>
          <div style={{fontWeight: 900, fontSize: 116, color: K.negro, background: K.blanco, padding: '2px 30px 16px', borderRadius: 18, transform: 'rotate(-2deg)'}}>dinero deja 💸</div>
        </div>
      )}
    </div>
  );
};

// 3b · la IA le escribe a todos los que vinieron el año pasado
const Clientes: React.FC = () => {
  const {frame, t} = useT();
  const nombres: [number, string][] = [[33.67, 'Ana'], [33.95, 'Lukas'], [34.27, 'Sofía'], [34.57, 'Marco'], [34.83, 'Julia']];
  const todos = t >= 35.05;
  const enviado = t >= 37.31;
  return (
    <div style={{position: 'absolute', left: 120, width: 760, top: 300, background: 'rgba(10,10,11,.94)', borderRadius: 40, padding: '30px 34px', fontFamily: FONT, boxShadow: '0 30px 80px rgba(0,0,0,.45)', ...up(frame, 32.55)}}>
      <div style={{fontWeight: 800, fontSize: 30, letterSpacing: '0.1em', color: K.azulClaro}}>CONTACTOS</div>
      <div style={{fontWeight: 900, fontSize: 48, letterSpacing: '-0.035em', color: 'white', marginTop: 6, marginBottom: 14}}>{t >= 36.55 ? 'Vinieron el año pasado' : 'Clientes'}</div>
      {nombres.map(([at, n]) => t >= at && (
        <div key={n} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '12px 0', borderTop: '2px solid #22242B', ...left(frame, at)}}>
          <div style={{width: 64, height: 64, borderRadius: '50%', background: '#2A2C33', color: 'white', fontWeight: 800, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n[0]}</div>
          <span style={{flex: 1, fontWeight: 700, fontSize: 40, color: 'white'}}>{n}</span>
          <div style={{width: 50, height: 50, borderRadius: 14, border: `4px solid ${todos ? K.azul : '#4A4D57'}`, background: todos ? K.azul : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{todos && <Check s={36} />}</div>
        </div>
      ))}
      {t >= 35.31 && (
        <div style={{marginTop: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, background: enviado ? K.blanco : K.azul, color: enviado ? K.negro : 'white', borderRadius: 24, padding: '22px 0', fontWeight: 900, fontSize: 46, letterSpacing: '-0.03em', ...up(frame, 35.31)}}>
          {enviado ? <><Check s={44} c={K.azul} /> enviado a todos</> : <><Avion s={46} /> enviar a todos</>}
        </div>
      )}
    </div>
  );
};

// 3c · "hoy nevó": notificaciones que les llegan
const Noti: React.FC<{at: number; i: number; titulo: string; msg: string}> = ({at, i, titulo, msg}) => {
  const {frame, t} = useT();
  if (t < at) return null;
  return (
    <div style={{position: 'absolute', left: 80, width: 830, top: 300 + i * 190, background: 'rgba(245,246,250,.97)', borderRadius: 36, padding: '24px 28px', display: 'flex', gap: 24, alignItems: 'center',
      boxShadow: '0 18px 40px rgba(10,20,60,.25)', border: '2px solid #E1E4EC', fontFamily: FONT, ...slideUp(frame, at, {dur: 0.2, distancia: -60})}}>
      <div style={{width: 92, height: 92, borderRadius: 24, background: i % 2 ? K.negro : K.azul, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
        <svg width={54} height={54} viewBox="0 0 40 40"><path d="M6 8 H34 V27 H17 L9 34 V27 H6 Z" fill="white" /></svg>
      </div>
      <div style={{flex: 1}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 34, color: K.negro}}><span>{titulo}</span><span style={{fontWeight: 500, color: K.grisTxt, fontSize: 28}}>ahora</span></div>
        <div style={{fontWeight: 500, fontSize: 34, color: '#333', marginTop: 4}}>{msg}</div>
      </div>
    </div>
  );
};
const HoyNevo: React.FC = () => (
  <AbsoluteFill>
    <Noti at={37.95} i={0} titulo="Escuela de esquí" msg="¡Hoy nevó! ❄️ ¿Te apartamos clase?" />
    <Noti at={38.4} i={1} titulo="Ana" msg="¡Sí! Mañana a las 10 porfa" />
    <Noti at={38.8} i={2} titulo="Lukas" msg="Somos 3, ¿hay lugar?" />
    <Noti at={39.16} i={3} titulo="Sofía" msg="¡Apártame el sábado!" />
  </AbsoluteFill>
);

// 3d · la semana se llena
const Semana: React.FC = () => {
  const {frame, t} = useT();
  const dias = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  const antes = [0.25, 0.2, 0.3, 0.25, 0.4, 0.55, 0.5];
  const p = ease(t, 40.13, 1.0);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 120, width: 760, top: 300, background: K.blanco, borderRadius: 40, padding: '30px 36px', fontFamily: FONT, boxShadow: '0 30px 80px rgba(0,0,0,.35)', ...up(frame, 39.56)}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <span style={{fontWeight: 900, fontSize: 46, letterSpacing: '-0.035em', color: K.negro}}>Reservas de la semana</span>
        </div>
        <div style={{display: 'flex', gap: 18, alignItems: 'flex-end', height: 420, marginTop: 24}}>
          {dias.map((d, k) => {
            const h = antes[k] + (1 - antes[k]) * EASE(interpolate(p * 7 - k * 0.5, [0, 2], [0, 1], cl));
            return (
              <div key={k} style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, height: '100%', justifyContent: 'flex-end'}}>
                <div style={{width: '100%', height: `${h * 100}%`, borderRadius: 16, background: h > 0.97 ? K.azul : '#B9BFCC'}} />
                <span style={{fontWeight: 800, fontSize: 32, color: K.grisTxt}}>{d}</span>
              </div>
            );
          })}
        </div>
      </div>
      {t >= 41.13 && (
        <Centro top={930}>
          <div style={{display: 'inline-flex', alignItems: 'center', gap: 16, fontFamily: FONT, fontWeight: 900, fontSize: 80, letterSpacing: '-0.04em', color: 'white', background: K.negro, padding: '16px 40px', borderRadius: 20, transform: 'rotate(-4deg)', ...up(frame, 41.13)}}>
            <Check s={70} c={K.azulClaro} /> LLENO
          </div>
        </Centro>
      )}
    </AbsoluteFill>
  );
};

// el título, tarde: cualquier negocio con reservas
const Negocios: React.FC = () => {
  const items: [number, string, number][] = [[42.56, '🏨 hoteles', -3], [42.86, '🍽️ restaurantes', 2], [43.1, '💆 spas', -2], [43.4, '🦷 consultorios', 3]];
  return (
    <div style={{position: 'absolute', left: ZX, width: ZW, top: 250, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '18px 16px'}}>
      {items.map(([at, s, r]) => <Chip key={s} at={at} tam={46} r={r}>{s}</Chip>)}
      <Chip at={43.8} azul tam={50} style={{marginTop: 8}}>cualquier negocio con reservas</Chip>
    </div>
  );
};

// mándaselo + comenta
const Compartir: React.FC = () => {
  const {frame, t} = useT();
  if (t >= 46.3) {
    return (
      <Centro top={300}>
        <Chip at={46.3} azul tam={56}>comenta: ¿qué negocio sigue? 👇</Chip>
      </Centro>
    );
  }
  return (
    <Centro top={260}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22, background: K.blanco, borderRadius: 34, padding: '22px 30px', fontFamily: FONT, boxShadow: '0 20px 60px rgba(0,0,0,.35)', ...up(frame, 44.62)}}>
        <div style={{width: 84, height: 84, borderRadius: '50%', background: K.gris, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 36, color: K.negro}}>?</div>
        <div>
          <div style={{fontWeight: 900, fontSize: 42, color: K.negro, letterSpacing: '-0.03em'}}>Enviar a…</div>
          <div style={{fontWeight: 600, fontSize: 30, color: K.grisTxt}}>alguien que tenga un negocio</div>
        </div>
        <div style={{width: 84, height: 84, borderRadius: 24, background: K.azul, display: 'flex', alignItems: 'center', justifyContent: 'center', ...fade(frame, 45.32)}}><Avion s={48} /></div>
      </div>
    </Centro>
  );
};

// sígueme + botón seguir (arriba de la cabeza)
const Seguir: React.FC = () => {
  const {frame, t} = useT();
  const click = 49.55;
  const pressed = t >= click;
  const cursor = ease(t, 49.0, 0.5);
  return (
    <Centro top={270} gap={26}>
      <div style={{position: 'relative', fontFamily: FONT, fontWeight: 900, fontSize: 100, letterSpacing: '-0.06em', color: 'white', background: K.azul, padding: '2px 44px 18px', borderRadius: 60, boxShadow: '0 16px 50px rgba(31,91,255,.55)', ...up(frame, 48.78)}}>
        sígueme
      </div>
      <div style={{position: 'relative', fontFamily: FONT, fontWeight: 800, fontSize: 52, color: pressed ? K.negro : 'white', background: pressed ? K.blanco : K.negro,
        border: `4px solid ${pressed ? K.blanco : K.azul}`, padding: '18px 56px', borderRadius: 22, display: 'flex', alignItems: 'center', gap: 14, ...up(frame, 48.95)}}>
        {pressed ? <><Check s={46} c={K.azul} /> Siguiendo</> : 'Seguir'}
        <svg width={80} height={90} viewBox="0 0 40 46" style={{position: 'absolute', right: -40 + (1 - cursor) * 160, bottom: -60 + (1 - cursor) * 120, opacity: cursor > 0 ? 1 : 0}}>
          <path d="M6 4 L6 36 L14 29 L20 42 L26 39 L20 27 L31 27 Z" fill="white" stroke={K.negro} strokeWidth={3} strokeLinejoin="round" />
        </svg>
      </div>
    </Centro>
  );
};

const Cierre: React.FC = () => {
  const {frame} = useT();
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', fontFamily: FONT}}>
      <div style={{textAlign: 'center', ...up(frame, DUR_VIDEO)}}>
        <div style={{fontWeight: 900, fontSize: 130, letterSpacing: '-0.06em', color: 'white', lineHeight: 1}}>nos vemos</div>
        <div style={{display: 'inline-block', fontWeight: 900, fontSize: 150, letterSpacing: '-0.06em', color: 'white', background: K.azul, padding: '0 36px 20px', borderRadius: 26, marginTop: 14, transform: 'rotate(-3deg)'}}>mañana</div>
      </div>
    </AbsoluteFill>
  );
};

const Progreso: React.FC = () => {
  const {t} = useT();
  return <div style={{position: 'absolute', left: 0, top: 0, height: 12, width: `${(100 * t) / DUR_TOTAL}%`, background: K.azul, boxShadow: '0 0 20px rgba(31,91,255,.8)'}} />;
};
// barrido azul con ease en cada cambio de modo
const Barrido: React.FC = () => {
  const {t} = useT();
  const s = sceneAt(t);
  const prev = s.i > 0 ? S[s.i - 1] : null;
  if (!prev || prev.m === s.m || t - s.t > 0.2) return null;
  const x = -400 + 1700 * ease(t, s.t, 0.2);
  return <div style={{position: 'absolute', top: -200, bottom: -200, left: x, width: 260, background: K.azul, transform: 'skewX(-14deg)', opacity: 0.95, filter: 'blur(6px)'}} />;
};

// ===================== Sonidos =====================
const tecla = (a: number, n: number, paso = 0.09, v = 0.3): [number, string, number][] => Array.from({length: n}).map((_, k) => [a + k * paso, 'tecla', v]);
const SFX: [number, string, number][] = [
  [0.02, 'whoosh', 0.35], [0.05, 'pop', 0.45], [2.14, 'pop', 0.35], [3.0, 'golpe', 0.55],
  [3.4, 'whoosh', 0.3], [3.86, 'pop', 0.4], [5.1, 'whoosh', 0.3], [5.18, 'pop', 0.35], [5.3, 'pop', 0.35], [5.42, 'boing', 0.4],
  [7.93, 'whoosh', 0.35], [8.02, 'pop', 0.45], ...tecla(8.42, 8, 0.05), [8.96, 'tictac', 0.45], [9.75, 'alarma', 0.35], [10.8, 'pop', 0.4], [11.3, 'pop', 0.4], [11.98, 'pop', 0.4],
  [12.46, 'golpe', 0.65], [12.46, 'whoosh', 0.3], [14.06, 'pop', 0.4],
  [15.13, 'whoosh', 0.4], [17.06, 'ding', 0.35], ...tecla(17.72, 4), [18.04, 'pop', 0.35], [18.96, 'pop', 0.35],
  [19.64, 'whoosh', 0.3], [20.6, 'ding', 0.35], [21.32, 'kaching', 0.45],
  [21.8, 'whoosh', 0.35], [21.92, 'pop', 0.45], [22.34, 'pop', 0.4], [23.6, 'pop', 0.4], [24.74, 'pop', 0.35], [24.96, 'pop', 0.35], [25.12, 'trombon', 0.35],
  [25.54, 'whoosh', 0.3], [26.7, 'ding', 0.3], [27.1, 'ding', 0.3], [27.38, 'ding', 0.3], [28.0, 'whoosh', 0.25], [28.06, 'pop', 0.45],
  [28.8, 'whoosh', 0.35], ...tecla(29.12, 12, 0.11, 0.32), [30.45, 'kaching', 0.5],
  [30.7, 'whoosh', 0.35], [30.86, 'golpe', 0.6], [31.34, 'pop', 0.4], [31.83, 'kaching', 0.5],
  [32.55, 'whoosh', 0.3], [33.67, 'pop', 0.3], [33.95, 'pop', 0.3], [34.27, 'pop', 0.3], [34.57, 'pop', 0.3], [34.83, 'pop', 0.3], [35.05, 'tecla', 0.5], [35.31, 'pop', 0.4], [37.31, 'whoosh', 0.35],
  [37.95, 'ding', 0.35], [38.4, 'ding', 0.3], [38.8, 'ding', 0.3], [39.16, 'ding', 0.3],
  [39.56, 'whoosh', 0.3], [40.13, 'tecla', 0.35], [41.13, 'kaching', 0.55],
  [41.63, 'whoosh', 0.3], [42.56, 'pop', 0.4], [42.86, 'pop', 0.4], [43.1, 'pop', 0.4], [43.4, 'pop', 0.4], [43.8, 'golpe', 0.5],
  [44.62, 'pop', 0.45], [45.32, 'whoosh', 0.3], [46.3, 'boing', 0.45],
  [48.78, 'pop', 0.5], [48.95, 'pop', 0.35], [49.55, 'camara', 0.55], [49.6, 'ding', 0.35], [DUR_VIDEO, 'whoosh', 0.3],
];
const Sonidos: React.FC = () => {
  const {fps} = useVideoConfig();
  return <>{SFX.map(([t, s, v], i) => <Sequence key={i} from={Math.round(t * fps)} durationInFrames={2 * fps}><Audio src={staticFile(`sfx/${s}.wav`)} volume={v} /></Sequence>)}</>;
};

// ===================== Composición =====================
const En: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => {
  const {t} = useT();
  return t >= a && t < b ? <>{children}</> : null;
};

export const Mau02: React.FC = () => {
  const {t} = useT();
  const s = sceneAt(t);
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: fondo(s.m)}}>
      <Sequence durationInFrames={Math.round(DUR_VIDEO * fps)}><VideoLayer /></Sequence>
      <En a={0} b={3.4}><Gancho /></En>
      <En a={3.4} b={7.93}><TresCosas /></En>
      <En a={7.93} b={12.46}><Fila /></En>
      <En a={13.6} b={15.13}><UnDiaAntes /></En>
      <En a={15.13} b={19.64}><Whats /></En>
      <En a={19.64} b={21.8}><EquipoListo /></En>
      <En a={21.8} b={25.54}><Clases /></En>
      <En a={25.54} b={28.8}><Contesta /></En>
      <En a={28.8} b={30.7}><Agenda /></En>
      <En a={30.7} b={32.55}><Tres /></En>
      <En a={32.55} b={37.95}><Clientes /></En>
      <En a={37.95} b={39.56}><HoyNevo /></En>
      <En a={39.56} b={41.63}><Semana /></En>
      <En a={41.63} b={44.62}><Negocios /></En>
      <En a={44.62} b={48.78}><Compartir /></En>
      <En a={48.78} b={DUR_VIDEO}><Seguir /></En>
      <En a={DUR_VIDEO} b={DUR_TOTAL}><Cierre /></En>
      <Subs />
      <Barrido />
      <Progreso />
      <Sonidos />
    </AbsoluteFill>
  );
};
