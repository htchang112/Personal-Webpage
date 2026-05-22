// atmosphere.jsx — background layers: night sky, contour lines, distant mountains, mist
// Each layer takes intensity 0..1 from the host so the Tweaks panel can dim individual atmospheres.

const Atmosphere = ({ stars = 0.7, contour = 0.5, mist = 0.6, mountains = 0.8 }) => {
  // Stars: deterministic positions so layout doesn't dance on re-render.
  // Build once, lerp opacity via the prop. Two layers — small distant + a few bright.
  const starsArr = React.useMemo(() => {
    const rng = mulberry32(20251122);
    return Array.from({ length: 180 }, () => ({
      x: rng() * 100,
      y: rng() * 70,           // skip the bottom 30% so stars don't sit behind mountains
      r: 0.3 + rng() * 1.4,
      o: 0.25 + rng() * 0.75,
      tw: 2 + rng() * 6,        // twinkle period (s)
      td: rng() * 6,            // twinkle delay
    }));
  }, []);

  return (
    <div aria-hidden="true" style={{position:'absolute',inset:0,pointerEvents:'none',overflow:'hidden'}}>
      {/* deep gradient base */}
      <div style={{
        position:'absolute',inset:0,
        background:
          'radial-gradient(120% 80% at 50% 18%, #112237 0%, #0a1626 35%, #07111F 65%, #050b14 100%)',
      }} />

      {/* faint nebula glow off-center */}
      <div style={{
        position:'absolute',inset:0,
        background:
          'radial-gradient(40% 28% at 72% 22%, rgba(125,211,199,.07), transparent 70%),'+
          'radial-gradient(35% 26% at 18% 78%, rgba(35,26,46,.55), transparent 70%)',
        mixBlendMode:'screen',
      }} />

      {/* stars */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none"
           style={{position:'absolute',inset:0,width:'100%',height:'100%',opacity:stars}}>
        <defs>
          <radialGradient id="star-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#EAF0EA" stopOpacity="1"/>
            <stop offset="60%" stopColor="#EAF0EA" stopOpacity=".15"/>
            <stop offset="100%" stopColor="#EAF0EA" stopOpacity="0"/>
          </radialGradient>
        </defs>
        {starsArr.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r * 0.18}
                  fill={s.r > 1.2 ? 'url(#star-glow)' : '#EAF0EA'}
                  opacity={s.o}>
            <animate attributeName="opacity"
                     values={`${s.o};${s.o*0.35};${s.o}`}
                     dur={`${s.tw}s`} begin={`${s.td}s`} repeatCount="indefinite"/>
          </circle>
        ))}
      </svg>

      {/* topographic contour lines — radial-ish around center, subtle */}
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"
           style={{position:'absolute',inset:0,width:'100%',height:'100%',opacity:contour * 0.65}}>
        <defs>
          <filter id="contour-blur"><feGaussianBlur stdDeviation=".25"/></filter>
        </defs>
        <g stroke="#3D4645" fill="none" strokeWidth=".7" filter="url(#contour-blur)">
          {/* Hand-shaped contour curves around the orbit center, vaguely ridged */}
          <path d="M -50 720 Q 200 640 480 700 T 980 660 T 1660 720" />
          <path d="M -50 760 Q 220 700 500 740 T 980 720 T 1660 760" />
          <path d="M -50 810 Q 260 760 520 790 T 1000 780 T 1660 810" />
          <path d="M -50 860 Q 280 820 540 840 T 1020 830 T 1660 860" opacity=".6"/>
          {/* faint rings around center */}
          <ellipse cx="800" cy="450" rx="640" ry="640" opacity=".18"/>
          <ellipse cx="800" cy="450" rx="520" ry="520" opacity=".22"/>
          <ellipse cx="800" cy="450" rx="420" ry="420" opacity=".26"/>
          <ellipse cx="800" cy="450" rx="320" ry="320" opacity=".32"/>
        </g>
      </svg>

      {/* distant mountains */}
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice"
           style={{position:'absolute',inset:0,width:'100%',height:'100%',opacity:mountains}}>
        <defs>
          <linearGradient id="mt-far" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#0e2030" stopOpacity="0"/>
            <stop offset="20%" stopColor="#0e2030" stopOpacity=".7"/>
            <stop offset="100%" stopColor="#0a1828" stopOpacity="1"/>
          </linearGradient>
          <linearGradient id="mt-mid" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#0a1822" stopOpacity=".0"/>
            <stop offset="30%" stopColor="#091622" stopOpacity=".9"/>
            <stop offset="100%" stopColor="#06121c" stopOpacity="1"/>
          </linearGradient>
          <linearGradient id="mt-near" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#050d16" stopOpacity=".6"/>
            <stop offset="100%" stopColor="#03080f" stopOpacity="1"/>
          </linearGradient>
        </defs>
        {/* far ridge */}
        <path fill="url(#mt-far)"
              d="M0 720 L 120 670 L 220 700 L 340 620 L 460 690 L 600 600 L 760 680 L 900 610 L 1060 690 L 1220 620 L 1380 700 L 1500 640 L 1600 690 L 1600 900 L 0 900 Z" />
        {/* mid ridge */}
        <path fill="url(#mt-mid)"
              d="M0 780 L 180 720 L 300 760 L 460 700 L 620 770 L 800 690 L 980 770 L 1180 700 L 1360 760 L 1500 720 L 1600 760 L 1600 900 L 0 900 Z" />
        {/* near ridge */}
        <path fill="url(#mt-near)"
              d="M0 850 L 240 800 L 420 830 L 620 790 L 820 830 L 1020 790 L 1240 830 L 1440 800 L 1600 830 L 1600 900 L 0 900 Z" />
      </svg>

      {/* mist — broad blurred bands */}
      <div style={{
        position:'absolute',inset:0,opacity:mist,
        background:
          'radial-gradient(80% 30% at 50% 70%, rgba(170,183,176,.07), transparent 70%),'+
          'radial-gradient(60% 22% at 30% 78%, rgba(125,211,199,.05), transparent 75%),'+
          'radial-gradient(60% 18% at 75% 82%, rgba(232,121,62,.04), transparent 75%)',
        filter:'blur(1px)',
      }} />

      {/* subtle film grain via SVG turbulence */}
      <svg style={{position:'absolute',inset:0,width:'100%',height:'100%',opacity:.06,mixBlendMode:'overlay'}}>
        <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="3"/></filter>
        <rect width="100%" height="100%" filter="url(#grain)"/>
      </svg>

      {/* vignette */}
      <div style={{
        position:'absolute',inset:0,
        background:'radial-gradient(120% 80% at 50% 50%, transparent 55%, rgba(0,0,0,.55) 100%)',
      }} />
    </div>
  );
};

function mulberry32(seed){
  let a = seed >>> 0;
  return function(){
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

Object.assign(window, { Atmosphere });
