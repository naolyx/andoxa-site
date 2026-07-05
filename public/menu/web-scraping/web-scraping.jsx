/* Web scraping loop — Andoxa design system.
   The Andoxa mark at the center sweeps sources (radar) and pulls data in.
   Reads Stage/timeline globals from animations.jsx (load first). */

const { Stage, useTime, Easing, clamp } = window;

const T = {
  accent: '#0052D9',
  accentInt: '#1A66E0',
  accentWash: '#EDF3FF',
  accentTint: '#D6E4FF',
  page: '#FAFAF8',
  white: '#FFFFFF',
  n200: '#EAECEF',
  n300: '#DDE0E5',
  n500: '#9BA1AB',
  n900: '#1A1D23',
};

const ANDOXA_MARK = 'uploads/logo_mark%201.png';

const SOURCES = [
  { src: 'uploads/linkedin%20logo.avif' },
  { src: 'uploads/gg%20maps.png' },
  { src: 'uploads/X.jpg' },
  { src: 'uploads/indeed.jpg' },
  { src: 'uploads/facebook.webp' },
  { src: 'uploads/reddit.png' },
  { src: 'uploads/instragram.jpg' },
];

const CX = 800, CY = 450;
const RX = 520, RY = 300;

function ramp(t, a, b, ease) {
  const p = clamp((t - a) / Math.max(0.0001, b - a), 0, 1);
  return ease ? ease(p) : p;
}

// angular distance in degrees (0..360)
function angDist(a, b) {
  let d = (a - b) % 360;
  if (d < 0) d += 360;
  return d;
}

function sourcePos(i, n) {
  const a = (i / n) * Math.PI * 2 - Math.PI / 2;
  return { x: CX + Math.cos(a) * RX, y: CY + Math.sin(a) * RY, deg: (a * 180) / Math.PI };
}

// quadratic bezier point
function bez(p0, p1, p2, u) {
  const v = 1 - u;
  return {
    x: v * v * p0.x + 2 * v * u * p1.x + u * u * p2.x,
    y: v * v * p0.y + 2 * v * u * p1.y + u * u * p2.y,
  };
}

function Scene({ duration }) {
  const time = useTime();
  const n = SOURCES.length;
  const sweepDeg = ((time / duration) * 360) % 360; // continuous, loop-perfect

  const travel = 0.11 * duration; // dot flight time as fraction of loop

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* concentric guide rings */}
      {[1, 0.72, 0.44].map((k, i) => (
        <div key={i} style={{
          position: 'absolute', left: CX - RX * k, top: CY - RY * k,
          width: RX * 2 * k, height: RY * 2 * k, borderRadius: '50%',
          border: `1px ${i === 0 ? 'solid' : 'dashed'} ${T.n200}`,
        }} />
      ))}

      {/* rotating sweep beam (conic wedge) */}
      <div style={{
        position: 'absolute', left: CX - RX - 40, top: CY - RY - 40,
        width: (RX + 40) * 2, height: (RY + 40) * 2, borderRadius: '50%',
        background: `conic-gradient(from ${sweepDeg + 90 - 34}deg, rgba(214,228,255,0) 0deg, rgba(214,228,255,0.55) 26deg, rgba(0,82,217,0.10) 33deg, rgba(214,228,255,0) 34deg, rgba(214,228,255,0) 360deg)`,
        pointerEvents: 'none',
      }} />

      {/* sources + dots */}
      {SOURCES.map((s, i) => {
        const pos = sourcePos(i, n);
        // how recently the sweep passed this source (0 = just now)
        const since = angDist(sweepDeg, pos.deg) / 360 * duration;
        const hot = 1 - ramp(since, 0, 0.55, Easing.easeInQuad); // pulse right after pass
        const glow = 1 - ramp(since, 0, 1.4, Easing.easeOutQuad);

        // dot flight: starts when sweep passes, u in 0..1
        const u = clamp(since / travel, 0, 1);
        const flying = since > 0.05 && u < 1;
        const mid = {
          x: (pos.x + CX) / 2 + (pos.y - CY) * 0.22,
          y: (pos.y + CY) / 2 - (pos.x - CX) * 0.22,
        };
        const eu = Easing.easeInOutCubic(u);
        const dot = bez(pos, mid, { x: CX, y: CY }, eu);
        const arrived = 1 - ramp(since - travel, 0, 0.5, Easing.easeOutQuad); // center reaction per source

        return (
          <React.Fragment key={i}>
            {/* faint spoke */}
            <svg style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} width="1600" height="900">
              <path d={`M ${pos.x} ${pos.y} Q ${mid.x} ${mid.y} ${CX} ${CY}`}
                fill="none" stroke={T.accentTint} strokeWidth="1.5"
                strokeDasharray="3 7" opacity={0.25 + glow * 0.6} />
            </svg>

            {/* trailing dots */}
            {flying && [0, 0.09, 0.17].map((lag, k) => {
              const uu = clamp((since - lag) / travel, 0, 1);
              if (uu <= 0) return null;
              const p = bez(pos, mid, { x: CX, y: CY }, Easing.easeInOutCubic(uu));
              const sz = 11 - k * 3;
              return (
                <div key={k} style={{
                  position: 'absolute', left: p.x - sz / 2, top: p.y - sz / 2,
                  width: sz, height: sz, borderRadius: 999,
                  background: k === 0 ? T.accent : T.accentTint,
                  opacity: (1 - k * 0.3) * (uu > 0.97 ? (1 - uu) * 33 : 1),
                  boxShadow: k === 0 ? '0 2px 8px rgba(0,82,217,0.35)' : 'none',
                }} />
              );
            })}

            {/* source tile */}
            <div style={{
              position: 'absolute', left: pos.x - 37, top: pos.y - 37,
              width: 74, height: 74, borderRadius: 16,
              background: T.white,
              border: `1.5px solid ${glow > 0.4 ? T.accentTint : T.n200}`,
              boxShadow: glow > 0.05
                ? `0 10px 30px rgba(0,82,217,${0.05 + glow * 0.13}), 0 2px 8px rgba(26,29,35,0.04)`
                : '0 2px 8px rgba(26,29,35,0.05)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transform: `scale(${1 + hot * 0.13})`,
              overflow: 'hidden',
            }}>
              <img src={s.src} alt="" style={{ width: 46, height: 46, objectFit: 'contain', borderRadius: 10 }} />
              {/* wash flash */}
              <div style={{ position: 'absolute', inset: 0, background: T.accentWash, opacity: hot * 0.4, pointerEvents: 'none' }} />
            </div>

            {/* absorb ripple at center */}
            {arrived > 0 && since >= travel && (
              <div style={{
                position: 'absolute',
                left: CX - 70 - (1 - arrived) * 40, top: CY - 70 - (1 - arrived) * 40,
                width: 140 + (1 - arrived) * 80, height: 140 + (1 - arrived) * 80,
                borderRadius: 999, border: `2px solid ${T.accentTint}`,
                opacity: arrived * 0.8, pointerEvents: 'none',
              }} />
            )}
          </React.Fragment>
        );
      })}

      {/* center Andoxa hub */}
      <CenterHub time={time} duration={duration} n={n} travel={travel} sweepDeg={sweepDeg} />
    </div>
  );
}

function CenterHub({ time, duration, n, travel, sweepDeg }) {
  // heartbeat: bump whenever any dot arrives
  let bump = 0;
  for (let i = 0; i < n; i++) {
    const deg = (i / n) * 360 - 90;
    const since = angDist(sweepDeg, deg) / 360 * duration;
    const b = (1 - ramp(since - travel, 0, 0.45, Easing.easeOutQuad)) * (since >= travel ? 1 : 0);
    bump = Math.max(bump, b);
  }
  const idle = 1 + Math.sin(time * 2.4) * 0.012;
  return (
    <div style={{
      position: 'absolute', left: CX - 70, top: CY - 70, width: 140, height: 140,
      borderRadius: 999, background: T.white,
      border: `1.5px solid ${bump > 0.35 ? T.accentTint : T.n200}`,
      boxShadow: `0 14px 44px rgba(0,82,217,${0.08 + bump * 0.12}), 0 4px 12px rgba(26,29,35,0.05)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      transform: `scale(${idle + bump * 0.07})`,
    }}>
      <img src={ANDOXA_MARK} alt="Andoxa" style={{ width: 64, height: 64, objectFit: 'contain', display: 'block' }} />
    </div>
  );
}

function WebScrapingAnimation(props) {
  const duration = +(props.duree ?? 8) || 8;
  return (
    <Stage width={1600} height={900} duration={duration} background={T.page} loop autoplay persistKey="andoxa-scraping">
      <Scene duration={duration} />
    </Stage>
  );
}

window.WebScrapingAnimation = WebScrapingAnimation;
module.exports = { WebScrapingAnimation };
