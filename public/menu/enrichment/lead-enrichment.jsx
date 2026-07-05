/* Lead enrichment loop — Andoxa design system.
   Reads Stage/timeline globals from animations.jsx (load first). */

const { Stage, useTime, Easing, interpolate, clamp } = window;

const T = {
  accent: '#0052D9',
  accentInt: '#1A66E0',
  accentWash: '#EDF3FF',
  accentTint: '#D6E4FF',
  page: '#FAFAF8',
  white: '#FFFFFF',
  n200: '#EAECEF',
  n300: '#DDE0E5',
  n400: '#C2C7CE',
  n500: '#9BA1AB',
  n600: '#6C727C',
  n700: '#4A4F58',
  n900: '#1A1D23',
  warmActive: '#F1F0EC',
  rowDivider: '#F1F1F0',
  fitHighText: '#1B7A43',
  fitHighFill: '#E6F4EA',
  fitHighDot: '#22A55A',
  sans: "'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  mono: "'Geist Mono', ui-monospace, 'SF Mono', Menlo, monospace",
};

const ANDOXA_MARK = 'uploads/logo_mark%201.png';

const LEADS = [
  { logo: 'uploads/pasted-1783172887700-0.png', logoRadius: 9,  name: 'Canva',  domain: 'canva.com',  email: 'melanie@canva.com', phone: '+61 2 8188 8000',  fit: 91 },
  { logo: 'uploads/pasted-1783172900323-0.png', logoRadius: 9,  name: 'Notion', domain: 'notion.so',  email: 'ivan@notion.so',    phone: '+1 415 555 0134',  fit: 87 },
  { logo: 'uploads/apollopng.png',              logoRadius: 9,  name: 'Apollo', domain: 'apollo.io',  email: 'tim@apollo.io',     phone: '+1 415 555 0198',  fit: 84 },
  { logo: 'uploads/logo_mark%201.png',          logoRadius: 9,  name: 'Andoxa', domain: 'andoxa.com', email: 'sebastian@andoxa.com', phone: '+33 6 19 44 72 68', fit: 82 },
];

function ramp(t, a, b, ease) {
  const p = clamp((t - a) / Math.max(0.0001, b - a), 0, 1);
  return ease ? ease(p) : p;
}

// Fade + rise per character
function CharReveal({ text, t0, time, per = 0.02, style }) {
  return (
    <span style={{ display: 'inline-block', whiteSpace: 'nowrap', ...style }}>
      {text.split('').map((c, i) => {
        const p = ramp(time, t0 + i * per, t0 + i * per + 0.22, Easing.easeOutCubic);
        return (
          <span key={i} style={{
            display: 'inline-block',
            opacity: p,
            transform: `translateY(${(1 - p) * 7}px)`,
          }}>{c === ' ' ? '\u00A0' : c}</span>
        );
      })}
    </span>
  );
}

function Placeholder({ width, time, fadeAt }) {
  const o = 1 - ramp(time, fadeAt, fadeAt + 0.25);
  const shift = ((time * 90) % (width + 120)) - 60;
  return (
    <div style={{
      width, height: 11, borderRadius: 999, opacity: o * 0.9,
      background: `linear-gradient(90deg, ${T.n200} 0%, #F4F5F7 50%, ${T.n200} 100%)`,
      backgroundSize: '160px 100%',
      backgroundPosition: `${shift}px 0`,
      backgroundRepeat: 'repeat-x',
    }} />
  );
}

function CheckBadge({ time, t0, size = 21 }) {
  const p = ramp(time, t0, t0 + 0.38, Easing.easeOutBack);
  // pulse at finale
  return (
    <span style={{
      width: size, height: size, borderRadius: 999, background: T.accentInt,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      color: '#fff', fontSize: size * 0.62, fontWeight: 700, lineHeight: 1,
      transform: `scale(${p})`, opacity: Math.min(1, p * 2),
      flex: 'none',
    }}>✓</span>
  );
}

function FitBadge({ fit, time, t0 }) {
  const p = ramp(time, t0, t0 + 0.4, Easing.easeOutBack);
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 7,
      background: T.fitHighFill, color: T.fitHighText,
      borderRadius: 6, padding: '5px 10px',
      fontSize: 15, fontWeight: 600, fontVariantNumeric: 'tabular-nums',
      transform: `scale(${p})`, opacity: Math.min(1, p * 2),
    }}>
      <span style={{ width: 8, height: 8, borderRadius: 999, background: T.fitHighDot, flex: 'none' }} />
      {fit}
    </span>
  );
}

const COLS = { contact: 0, email: 380, phone: 800, fit: 1046 };
const ROW_H = 118;

function Row({ lead, start, time, width }) {
  const washIn = ramp(time, start, start + 0.3);
  const washOut = 1 - ramp(time, start + 1.55, start + 2.05);
  const wash = washIn * washOut;
  // scan sweep
  const sp = ramp(time, start + 0.02, start + 0.62, Easing.easeInOutCubic);
  const scanO = ramp(time, start, start + 0.15) * (1 - ramp(time, start + 0.5, start + 0.65));

  const tEmail = start + 0.42;
  const emailDone = tEmail + lead.email.length * 0.018 + 0.12;
  const tPhone = start + 0.95;
  const tFit = start + 1.42;

  return (
    <div style={{
      position: 'relative', height: ROW_H, display: 'flex', alignItems: 'center',
      borderBottom: `1px solid ${T.rowDivider}`,
    }}>
      {/* active wash */}
      <div style={{
        position: 'absolute', inset: '6px -16px', borderRadius: 10,
        background: T.accentWash, opacity: wash * 0.75, pointerEvents: 'none',
      }} />
      {/* scan sweep */}
      <div style={{
        position: 'absolute', top: 6, bottom: 6, width: 150,
        left: sp * (width + 60) - 90,
        background: `linear-gradient(90deg, rgba(214,228,255,0), ${T.accentTint}, rgba(214,228,255,0))`,
        opacity: scanO * 0.9, pointerEvents: 'none',
      }} />

      {/* contact */}
      <div style={{ position: 'absolute', left: COLS.contact, display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{
          width: 46, height: 46, borderRadius: 11, background: T.white,
          border: `1px solid ${T.n200}`, overflow: 'hidden',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none',
        }}>
          <img src={lead.logo} alt={lead.name} style={{ width: 34, height: 34, objectFit: 'contain', borderRadius: lead.logoRadius }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ fontSize: 20, fontWeight: 600, color: T.n900, letterSpacing: '-0.01em' }}>{lead.name}</div>
          <div style={{ fontSize: 14.5, color: T.n500 }}>{lead.domain}</div>
        </div>
      </div>

      {/* email */}
      <div style={{ position: 'absolute', left: COLS.email, display: 'flex', alignItems: 'center', gap: 11, height: 30 }}>
        <div style={{ position: 'absolute', left: 0 }}>
          <Placeholder width={190} time={time} fadeAt={tEmail - 0.12} />
        </div>
        <CharReveal text={lead.email} t0={tEmail} time={time}
          style={{ fontSize: 18.5, color: T.n900, letterSpacing: '-0.005em' }} />
        <CheckBadge time={time} t0={emailDone} />
      </div>

      {/* phone */}
      <div style={{ position: 'absolute', left: COLS.phone, display: 'flex', alignItems: 'center', height: 30 }}>
        <div style={{ position: 'absolute', left: 0 }}>
          <Placeholder width={140} time={time} fadeAt={tPhone - 0.12} />
        </div>
        <CharReveal text={lead.phone} t0={tPhone} time={time} per={0.022}
          style={{ fontSize: 18, color: T.n900, fontFamily: T.mono, fontVariantNumeric: 'tabular-nums' }} />
      </div>

      {/* fit */}
      <div style={{ position: 'absolute', left: COLS.fit, display: 'flex', alignItems: 'center', height: 30 }}>
        <div style={{ position: 'absolute', left: 0 }}>
          <Placeholder width={52} time={time} fadeAt={tFit - 0.1} />
        </div>
        <FitBadge fit={lead.fit} time={time} t0={tFit} />
      </div>
    </div>
  );
}

function Sparkle({ time, starts, cardTop, duration }) {
  if (!starts.length) return null;
  // y position: interpolate between row centers
  const times = [];
  const ys = [];
  starts.forEach((s, i) => {
    times.push(s + 0.05, s + 0.55);
    const y = cardTop + 96 + i * ROW_H + ROW_H / 2;
    ys.push(y, y);
  });
  const yFn = interpolate(times, ys, Easing.easeInOutCubic);
  const o = ramp(time, starts[0] - 0.15, starts[0] + 0.2)
    * (1 - ramp(time, starts[starts.length - 1] + 1.5, starts[starts.length - 1] + 1.9));
  const bob = Math.sin(time * 5) * 3;
  const rot = Math.sin(time * 2.2) * 12;
  return (
    <div style={{
      position: 'absolute', left: 156, top: yFn(time) + bob - 19,
      width: 38, height: 38, borderRadius: 999, background: T.white,
      border: `1px solid ${T.n200}`, boxShadow: '0 6px 20px rgba(26,29,35,0.08)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      opacity: o, transform: `scale(${0.6 + o * 0.4})`,
    }}>
      <img src={ANDOXA_MARK} alt="Andoxa" style={{ width: 21, height: 21, objectFit: 'contain', transform: `rotate(${rot}deg)`, display: 'block' }} />
    </div>
  );
}

function Scene({ rows, duration }) {
  const time = useTime();
  const leads = LEADS.slice(0, rows);

  const cardW = 1200, innerPad = 46;
  const innerW = cardW - innerPad * 2;
  const cardH = 96 + rows * ROW_H + 30;
  const cardX = (1600 - cardW) / 2;
  const cardY = (900 - cardH) / 2;

  // timeline
  const intro = 0.85;
  const outroStart = duration - 0.45;
  const enrichEnd = duration - 1.6;
  const slot = (enrichEnd - intro - 1.9) / Math.max(1, rows - 1);
  const starts = leads.map((_, i) => intro + i * slot);

  // card entrance / loop fade
  const inP = ramp(time, 0.02, 0.55, Easing.easeOutCubic);
  const outP = ramp(time, outroStart, duration - 0.05, Easing.easeInQuad);
  const cardO = inP * (1 - outP);
  const cardYOff = (1 - inP) * 18;

  // top progress: steps per row
  const pTimes = [intro];
  const pVals = [0];
  starts.forEach((s, i) => { pTimes.push(s + 1.55); pVals.push((i + 1) / rows); });
  const progress = interpolate(pTimes, pVals, Easing.easeInOutCubic)(time);

  // finale pulse on checks
  const pulse = ramp(time, enrichEnd + 0.25, enrichEnd + 0.55, Easing.easeInOutQuad)
    * (1 - ramp(time, enrichEnd + 0.55, enrichEnd + 0.9, Easing.easeInOutQuad));

  return (
    <div style={{ position: 'absolute', inset: 0, fontFamily: T.sans, color: T.n900 }}>
      {/* card */}
      <div style={{
        position: 'absolute', left: cardX, top: cardY + cardYOff, width: cardW, height: cardH,
        background: T.white, borderRadius: 16, border: `1px solid ${T.n200}`,
        boxShadow: '0 10px 34px rgba(26,29,35,0.07), 0 2px 8px rgba(26,29,35,0.04)',
        opacity: cardO, overflow: 'hidden',
      }}>
        {/* top progress hairline */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: T.n100 || '#F4F5F7' }} />
        <div style={{
          position: 'absolute', top: 0, left: 0, height: 3, width: `${progress * 100}%`,
          background: T.accent, borderRadius: '0 2px 2px 0',
        }} />

        <div style={{ position: 'absolute', left: innerPad, right: innerPad, top: 34 }}>
          {/* header */}
          <div style={{
            position: 'relative', height: 40, borderBottom: `1px solid ${T.n200}`,
            fontSize: 12, fontWeight: 600, letterSpacing: '0.07em', color: T.n500,
          }}>
            <span style={{ position: 'absolute', left: COLS.contact }}>PROSPECT</span>
            <span style={{ position: 'absolute', left: COLS.email }}>EMAIL VÉRIFIÉ</span>
            <span style={{ position: 'absolute', left: COLS.phone }}>TÉLÉPHONE</span>
            <span style={{ position: 'absolute', left: COLS.fit }}>FIT</span>
          </div>
          {/* pulse overlay driven via scale on rows' badges is subtle; keep rows */}
          {leads.map((lead, i) => (
            <Row key={lead.domain} lead={lead} start={starts[i]} time={time} width={innerW} />
          ))}
        </div>

        {/* finale glow */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: `radial-gradient(120% 90% at 50% 0%, ${T.accentWash}, rgba(237,243,255,0))`,
          opacity: pulse * 0.65,
        }} />
      </div>

      <div style={{ opacity: cardO, position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <Sparkle time={time} starts={starts} cardTop={cardY + cardYOff + 34} duration={duration} />
      </div>
    </div>
  );
}

function LeadEnrichAnimation(props) {
  const duration = +(props.duree ?? 8) || 8;
  const rows = Math.max(2, Math.min(4, +(props.lignes ?? 3) || 3));
  return (
    <Stage width={1600} height={900} duration={duration} background={T.page} loop autoplay persistKey="andoxa-enrich">
      <Scene rows={rows} duration={duration} />
    </Stage>
  );
}

window.LeadEnrichAnimation = LeadEnrichAnimation;
module.exports = { LeadEnrichAnimation };
