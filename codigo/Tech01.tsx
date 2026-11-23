// Reel IA / tech / negocios — estilo propio: azul eléctrico, blanco y negro (no usa el brand kit de Pau).
// Inspo de ritmo: subtítulo palabra por palabra en grotesca apretada, cortes a fondo blanco con tarjetas,
// cara en tarjeta o burbuja, chats de celular y burbuja de "seguir" al cierre.
import '@fontsource/inter/500.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import '@fontsource/inter/900.css';
import '@fontsource/montserrat/800.css';
import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import palabras from './tech01-palabras.json';

export const K = {azul: '#1F5BFF', azulClaro: '#6E9BFF', negro: '#0A0A0B', blanco: '#FFFFFF', gris: '#ECEEF2', grisTxt: '#7A7F8C'};
const FONT = "'Inter', sans-serif";
const VIDEO = 'tech01-base.mp4';
export const DUR_VIDEO = 45.8;
export const DUR_TOTAL = 46.7;

type Modo = 'face' | 'chat' | 'people' | 'apps' | 'race' | 'black1' | 'split' | 'black2' | 'phone' | 'end';
const S: {t: number; m: Modo; z?: number; bn?: boolean}[] = [
  {t: 0, m: 'face', z: 1.0},
  {t: 3.68, m: 'chat'},
  {t: 6.6, m: 'face', z: 1.08},
  {t: 7.12, m: 'face', z: 1.22},
  {t: 8.53, m: 'face', z: 1.38, bn: true},
  {t: 8.93, m: 'people'},
  {t: 10.9, m: 'apps'},
  {t: 12.5, m: 'race'},
  {t: 13.95, m: 'black1'},
  {t: 16.62, m: 'face', z: 1.04},
  {t: 18.44, m: 'face', z: 1.14},
  {t: 19.93, m: 'face', z: 1.34, bn: true},
  {t: 20.7, m: 'face', z: 1.1},
  {t: 21.62, m: 'split'},
  {t: 26.22, m: 'black2'},
  {t: 29.4, m: 'face', z: 1.12},
  {t: 30.55, m: 'phone'},
  {t: 34.94, m: 'face', z: 1.0},
  {t: 36.5, m: 'face', z: 1.2},
  {t: 37.03, m: 'face', z: 1.04},
  {t: 39.63, m: 'face', z: 1.2},
  {t: 40.2, m: 'face', z: 1.0},
  {t: 42.52, m: 'face', z: 1.12},
  {t: 44.64, m: 'face', z: 1.0},
  {t: DUR_VIDEO, m: 'end'},
];
const sceneAt = (t: number) => { let i = 0; S.forEach((s, k) => { if (t >= s.t) i = k; }); return {...S[i], i}; };
const fondo = (m: Modo) => (m === 'black1' || m === 'black2' || m === 'end' ? K.negro : m === 'face' || m === 'phone' ? K.negro : K.blanco);

const useT = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); return {frame: f, fps, t: f / fps}; };
const pop = (frame: number, fps: number, delaySec = 0, damping = 12) => spring({frame: frame - Math.round(delaySec * fps), fps, config: {damping, mass: 0.6}});
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// ===================== Video (cara) en sus distintos marcos =====================
const VideoLayer: React.FC = () => {
  const {frame, fps, t} = useT();
  const s = sceneAt(t);
  if (s.m === 'end') return null;
  const local = frame - Math.round(s.t * fps);
  const vid = (style: React.CSSProperties = {}) => <OffthreadVideo src={staticFile(VIDEO)} style={{width: '100%', height: '100%', objectFit: 'cover', ...style}} />;
  if (s.m === 'face' || s.m === 'phone') {
    const prevZ = s.i > 0 && S[s.i - 1].m === 'face' ? S[s.i - 1].z ?? 1 : 1.25;
    const z = interpolate(local, [0, 5], [s.bn ? (s.z ?? 1) * 1.12 : prevZ + ((s.z ?? 1) - prevZ) * 0.6, s.z ?? 1], clamp);
    const push = 1 + local * 0.0006; // empuje lento para que nunca esté quieto
    const shake = s.bn && local < 9 ? (9 - local) * 2.6 : 0;
    const flash = s.bn ? interpolate(local, [0, 5], [0.65, 0], clamp) : 0;
    const phone = s.m === 'phone';
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{transform: `translate(${shake * Math.sin(local * 2.7)}px, ${shake * Math.cos(local * 3.3)}px) scale(${phone ? 1.15 : z * push})`, transformOrigin: '50% 40%',
          filter: phone ? 'blur(18px) brightness(0.45) saturate(0.6)' : 'saturate(0.9) contrast(1.06)'}}>
          {vid()}
        </AbsoluteFill>
        {/* viñeta fría para que el blanco del texto se lea */}
        {!phone && <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,10,30,.55) 0%, rgba(5,10,30,0) 26%, rgba(5,10,30,0) 70%, rgba(5,10,30,.45) 100%)'}} />}
        {flash > 0 && <AbsoluteFill style={{background: 'white', opacity: flash}} />}
      </AbsoluteFill>
    );
  }
  const enter = pop(frame, fps, s.t, 14);
  if (s.m === 'chat') {
    return (
      <div style={{position: 'absolute', left: 250, top: 290, width: 580, height: 700, borderRadius: 44, overflow: 'hidden', transform: `scale(${0.8 + 0.2 * enter}) rotate(${(1 - enter) * -4}deg)`, boxShadow: '0 30px 70px rgba(10,20,60,.25)', border: `8px solid ${K.negro}`}}>
        {vid({objectPosition: '50% 42%', transform: 'scale(1.35)', transformOrigin: '50% 42%'})}
      </div>
    );
  }
  // tarjeta vertical con cabeza y hombros (el círculo recortaba demasiado la cara)
  const w = 380, h = 470;
  return (
    <div style={{position: 'absolute', left: (1080 - w) / 2, top: 200, width: w, height: h, borderRadius: 36, overflow: 'hidden', border: `6px solid ${K.azul}`,
      transform: `scale(${0.75 + 0.25 * enter})`, transformOrigin: '50% 0%', boxShadow: '0 16px 50px rgba(31,91,255,.35)'}}>
      {vid({objectPosition: '50% 40%', transform: 'scale(1.2)', transformOrigin: '50% 38%'})}
    </div>
  );
};

// ===================== Subtítulos palabra por palabra =====================
type W = {t: number; e: number; w: string};
const words = palabras as W[];

// estilo del video de referencia 2: una palabra, minúsculas, Montserrat ExtraBold blanca con sombra difusa, fija a la altura del pecho
const Subs: React.FC = () => {
  const {frame, fps, t} = useT();
  const s = sceneAt(t);
  if (s.m === 'black1' || s.m === 'black2' || s.m === 'end' || t >= 44.64) return null;
  const i = words.findIndex((w, k) => t >= w.t && t < Math.min(words[k + 1]?.t ?? w.e + 0.3, w.e + 0.5));
  if (i < 0) return null;
  const cur = words[i];
  const txt = cur.w.toLowerCase().replace(/[.,;:!¡?¿"…]/g, '');
  const local = frame - Math.round(cur.t * fps);
  const sc = interpolate(local, [0, 2], [0.92, 1], clamp);
  const sobreBlanco = fondo(s.m) === K.blanco;
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 1450}}>
      <span style={{fontFamily: "'Montserrat', sans-serif", fontWeight: 800, fontSize: 84, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap', transform: `scale(${sc})`,
        color: sobreBlanco ? K.negro : K.blanco, textShadow: sobreBlanco ? 'none' : '0 0 16px rgba(0,0,0,.85), 0 3px 8px rgba(0,0,0,.9), 0 0 32px rgba(0,0,0,.55)'}}>{txt}</span>
    </AbsoluteFill>
  );
};

// ===================== Piezas reutilizables =====================
const Chip: React.FC<{children: React.ReactNode; at: number; x: number; y: number; r?: number; dark?: boolean}> = ({children, at, x, y, r = 0, dark}) => {
  const {frame, fps} = useT();
  const p = pop(frame, fps, at, 10);
  if (frame < at * fps) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `scale(${p}) rotate(${r + Math.sin(frame / 9) * 1.5}deg)`, transformOrigin: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 50, letterSpacing: '-0.03em',
      color: dark ? K.blanco : K.negro, background: dark ? K.negro : K.blanco, padding: '18px 30px', borderRadius: 999, display: 'flex', alignItems: 'center', gap: 16, boxShadow: '0 14px 40px rgba(0,0,0,.3)'}}>
      {children}
    </div>
  );
};
const Dot: React.FC<{c?: string; s?: number}> = ({c = K.azul, s = 22}) => <span style={{width: s, height: s, borderRadius: '50%', background: c, display: 'inline-block'}} />;
const Check: React.FC<{c?: string; s?: number}> = ({c = K.blanco, s = 40}) => (
  <svg width={s} height={s} viewBox="0 0 40 40"><path d="M8 21 L17 30 L33 11" stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Rayo: React.FC<{s?: number; c?: string}> = ({s = 60, c = K.blanco}) => (
  <svg width={s} height={s} viewBox="0 0 40 40"><path d="M23 3 L7 23 H19 L16 37 L33 15 H21 Z" fill={c} /></svg>
);
const Bubble: React.FC<{at: number; mine?: boolean; children: React.ReactNode; w?: number}> = ({at, mine, children, w = 470}) => {
  const {frame, fps} = useT();
  if (frame < at * fps) return null;
  const p = pop(frame, fps, at, 13);
  return (
    <div style={{alignSelf: mine ? 'flex-end' : 'flex-start', maxWidth: w, transform: `translateY(${(1 - p) * 40}px) scale(${0.7 + 0.3 * p})`, transformOrigin: mine ? 'right bottom' : 'left bottom', opacity: p,
      background: mine ? K.azul : K.gris, color: mine ? K.blanco : K.negro, fontFamily: FONT, fontWeight: 600, fontSize: 38, lineHeight: 1.2, letterSpacing: '-0.01em',
      padding: '22px 28px', borderRadius: 34, borderBottomRightRadius: mine ? 8 : 34, borderBottomLeftRadius: mine ? 34 : 8}}>
      {children}
    </div>
  );
};
const Typing: React.FC<{from: number; to: number}> = ({from, to}) => {
  const {frame, fps, t} = useT();
  if (t < from || t >= to) return null;
  return (
    <div style={{alignSelf: 'flex-end', background: K.azul, borderRadius: 34, padding: '26px 30px', display: 'flex', gap: 10}}>
      {[0, 1, 2].map((k) => <span key={k} style={{width: 16, height: 16, borderRadius: '50%', background: 'white', opacity: 0.4 + 0.6 * Math.max(0, Math.sin((frame - k * 4) / 4))}} />)}
    </div>
  );
};

// ===================== Escenas =====================
// 0 · gancho
const Hook: React.FC = () => {
  const {frame, fps} = useT();
  const a = pop(frame, fps, 0.05, 11);
  const b = pop(frame, fps, 0.35, 11);
  const tag = pop(frame, fps, 3.32, 9);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 250, width: '100%', textAlign: 'center', fontFamily: FONT, letterSpacing: '-0.055em', lineHeight: 0.95}}>
        <div style={{display: 'inline-block', fontWeight: 800, fontSize: 40, letterSpacing: '0.12em', color: K.blanco, background: K.negro, padding: '12px 22px', borderRadius: 10, transform: `scale(${a})`, marginBottom: 18}}>
          <Dot s={16} /> &nbsp;IA · NEGOCIOS
        </div>
        <div style={{fontWeight: 900, fontSize: 112, color: K.blanco, textShadow: '0 6px 30px rgba(0,0,0,.55)', transform: `translateY(${(1 - a) * 60}px)`, opacity: a}}>¿Por qué pierdes</div>
        <div style={{display: 'inline-block', fontWeight: 900, fontSize: 124, color: K.blanco, background: K.azul, padding: '4px 26px 16px', borderRadius: 18, marginTop: 10, transform: `scale(${b}) rotate(-2deg)`}}>clientes?</div>
      </div>
      {/* etiqueta de precio tachada en "caro" */}
      {frame >= 3.32 * fps && (
        <div style={{position: 'absolute', right: 110, top: 880, transform: `scale(${tag}) rotate(${12 + Math.sin(frame / 6) * 3}deg)`}}>
          <div style={{background: K.blanco, color: K.negro, fontFamily: FONT, fontWeight: 900, fontSize: 70, padding: '16px 34px', borderRadius: 16, letterSpacing: '-0.04em', position: 'relative'}}>
            $$$
            <svg width={220} height={120} viewBox="0 0 220 120" style={{position: 'absolute', left: -12, top: -6}}>
              <path d="M10 100 L210 14" stroke={K.azul} strokeWidth={14} strokeLinecap="round" strokeDasharray={240} strokeDashoffset={240 * (1 - interpolate(frame - 3.32 * fps, [4, 9], [0, 1], clamp))} />
            </svg>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// 1 · te tardas años en contestar
const ChatVisto: React.FC = () => {
  const {frame, fps, t} = useT();
  const pasos: [number, string][] = [[3.9, '5 min'], [4.25, '45 min'], [4.6, '3 horas'], [4.95, '1 día'], [5.2, '3 días'], [5.37, '1 AÑO']];
  let txt = ''; pasos.forEach(([a, s]) => { if (t >= a) txt = s; });
  const ano = t >= 5.37;
  const p = pop(frame, fps, 5.37, 8);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 120, right: 120, top: 1030, display: 'flex', flexDirection: 'column', gap: 18}}>
        <Bubble at={3.75}>Hola! ¿Cuánto cuesta? Me interesa</Bubble>
        {t >= 3.9 && (
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 32, color: K.grisTxt, display: 'flex', alignItems: 'center', gap: 10, marginLeft: 10}}>
            <Check c={K.grisTxt} s={32} /> Visto · sin respuesta
          </div>
        )}
      </div>
      {txt && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1250, textAlign: 'center'}}>
          <span style={{display: 'inline-flex', alignItems: 'center', gap: 18, fontFamily: FONT, fontWeight: 900, letterSpacing: '-0.04em', fontSize: ano ? 92 : 64, color: K.blanco,
            background: ano ? K.azul : K.negro, padding: '16px 36px', borderRadius: 999, transform: ano ? `scale(${0.6 + 0.4 * p}) rotate(${-3 * p}deg)` : undefined}}>
            <Reloj s={ano ? 76 : 54} /> {txt}
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};
const Reloj: React.FC<{s?: number}> = ({s = 60}) => {
  const {frame} = useT();
  return (
    <svg width={s} height={s} viewBox="0 0 40 40">
      <circle cx={20} cy={20} r={16} stroke="white" strokeWidth={4} fill="none" />
      <line x1={20} y1={20} x2={20 + 10 * Math.sin(frame / 2)} y2={20 - 10 * Math.cos(frame / 2)} stroke="white" strokeWidth={4} strokeLinecap="round" />
      <line x1={20} y1={20} x2={20 + 6 * Math.sin(frame / 24)} y2={20 - 6 * Math.cos(frame / 24)} stroke="white" strokeWidth={4} strokeLinecap="round" />
    </svg>
  );
};

// 2 · dato cañón
const DatoSello: React.FC = () => {
  const {frame, fps} = useT();
  const a = pop(frame, fps, 7.12, 9);
  return (
    <div style={{position: 'absolute', left: 300, top: 400, transform: `scale(${a}) rotate(-6deg)`, fontFamily: FONT, fontWeight: 900, fontSize: 62, letterSpacing: '-0.03em', color: K.negro, background: K.blanco,
      padding: '14px 28px', borderRadius: 14, border: `6px solid ${K.azul}`, display: 'flex', alignItems: 'center', gap: 14}}>
      <Dot /> DATO REAL
    </div>
  );
};

// 3 · 8 de cada 10
const Persona: React.FC<{on: boolean; p: number}> = ({on, p}) => (
  <svg width={130} height={170} viewBox="0 0 130 170" style={{transform: `scale(${on ? 1 + 0.15 * Math.sin(p * Math.PI) : 1})`}}>
    <circle cx={65} cy={42} r={32} fill={on ? K.azul : '#D5D9E2'} />
    <path d="M10 165 C10 105 120 105 120 165 Z" fill={on ? K.azul : '#D5D9E2'} />
  </svg>
);
const OchoDeDiez: React.FC = () => {
  const {frame, fps, t} = useT();
  const n = Math.floor(interpolate(t, [9.0, 9.65], [0, 8], clamp));
  const big = pop(frame, fps, 9.43, 10);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 690, left: 90, right: 90, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '24px 40px'}}>
        {Array.from({length: 10}).map((_, k) => {
          const on = k < n;
          const p = on ? interpolate(t - (9.0 + k * 0.08), [0, 0.2], [0, 1], clamp) : 0;
          return <Persona key={k} on={on} p={p} />;
        })}
      </div>
      <div style={{position: 'absolute', top: 1040, width: '100%', textAlign: 'center', fontFamily: FONT, fontWeight: 900, letterSpacing: '-0.06em', transform: `scale(${big})`}}>
        <span style={{fontSize: 250, color: K.azul}}>8</span><span style={{fontSize: 150, color: K.negro}}> de 10</span>
        <div style={{fontSize: 52, color: K.negro, letterSpacing: '-0.03em', marginTop: -10}}>personas que te escriben</div>
      </div>
    </AbsoluteFill>
  );
};

// 4 · Instagram / WhatsApp: notificaciones que se apilan
const Noti: React.FC<{at: number; app: string; msg: string; i: number}> = ({at, app, msg, i}) => {
  const {frame, fps} = useT();
  if (frame < at * fps) return null;
  const p = pop(frame, fps, at, 13);
  return (
    <div style={{position: 'absolute', left: 80, right: 80, top: 700 + i * 175, transform: `translateY(${(1 - p) * -120}px)`, opacity: p, background: 'rgba(245,246,250,.97)', borderRadius: 36,
      padding: '24px 28px', display: 'flex', gap: 24, alignItems: 'center', boxShadow: '0 18px 40px rgba(10,20,60,.16)', border: '2px solid #E1E4EC'}}>
      <div style={{width: 92, height: 92, borderRadius: 24, background: i % 2 ? K.negro : K.azul, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
        <svg width={54} height={54} viewBox="0 0 40 40"><path d="M6 8 H34 V27 H17 L9 34 V27 H6 Z" fill="white" /></svg>
      </div>
      <div style={{fontFamily: FONT, flex: 1}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 34, color: K.negro}}><span>{app}</span><span style={{fontWeight: 500, color: K.grisTxt, fontSize: 28}}>ahora</span></div>
        <div style={{fontWeight: 500, fontSize: 34, color: '#333', marginTop: 4}}>{msg}</div>
      </div>
    </div>
  );
};
const Notis: React.FC = () => (
  <AbsoluteFill>
    <Noti at={10.96} i={0} app="Instagram" msg="¿Tienes disponible para hoy?" />
    <Noti at={11.3} i={1} app="WhatsApp" msg="Hola, ¿me pasas precios?" />
    <Noti at={11.59} i={2} app="WhatsApp" msg="Quiero agendar, ¿cómo le hago?" />
    <Noti at={11.95} i={3} app="Instagram" msg="Info porfa" />
  </AbsoluteFill>
);

// 5 · carrera: gana el primero que contesta
const Carrera: React.FC = () => {
  const {frame, fps, t} = useT();
  const filas = [
    {n: 'Negocio A', fin: 10, label: '10 seg', gana: true},
    {n: 'Negocio B', fin: 2.2, label: '2 horas'},
    {n: 'Tú', fin: 1.1, label: '1 día...'},
  ];
  const prog = interpolate(t, [12.55, 13.3], [0, 1], clamp);
  const sello = pop(frame, fps, 13.35, 8);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 720, left: 80, right: 80, display: 'flex', flexDirection: 'column', gap: 46, fontFamily: FONT}}>
        {filas.map((f, k) => (
          <div key={k}>
            <div style={{display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: 46, letterSpacing: '-0.03em', color: K.negro, marginBottom: 10}}>
              <span>{f.n}</span><span style={{color: f.gana ? K.azul : K.grisTxt}}>{f.label}</span>
            </div>
            <div style={{height: 54, borderRadius: 999, background: K.gris, overflow: 'hidden'}}>
              <div style={{height: '100%', width: `${100 * Math.min(1, prog * f.fin / 10 * (f.gana ? 1 : 1))}%`, background: f.gana ? K.azul : '#B9BFCC', borderRadius: 999}} />
            </div>
          </div>
        ))}
      </div>
      {frame >= 13.35 * fps && (
        <div style={{position: 'absolute', top: 1260, width: '100%', textAlign: 'center'}}>
          <span style={{display: 'inline-flex', alignItems: 'center', gap: 16, fontFamily: FONT, fontWeight: 900, fontSize: 84, letterSpacing: '-0.04em', color: K.blanco, background: K.negro, padding: '18px 40px', borderRadius: 20, transform: `scale(${sello}) rotate(-4deg)`}}>
            <Check s={70} c={K.azulClaro} /> VENDIDO
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};

// 6 · no al mejor, ni al más barato: al más rápido
const Tachado: React.FC<{at: number; text: string; tacha: number}> = ({at, text, tacha}) => {
  const {frame, fps, t} = useT();
  if (t < at) return null;
  const p = pop(frame, fps, at, 12);
  const x = interpolate(t, [tacha, tacha + 0.18], [0, 1], clamp);
  return (
    <div style={{position: 'relative', display: 'inline-block', fontFamily: FONT, fontWeight: 900, fontSize: 118, letterSpacing: '-0.055em', color: x > 0 ? '#5B5F6B' : K.blanco, transform: `scale(${p})`}}>
      {text}
      <div style={{position: 'absolute', left: -14, top: '54%', height: 16, width: `${(100 + 6) * x}%`, background: K.azul, borderRadius: 8, transform: 'rotate(-3deg)'}} />
    </div>
  );
};
const MasRapido: React.FC = () => {
  const {frame, fps, t} = useT();
  const p = pop(frame, fps, 15.97, 8);
  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      <div style={{position: 'absolute', top: 700, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20}}>
        <Tachado at={14.04} text="el mejor" tacha={14.6} />
        <Tachado at={14.71} text="el más barato" tacha={15.55} />
        {t >= 15.84 && (
          <div style={{marginTop: 40, display: 'flex', alignItems: 'center', gap: 20, fontFamily: FONT, fontWeight: 900, fontSize: 112, letterSpacing: '-0.06em', color: K.blanco, background: K.azul, whiteSpace: 'nowrap',
            padding: '10px 40px 22px', borderRadius: 26, transform: `scale(${0.4 + 0.6 * p}) rotate(${-3 * p}deg)`, boxShadow: `0 0 ${60 + 20 * Math.sin(frame / 4)}px rgba(31,91,255,.75)`}}>
            <Rayo s={100} /> el más rápido
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// 7 · chambeando / en junta / cenando
const IconoMaletin = () => <svg width={52} height={52} viewBox="0 0 40 40"><rect x={4} y={12} width={32} height={22} rx={4} fill={K.azul} /><rect x={14} y={6} width={12} height={8} rx={2} stroke={K.azul} strokeWidth={4} fill="none" /></svg>;
const IconoCal = () => <svg width={52} height={52} viewBox="0 0 40 40"><rect x={5} y={8} width={30} height={27} rx={4} fill={K.azul} /><rect x={5} y={8} width={30} height={8} fill={K.negro} /><rect x={11} y={4} width={4} height={8} fill={K.negro} /><rect x={25} y={4} width={4} height={8} fill={K.negro} /></svg>;
const IconoCena = () => <svg width={52} height={52} viewBox="0 0 40 40"><circle cx={20} cy={21} r={13} fill={K.azul} /><circle cx={20} cy={21} r={7} fill="white" /><rect x={2} y={8} width={3} height={26} rx={1.5} fill={K.negro} /><rect x={35} y={8} width={3} height={26} rx={1.5} fill={K.negro} /></svg>;
const Ocupado: React.FC = () => (
  <AbsoluteFill>
    <Chip at={17.64} x={60} y={430} r={-5}><IconoMaletin /> chambeando</Chip>
    <Chip at={18.44} x={560} y={540} r={4}><IconoCal /> en junta</Chip>
    <Chip at={19.06} x={140} y={650} r={-3}><IconoCena /> cenando</Chip>
  </AbsoluteFill>
);

// 8 · tú vs tu competencia
const Cronometro: React.FC = () => {
  const {t} = useT();
  const secs = interpolate(t, [22.3, 23.4], [0, 7200], clamp);
  const hh = Math.floor(secs / 3600), mm = Math.floor((secs % 3600) / 60), ss = Math.floor(secs % 60);
  const z = (n: number) => String(n).padStart(2, '0');
  return <>{`${z(hh)}:${z(mm)}:${z(ss)}`}</>;
};
const Duelo: React.FC = () => {
  const {frame, fps, t} = useT();
  const a = pop(frame, fps, 21.7, 13);
  const b = pop(frame, fps, 23.56, 13);
  const sello = pop(frame, fps, 25.23, 8);
  const perdido = t >= 25.5;
  const card: React.CSSProperties = {position: 'absolute', left: 70, right: 70, borderRadius: 40, padding: '30px 38px', fontFamily: FONT};
  return (
    <AbsoluteFill>
      <div style={{...card, top: 680, height: 300, background: K.gris, transform: `translateX(${(1 - a) * -900}px)`}}>
        <div style={{fontWeight: 900, fontSize: 44, letterSpacing: '0.08em', color: K.grisTxt}}>TÚ</div>
        <div style={{fontWeight: 900, fontSize: 120, letterSpacing: '-0.05em', color: perdido ? '#A9AEBA' : K.negro, fontVariantNumeric: 'tabular-nums', textDecoration: perdido ? 'line-through' : 'none', textDecorationColor: K.azul, textDecorationThickness: 12}}>
          <Cronometro />
        </div>
        <div style={{fontWeight: 600, fontSize: 36, color: K.grisTxt}}>{perdido ? 'cliente perdido' : 'sin contestar...'}</div>
      </div>
      {t >= 23.56 && (
        <div style={{...card, top: 1010, height: 370, background: K.negro, transform: `translateX(${(1 - b) * 900}px)`}}>
          <div style={{fontWeight: 900, fontSize: 44, letterSpacing: '0.08em', color: K.azulClaro}}>TU COMPETENCIA</div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 14, marginTop: 22}}>
            <Bubble at={24.0} mine w={620}>Te mando catálogo y precios</Bubble>
            <Bubble at={24.57} mine w={620}>¿Te aparto para mañana?</Bubble>
          </div>
        </div>
      )}
      {t >= 25.23 && (
        <div style={{position: 'absolute', top: 1300, right: 50, transform: `scale(${sello}) rotate(${-10 + 4 * (1 - sello)}deg)`, fontFamily: FONT, fontWeight: 900, fontSize: 62, color: K.blanco,
          background: K.azul, padding: '16px 30px', borderRadius: 18, display: 'flex', alignItems: 'center', gap: 12, boxShadow: '0 14px 40px rgba(31,91,255,.6)'}}>
          <Check s={56} /> VENTA CERRADA
        </div>
      )}
    </AbsoluteFill>
  );
};

// 9 · para eso sirve la IA
const IA: React.FC = () => {
  const {frame, fps, t} = useT();
  const intro = pop(frame, fps, 26.25, 12);
  const big = pop(frame, fps, 26.89, 9);
  const full = 'inteligencia artificial';
  const n = Math.floor(interpolate(t, [26.95, 28.0], [0, full.length], clamp));
  const real = pop(frame, fps, 28.67, 9);
  const glow = 50 + 25 * Math.sin(frame / 5);
  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      {/* cuadrícula sutil de fondo, tono tech */}
      <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(31,91,255,.13) 2px, transparent 2px), linear-gradient(90deg, rgba(31,91,255,.13) 2px, transparent 2px)', backgroundSize: '90px 90px',
        backgroundPosition: `0 ${frame * 1.5}px`, maskImage: 'radial-gradient(circle at 50% 55%, black 20%, transparent 70%)', WebkitMaskImage: 'radial-gradient(circle at 50% 55%, black 20%, transparent 70%)'}} />
      <div style={{position: 'absolute', top: 680, textAlign: 'center', fontFamily: FONT, letterSpacing: '-0.05em'}}>
        <div style={{fontWeight: 800, fontSize: 66, color: K.blanco, opacity: intro, transform: `translateY(${(1 - intro) * 30}px)`}}>para eso sirve la</div>
        {t >= 26.89 && <div style={{fontWeight: 900, fontSize: 400, lineHeight: 1, color: K.azul, transform: `scale(${0.5 + 0.5 * big})`, textShadow: `0 0 ${glow}px rgba(31,91,255,.9)`}}>IA</div>}
        {t >= 26.95 && <div style={{fontWeight: 700, fontSize: 64, color: K.blanco, fontFamily: "'Inter', monospace"}}>{full.slice(0, n)}<span style={{opacity: Math.floor(frame / 6) % 2 ? 1 : 0, color: K.azulClaro}}>_</span></div>}
        {t >= 28.39 && (
          <div style={{marginTop: 34, fontWeight: 900, fontSize: 86, color: K.blanco, display: 'flex', gap: 22, justifyContent: 'center', alignItems: 'center'}}>
            en un negocio
            {t >= 28.67 && <span style={{background: K.blanco, color: K.negro, padding: '2px 24px 12px', borderRadius: 14, transform: `scale(${real}) rotate(-3deg)`, display: 'inline-block'}}>real</span>}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// 11 · asistente con IA contestando en 10 segundos y agendando
const Celular: React.FC = () => {
  const {frame, fps, t} = useT();
  const enter = pop(frame, fps, 30.55, 14);
  const cal = pop(frame, fps, 34.55, 10);
  const fast = pop(frame, fps, 33.2, 9);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 160, top: 290, width: 760, height: 1110, borderRadius: 80, background: K.negro, padding: 18, transform: `translateY(${(1 - enter) * 1400}px) rotate(${(1 - enter) * 8}deg)`,
        boxShadow: '0 40px 120px rgba(31,91,255,.45)'}}>
        <div style={{width: '100%', height: '100%', borderRadius: 64, background: K.blanco, overflow: 'hidden', position: 'relative', fontFamily: FONT}}>
          <div style={{height: 160, background: '#F4F5F8', display: 'flex', alignItems: 'center', gap: 22, padding: '40px 36px 0', borderBottom: '2px solid #E4E6EC'}}>
            <div style={{width: 82, height: 82, borderRadius: '50%', background: K.azul, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, color: 'white', fontSize: 36}}>IA</div>
            <div>
              <div style={{fontWeight: 800, fontSize: 38, color: K.negro}}>Asistente del negocio</div>
              <div style={{fontWeight: 600, fontSize: 28, color: K.azul, display: 'flex', alignItems: 'center', gap: 8}}><Dot s={14} /> en línea 24/7</div>
            </div>
          </div>
          <div style={{padding: 30, display: 'flex', flexDirection: 'column', gap: 18}}>
            <Bubble at={30.75}>Hola! ¿Tienen cita para mañana?</Bubble>
            <Typing from={31.3} to={32.0} />
            <Bubble at={32.0} mine>¡Claro! Tengo 10:00 am o 4:00 pm. ¿Cuál te queda?</Bubble>
            <Bubble at={33.8}>4 pm porfa</Bubble>
          </div>
          {t >= 34.55 && (
            <div style={{position: 'absolute', left: 30, right: 30, bottom: 40, background: K.negro, color: 'white', borderRadius: 34, padding: '28px 32px', display: 'flex', alignItems: 'center', gap: 24,
              transform: `scale(${cal})`, transformOrigin: 'bottom center'}}>
              <div style={{width: 96, height: 96, borderRadius: 22, background: K.azul, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Check s={64} /></div>
              <div><div style={{fontWeight: 900, fontSize: 42}}>Cita agendada</div><div style={{fontWeight: 600, fontSize: 32, color: '#BFC6D6'}}>Mañana · 4:00 pm</div></div>
            </div>
          )}
        </div>
      </div>
      {t >= 33.2 && (
        <div style={{position: 'absolute', right: 40, top: 860, transform: `scale(${fast}) rotate(8deg)`, background: K.azul, color: 'white', fontFamily: FONT, fontWeight: 900, fontSize: 50, letterSpacing: '-0.03em',
          padding: '16px 28px', borderRadius: 999, display: 'flex', alignItems: 'center', gap: 10, boxShadow: '0 14px 40px rgba(0,0,0,.4)'}}>
          <Rayo s={52} /> 10 seg
        </div>
      )}
    </AbsoluteFill>
  );
};

// 12 · mientras tú haces tu vida
const ModoVida: React.FC = () => {
  const {frame, fps, t} = useT();
  const a = pop(frame, fps, 35.4, 11);
  const on = interpolate(t, [35.85, 36.0], [0, 1], clamp);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1230, display: 'flex', justifyContent: 'center'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 26, background: K.blanco, borderRadius: 999, padding: '20px 26px 20px 40px', transform: `scale(${a})`, fontFamily: FONT, fontWeight: 900, fontSize: 54, letterSpacing: '-0.03em', color: K.negro, boxShadow: '0 16px 40px rgba(0,0,0,.35)'}}>
        modo vida
        <div style={{width: 150, height: 84, borderRadius: 999, background: on > 0.5 ? K.azul : '#C9CDD6', position: 'relative'}}>
          <div style={{position: 'absolute', top: 8, left: 8 + 66 * on, width: 68, height: 68, borderRadius: '50%', background: 'white'}} />
        </div>
        <span style={{color: on > 0.5 ? K.azul : K.grisTxt}}>{on > 0.5 ? 'ON' : 'OFF'}</span>
      </div>
    </div>
  );
};

// 13 · encuesta: ¿cuánto te tardas?
const Encuesta: React.FC = () => {
  const {frame, fps, t} = useT();
  const a = pop(frame, fps, 37.03, 12);
  const ops: [number, string, string][] = [[37.39, 'A', 'menos de 5 min'], [37.77, 'B', 'como 1 hora'], [38.21, 'C', 'lo dejo en visto']];
  if (t >= 39.63) {
    const c = pop(frame, fps, 39.63, 9);
    return (
      <div style={{position: 'absolute', left: 0, right: 0, top: 430, display: 'flex', justifyContent: 'center'}}>
        <div style={{transform: `scale(${c}) rotate(-3deg)`, background: K.azul, color: 'white', fontFamily: FONT, fontWeight: 900, fontSize: 64, letterSpacing: '-0.04em', padding: '22px 40px', borderRadius: 26, display: 'flex', alignItems: 'center', gap: 20}}>
          comenta A, B o C
          <svg width={60} height={60} viewBox="0 0 40 40" style={{transform: `translateY(${Math.sin(frame / 4) * 5}px)`}}><path d="M20 5 V33 M8 22 L20 34 L32 22" stroke="white" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      </div>
    );
  }
  return (
    <div style={{position: 'absolute', left: 130, right: 130, top: 1075, background: K.blanco, borderRadius: 36, padding: '26px 30px', transform: `scale(${a})`, fontFamily: FONT, boxShadow: '0 20px 60px rgba(0,0,0,.35)'}}>
      <div style={{fontWeight: 900, fontSize: 44, letterSpacing: '-0.035em', color: K.negro, marginBottom: 10}}>¿Cuánto te tardas en contestar?</div>
      {ops.map(([at, l, txt]) => t >= at && (
        <div key={l} style={{display: 'flex', alignItems: 'center', gap: 20, background: K.gris, borderRadius: 20, padding: '10px 18px', marginTop: 10, fontWeight: 700, fontSize: 36, color: K.negro, transform: `scale(${pop(frame, fps, at, 12)})`, transformOrigin: 'left center'}}>
          <span style={{width: 58, height: 58, borderRadius: 16, background: l === 'C' ? K.negro : K.azul, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900}}>{l}</span>{txt}
        </div>
      ))}
    </div>
  );
};

// 14 · CTA: burbuja + botón seguir
const Seguir: React.FC = () => {
  const {frame, fps, t} = useT();
  const ia = pop(frame, fps, 42.52, 11);
  const b = pop(frame, fps, 44.64, 10);
  const click = 45.2;
  const pressed = t >= click;
  const cursorIn = interpolate(t, [44.85, click], [0, 1], clamp);
  const tap = t >= click && t < click + 0.12 ? 0.9 : 1;
  return (
    <AbsoluteFill>
      {t >= 42.52 && t < 44.64 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1230, display: 'flex', justifyContent: 'center'}}>
          <div style={{transform: `scale(${ia}) rotate(2deg)`, background: K.negro, color: 'white', fontFamily: FONT, fontWeight: 900, fontSize: 58, padding: '18px 36px', borderRadius: 999, display: 'flex', alignItems: 'center', gap: 16, border: `4px solid ${K.azul}`}}>
            <Rayo s={56} c={K.azulClaro} /> IA aplicada a tu negocio
          </div>
        </div>
      )}
      {t >= 44.64 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1290, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
          {/* burbuja tipo mensaje */}
          <div style={{transform: `scale(${b}) rotate(-3deg)`, position: 'relative', fontFamily: FONT, fontWeight: 900, fontSize: 100, letterSpacing: '-0.06em', color: 'white', background: K.azul, padding: '2px 44px 18px', borderRadius: 60, boxShadow: '0 16px 50px rgba(31,91,255,.55)'}}>
            sígueme
            <svg width={60} height={50} viewBox="0 0 60 50" style={{position: 'absolute', left: 20, bottom: -26}}><path d="M0 50 C18 40 24 24 22 0 L52 0 C50 24 36 44 0 50 Z" fill={K.azul} /></svg>
          </div>
          <div style={{position: 'relative', transform: `scale(${pop(frame, fps, 44.8, 11) * tap})`, fontFamily: FONT, fontWeight: 800, fontSize: 52, color: pressed ? K.negro : 'white', background: pressed ? K.blanco : K.negro,
            border: `4px solid ${pressed ? K.blanco : K.azul}`, padding: '18px 56px', borderRadius: 22, display: 'flex', alignItems: 'center', gap: 14}}>
            {pressed ? <><Check s={46} c={K.azul} /> Siguiendo</> : 'Seguir'}
            <svg width={80} height={90} viewBox="0 0 40 46" style={{position: 'absolute', right: -50 + (1 - cursorIn) * 200, bottom: -60 + (1 - cursorIn) * 160, opacity: cursorIn > 0 ? 1 : 0}}>
              <path d="M6 4 L6 36 L14 29 L20 42 L26 39 L20 27 L31 27 Z" fill="white" stroke={K.negro} strokeWidth={3} strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// cierre negro tras el video
const Cierre: React.FC = () => {
  const {frame, fps} = useT();
  const a = pop(frame, fps, DUR_VIDEO, 11);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', fontFamily: FONT}}>
      <div style={{transform: `scale(${a})`, textAlign: 'center'}}>
        <div style={{fontWeight: 900, fontSize: 130, letterSpacing: '-0.06em', color: 'white', lineHeight: 1}}>nos vemos</div>
        <div style={{display: 'inline-block', fontWeight: 900, fontSize: 150, letterSpacing: '-0.06em', color: 'white', background: K.azul, padding: '0 36px 20px', borderRadius: 26, marginTop: 14, transform: 'rotate(-3deg)'}}>mañana</div>
      </div>
    </AbsoluteFill>
  );
};

// barra de progreso arriba (retención)
const Progreso: React.FC = () => {
  const {t} = useT();
  return <div style={{position: 'absolute', left: 0, top: 0, height: 12, width: `${(100 * t) / DUR_TOTAL}%`, background: K.azul, boxShadow: '0 0 20px rgba(31,91,255,.8)'}} />;
};

// transición: barrido azul rápido en cada cambio de fondo
const Barrido: React.FC = () => {
  const {frame, fps, t} = useT();
  const s = sceneAt(t);
  const prev = s.i > 0 ? S[s.i - 1] : null;
  if (!prev || prev.m === s.m) return null;
  const local = frame - Math.round(s.t * fps);
  if (local > 6) return null;
  const x = interpolate(local, [0, 6], [0, 1300], clamp);
  return <div style={{position: 'absolute', top: -200, bottom: -200, left: x - 400, width: 260, background: K.azul, transform: 'skewX(-14deg)', opacity: 0.95}} />;
};

// ===================== Sonidos =====================
const SFX: [number, string, number][] = [
  [0.05, 'whoosh', 0.35], [0.35, 'pop', 0.5], [3.32, 'pop', 0.45], [3.45, 'scratch', 0.35],
  [3.68, 'whoosh', 0.35], [3.75, 'pop', 0.4], [3.9, 'tictac', 0.45], [5.37, 'alarma', 0.35],
  [6.6, 'whoosh', 0.3], [7.12, 'pop', 0.45], [8.53, 'golpe', 0.7], [8.53, 'whoosh', 0.3],
  [8.93, 'whoosh', 0.35], ...[0, 1, 2, 3, 4, 5, 6, 7].map((k): [number, string, number] => [9.0 + k * 0.08, 'tecla', 0.35]), [9.43, 'pop', 0.5],
  [10.9, 'whoosh', 0.3], [10.96, 'ding', 0.35], [11.3, 'ding', 0.3], [11.59, 'ding', 0.3], [11.95, 'ding', 0.3],
  [12.5, 'whoosh', 0.3], [13.35, 'kaching', 0.55],
  [13.95, 'golpe', 0.5], [14.04, 'pop', 0.4], [14.6, 'scratch', 0.35], [14.71, 'pop', 0.4], [15.55, 'scratch', 0.35], [15.84, 'golpe', 0.7], [15.84, 'whoosh', 0.35],
  [16.62, 'whoosh', 0.3], [17.64, 'boing', 0.4], [18.44, 'boing', 0.4], [19.06, 'boing', 0.4], [19.93, 'golpe', 0.7],
  [21.62, 'whoosh', 0.35], [22.3, 'tictac', 0.45], [23.56, 'whoosh', 0.3], [24.0, 'pop', 0.35], [24.57, 'pop', 0.35], [25.23, 'kaching', 0.55], [25.55, 'trombon', 0.4],
  [26.22, 'whoosh', 0.35], [26.89, 'golpe', 0.6], ...Array.from({length: 12}).map((_, k): [number, string, number] => [26.95 + k * 0.088, 'tecla', 0.3]), [28.67, 'pop', 0.5],
  [29.4, 'whoosh', 0.3], 
  [30.55, 'whoosh', 0.4], [30.75, 'pop', 0.35], [32.0, 'ding', 0.35], [33.2, 'pop', 0.5], [33.8, 'pop', 0.35], [34.55, 'kaching', 0.45],
  [35.4, 'pop', 0.4], [35.85, 'tecla', 0.5], [35.9, 'ding', 0.3],
  [36.5, 'whoosh', 0.25], [37.03, 'pop', 0.45], [37.39, 'tecla', 0.4], [37.77, 'tecla', 0.4], [38.21, 'tecla', 0.4], [39.63, 'boing', 0.45],
  [42.52, 'pop', 0.4], [44.64, 'pop', 0.5], [45.2, 'camara', 0.55], [45.25, 'ding', 0.35], [DUR_VIDEO, 'whoosh', 0.3],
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

export const Tech01: React.FC = () => {
  const {t} = useT();
  const s = sceneAt(t);
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: fondo(s.m)}}>
      <Sequence durationInFrames={Math.round(DUR_VIDEO * fps)}><VideoLayer /></Sequence>
      <En a={0} b={3.68}><Hook /></En>
      <En a={3.68} b={6.6}><ChatVisto /></En>
      <En a={7.12} b={8.53}><DatoSello /></En>
      <En a={8.93} b={10.9}><OchoDeDiez /></En>
      <En a={10.9} b={12.5}><Notis /></En>
      <En a={12.5} b={13.95}><Carrera /></En>
      <En a={13.95} b={16.62}><MasRapido /></En>
      <En a={16.62} b={19.93}><Ocupado /></En>
      <En a={21.62} b={26.22}><Duelo /></En>
      <En a={26.22} b={29.4}><IA /></En>
      <En a={30.55} b={34.94}><Celular /></En>
      <En a={34.94} b={36.5}><ModoVida /></En>
      <En a={37.03} b={40.2}><Encuesta /></En>
      <En a={42.52} b={DUR_VIDEO}><Seguir /></En>
      <En a={DUR_VIDEO} b={DUR_TOTAL}><Cierre /></En>
      <Subs />
      <Barrido />
      <Progreso />
      <Sonidos />
    </AbsoluteFill>
  );
};
