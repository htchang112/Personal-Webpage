// orbit.jsx — center identity + orbiting section nodes.
// Rotation is driven by a single requestAnimationFrame loop and a paused flag —
// hover/click pauses; speed comes from props so tweaks can scale or stop it.

const SECTIONS = [
  { id:'trail',   cjk:'山徑', latin:'Trail',   tag:'TRL', glyph:'⌃',
    blurb:'高山步道、稜線、紀錄。',  meta:'12 routes · 38 field notes',
    accent:'var(--moss)' },
  { id:'ground', cjk:'地土', latin:'Ground',  tag:'GRD', glyph:'∆',
    blurb:'土壤、生態、人與地的連結。', meta:'6 essays · in season',
    accent:'var(--moss)' },
  { id:'sutra',   cjk:'經',   latin:'Sutra',   tag:'STR', glyph:'☉',
    blurb:'每日經文與練習筆記。',     meta:'daily · 04:30',
    accent:'var(--teal)' },
  { id:'library', cjk:'書庫', latin:'Library', tag:'LIB', glyph:'❍',
    blurb:'讀過的、想再讀的，碎片。',  meta:'147 entries · 24 in flight',
    accent:'var(--teal)' },
  { id:'work', cjk:'專案', latin:'My Work', tag:'WRK', glyph:'◇',
    blurb:'事業、工作、正在做的專案。', meta:'4 active · 11 shipped',
    accent:'var(--ember)' },
];

// global hook — frame timer that respects a "paused" ref. Returns angle in radians.
function useOrbitAngle({ speed, paused }) {
  const [angle, setAngle] = React.useState(0);
  // We don't want React rerenders to reset accumulated time, so keep it in refs.
  const accRef = React.useRef(0);
  const lastRef = React.useRef(performance.now());
  React.useEffect(() => {
    let raf = 0;
    const tick = (t) => {
      const dt = (t - lastRef.current) / 1000;
      lastRef.current = t;
      if (!paused) {
        // speed is "revolutions per minute" scaled small. 1 unit ≈ 0.25 rpm.
        accRef.current += dt * speed * (Math.PI * 2 / 240); // 240s per full turn at speed=1
      }
      setAngle(accRef.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [speed, paused]);
  return angle;
}

const OrbitSystem = ({ speed, paused, activeId, onHover, onSelect, showLatin = true }) => {
  const angle = useOrbitAngle({ speed, paused });
  const R_OUTER_PX = 300;
  const R_INNER_PX = 200;
  // Distribute: 3 on outer, 2 on inner — more spatial than a single ring.
  const placements = [
    { idx:0, ring:'outer', base:-Math.PI*0.5 },                  // Trail — top
    { idx:1, ring:'outer', base:-Math.PI*0.5 + (2*Math.PI/3) },  // Ground
    { idx:2, ring:'inner', base: Math.PI*0.15 },                 // Sutra
    { idx:3, ring:'inner', base: Math.PI*0.15 + Math.PI },       // Library
    { idx:4, ring:'outer', base:-Math.PI*0.5 - (2*Math.PI/3) },  // My Work
  ];

  return (
    <div style={{
      position:'absolute',inset:0,display:'grid',placeItems:'center',
      pointerEvents:'none', // children selectively re-enable
    }}>
      {/* orbit rings — drawn as svg so dash pattern can be precise */}
      <div style={{
        position:'relative',width:'80vmin',height:'80vmin',
        maxWidth:'780px',maxHeight:'780px',
      }}>
        <svg viewBox="-400 -400 800 800" style={{position:'absolute',inset:0,width:'100%',height:'100%',overflow:'visible'}}>
          <defs>
            <radialGradient id="ring-grad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7DD3C7" stopOpacity=".0"/>
              <stop offset="60%" stopColor="#7DD3C7" stopOpacity=".0"/>
              <stop offset="100%" stopColor="#7DD3C7" stopOpacity=".05"/>
            </radialGradient>
          </defs>

          {/* faint background disc — defines the orbital field */}
          <circle cx="0" cy="0" r="300" fill="url(#ring-grad)" />

          {/* concentric orbit tracks — solid gray, quiet */}
          <circle cx="0" cy="0" r="300" fill="none"
                  stroke="rgba(170,183,176,.32)" strokeWidth=".7"/>
          <circle cx="0" cy="0" r="200" fill="none"
                  stroke="rgba(170,183,176,.32)" strokeWidth=".7"/>
          <circle cx="0" cy="0" r="110" fill="none"
                  stroke="rgba(170,183,176,.18)" strokeWidth=".5"/>
        </svg>

        {/* connector lines from center to each node — faint, draw under nodes */}
        <svg viewBox="-400 -400 800 800" style={{position:'absolute',inset:0,width:'100%',height:'100%',overflow:'visible',pointerEvents:'none'}}>
          {placements.map(p => {
            const r = p.ring === 'outer' ? 300 : 200;
            const a = p.base + angle * (p.ring === 'outer' ? 1 : -1.4); // inner ring rotates opposite + faster
            const x = Math.cos(a) * r;
            const y = Math.sin(a) * r;
            const sect = SECTIONS[p.idx];
            const isActive = activeId === sect.id;
            return (
              <line key={sect.id} x1="0" y1="0" x2={x} y2={y}
                    stroke={isActive ? sect.accent : '#3D4645'}
                    strokeOpacity={isActive ? .55 : .18}
                    strokeWidth={isActive ? 1 : .6}
                    strokeDasharray={isActive ? '0' : '1 5'} />
            );
          })}
        </svg>

        {/* center identity */}
        <CenterIdentity />

        {/* nodes */}
        {placements.map(p => {
          // r is in SVG units; viewBox half = 400, so frac = r/400 of container half-width.
          // Container half-width = min(40vmin, 390px) so nodes scale with viewport but cap on huge screens.
          const r = p.ring === 'outer' ? 300 : 200;
          const a = p.base + angle * (p.ring === 'outer' ? 1 : -1.4);
          const fx = (Math.cos(a) * r) / 400;
          const fy = (Math.sin(a) * r) / 400;
          const sect = SECTIONS[p.idx];
          return (
            <SectionNode key={sect.id}
              fx={fx} fy={fy} sect={sect}
              labelOnRight={fx > -0.05}
              active={activeId === sect.id}
              dimmed={activeId && activeId !== sect.id}
              showLatin={showLatin}
              onHoverIn={() => onHover(sect.id)}
              onHoverOut={() => onHover(null)}
              onClick={() => onSelect(sect.id)} />
          );
        })}
      </div>
    </div>
  );
};

const CenterIdentity = () => {
  return (
    <div style={{
      position:'absolute',left:'50%',top:'50%',transform:'translate(-50%,-50%)',
      pointerEvents:'auto',textAlign:'center',
    }}>
      {/* glowing core */}
      <div style={{
        position:'relative',width:96,height:96,margin:'0 auto',
      }}>
        {/* outer halo */}
        <div style={{
          position:'absolute',inset:-32,borderRadius:'50%',
          background:'radial-gradient(circle, rgba(232,121,62,.18), rgba(232,121,62,0) 65%)',
          animation:'corePulse 6s ease-in-out infinite',
        }}/>
        {/* mid halo */}
        <div style={{
          position:'absolute',inset:-12,borderRadius:'50%',
          background:'radial-gradient(circle, rgba(125,211,199,.2), rgba(125,211,199,0) 70%)',
        }}/>
        {/* solid core */}
        <div style={{
          position:'absolute',inset:34,borderRadius:'50%',
          background:'radial-gradient(circle at 35% 30%, #f6d9c2 0%, #E8793E 55%, #6f2914 100%)',
          boxShadow:'0 0 18px rgba(232,121,62,.6), inset 0 0 8px rgba(255,220,170,.4)',
        }}/>
        {/* orbital sigil ring */}
        <svg viewBox="-48 -48 96 96" style={{position:'absolute',inset:0,width:'100%',height:'100%',overflow:'visible'}}>
          <circle cx="0" cy="0" r="34" fill="none" stroke="#7DD3C7" strokeOpacity=".35" strokeWidth=".5"/>
          <circle cx="0" cy="0" r="40" fill="none" stroke="#7DD3C7" strokeOpacity=".15" strokeWidth=".5" strokeDasharray="1 3"/>
        </svg>
      </div>
      {/* label under core */}
      <div style={{marginTop:18,lineHeight:1.2}}>
        <div className="cjk" style={{fontSize:13,letterSpacing:'.32em',color:'var(--fg-2)',marginBottom:6}}>
          我 的 山 系
        </div>
        <div className="latin" style={{fontSize:11,letterSpacing:'.18em',color:'var(--fg-2)',opacity:.65}}>
          orbit of me
        </div>
      </div>
      <style>{`
        @keyframes corePulse{
          0%,100%{transform:scale(1);opacity:.9;}
          50%{transform:scale(1.08);opacity:1;}
        }
      `}</style>
    </div>
  );
};

const SectionNode = ({ fx, fy, sect, labelOnRight, active, dimmed, showLatin, onHoverIn, onHoverOut, onClick }) => {
  const size = active ? 16 : 11;
  const ringSize = active ? 36 : 26;
  const dim = dimmed ? .35 : 1;
  // Container half-width — matches the orbit container (80vmin capped at 780px → half = 390px).
  const SCALE = 'min(40vmin, 390px)';
  return (
    <div style={{
      position:'absolute',left:'50%',top:'50%',
      transform:`translate(-50%,-50%) translate(calc(${fx.toFixed(4)} * ${SCALE}), calc(${fy.toFixed(4)} * ${SCALE}))`,
      pointerEvents:'auto',opacity:dim,transition:'opacity .35s ease',
    }}>
      <button
        onMouseEnter={onHoverIn} onFocus={onHoverIn}
        onMouseLeave={onHoverOut} onBlur={onHoverOut}
        onClick={onClick}
        aria-label={`${sect.cjk} ${sect.latin}`}
        style={{
          position:'relative',width:64,height:64,borderRadius:'50%',
          display:'grid',placeItems:'center',padding:0,
        }}
      >
        {/* outer halo on hover */}
        <span style={{
          position:'absolute',width:ringSize+18,height:ringSize+18,borderRadius:'50%',
          background:`radial-gradient(circle, ${sect.accent.replace('var(--','rgba(').replace(')','')}, transparent)`,
          opacity:active ? .25 : 0, transition:'opacity .35s ease',
          // ^ messy fallback — use inline color via accent name
        }}/>
        {/* halo (cleaner reimpl) */}
        <span style={{
          position:'absolute',width:ringSize+22,height:ringSize+22,borderRadius:'50%',
          background:active
            ? `radial-gradient(circle, ${cssVarRgba(sect.id, .28)}, transparent 65%)`
            : 'transparent',
          transition:'all .4s ease',
        }}/>
        {/* outer ring */}
        <span style={{
          position:'absolute',width:ringSize,height:ringSize,borderRadius:'50%',
          border:`1px solid ${active ? cssVarRgba(sect.id,.8) : 'rgba(170,183,176,.35)'}`,
          transition:'all .3s ease',
        }}/>
        {/* dot */}
        <span style={{
          width:size,height:size,borderRadius:'50%',
          background: active ? cssVarSolid(sect.id) : '#EAF0EA',
          boxShadow: active ? `0 0 12px ${cssVarRgba(sect.id,.8)}` : '0 0 6px rgba(234,240,234,.5)',
          transition:'all .3s ease',
        }}/>
      </button>

      {/* label flag */}
      <NodeLabel sect={sect} side={labelOnRight ? 'right' : 'left'} active={active} showLatin={showLatin}/>
    </div>
  );
};

const NodeLabel = ({ sect, side, active, showLatin }) => {
  const isR = side === 'right';
  return (
    <div style={{
      position:'absolute',
      left:isR ? 44 : 'auto',
      right:isR ? 'auto' : 44,
      top:'50%',transform:'translateY(-50%)',
      textAlign:isR ? 'left' : 'right',
      whiteSpace:'nowrap',
      opacity: active ? 1 : .78,
      transition:'opacity .3s ease',
    }}>
      <div style={{
        display:'flex',gap:8,alignItems:'baseline',
        flexDirection:isR ? 'row' : 'row-reverse',
      }}>
        <span className="cjk" style={{
          fontSize:18,fontWeight:400,letterSpacing:'.06em',
          color: active ? cssVarSolid(sect.id) : 'var(--fg)',
          transition:'color .3s ease',
        }}>{sect.cjk}</span>
        {showLatin && (
          <span className="latin" style={{
            fontSize:13,color:'var(--fg-2)',opacity:.7,
          }}>{sect.latin}</span>
        )}
      </div>
      <div className="mono" style={{
        fontSize:9,letterSpacing:'.22em',
        color:'var(--fg-2)',opacity: active ? .9 : .42,
        marginTop:2,
      }}>
        {sect.tag} · {sect.meta}
      </div>
    </div>
  );
};

// Helpers — palette lookup for inline use (can't use var() inside box-shadow rgba())
function cssVarSolid(id){
  return ({
    trail:'#6F8F72', ground:'#6F8F72',
    sutra:'#7DD3C7', library:'#7DD3C7',
    work:'#E8793E',
  })[id] || '#7DD3C7';
}
function cssVarRgba(id, a){
  const hex = cssVarSolid(id);
  const n = parseInt(hex.slice(1),16);
  return `rgba(${(n>>16)&255},${(n>>8)&255},${n&255},${a})`;
}

Object.assign(window, { OrbitSystem, SECTIONS });
