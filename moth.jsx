// moth.jsx — spirit guide. Ambient: drifts on a random bezier path, occasionally
// emits a short poetic line in a small floating speech card. Form is tweakable
// (moth, leaf, ember, dot).

const WHISPERS = [
  "你現在在外圈，再往裡走會比較安靜。",
  "這裡不是答案區，是練習區。",
  "山徑不保證抵達真相，但會讓腳底比較誠實。",
  "我把迷路也收進資料庫了。",
  "風來了再決定要不要動。",
  "燈芯短一點，看得更遠。",
  "今天的雲，比昨天輕。",
  "如果不知道往哪裡，先聽聽石頭。",
];

// Drift physics: target point on viewport that we lerp toward. Every few seconds
// it picks a new target. We approximate flight by simple easing toward target.
const SpiritGuide = ({ form = 'moth', enableSpeech = true, resting = false }) => {
  const ref = React.useRef(null);
  const speechRef = React.useRef(null);
  const stateRef = React.useRef({
    x: window.innerWidth * 0.7, y: window.innerHeight * 0.35,
    tx: window.innerWidth * 0.7, ty: window.innerHeight * 0.35,
    angle: 0, wingPhase: 0, lastTarget: 0, lastSpeak: performance.now() + 8000,
    speech: null, speechFade: 0,
  });
  const restingRef = React.useRef(resting);
  restingRef.current = resting;
  const [, force] = React.useReducer(x => x + 1, 0);
  const [speechText, setSpeechText] = React.useState(null);
  const [speechPos, setSpeechPos] = React.useState({x:0,y:0,visible:false});

  // explicit "speak now" hook from the tweaks panel button
  React.useEffect(() => {
    const onSpeak = () => {
      const s = stateRef.current;
      if (s.speech) return;
      s.speech = WHISPERS[Math.floor(Math.random()*WHISPERS.length)];
      s.lastSpeak = performance.now();
      setSpeechText(s.speech);
      setTimeout(() => { s.speech = null; setSpeechText(null); }, 7500);
    };
    window.addEventListener('guide:speak', onSpeak);
    return () => window.removeEventListener('guide:speak', onSpeak);
  }, []);

  React.useEffect(() => {
    let raf = 0;
    const tick = (t) => {
      const s = stateRef.current;
      // when resting, lock target to a quiet corner of the viewport
      if (restingRef.current) {
        s.tx = window.innerWidth * 0.88;
        s.ty = window.innerHeight * 0.82;
      } else if (t - s.lastTarget > 4500 + Math.random()*5000) {
        // normal drift — new target every 5–10s
        s.tx = 80 + Math.random() * (window.innerWidth - 160);
        s.ty = 80 + Math.random() * (window.innerHeight - 220);
        s.lastTarget = t;
      }
      // ease toward target
      const dx = s.tx - s.x;
      const dy = s.ty - s.y;
      const dist = Math.hypot(dx, dy);
      const speed = Math.min(dist * 0.012, 1.8);
      if (dist > 0.5) {
        s.x += (dx/dist) * speed;
        s.y += (dy/dist) * speed;
        s.angle = Math.atan2(dy, dx);
      }
      // wing flap — slower when resting
      s.wingPhase += restingRef.current ? 0.06 : 0.18;

      // speech
      if (enableSpeech && t - s.lastSpeak > 18000 + Math.random()*15000 && !s.speech) {
        s.speech = WHISPERS[Math.floor(Math.random()*WHISPERS.length)];
        s.lastSpeak = t;
        setSpeechText(s.speech);
        // schedule hide
        setTimeout(() => {
          s.speech = null;
          setSpeechText(null);
        }, 7500);
      }

      // update DOM directly for perf
      if (ref.current) {
        ref.current.style.transform =
          `translate(${s.x - 36}px, ${s.y - 36}px)`;
        // body pivots
        const flap = Math.sin(s.wingPhase) * 0.5;
        ref.current.style.setProperty('--flap', flap.toFixed(3));
        ref.current.style.setProperty('--tilt', (Math.sin(s.wingPhase*0.4) * 6).toFixed(2) + 'deg');
      }
      if (speechRef.current) {
        speechRef.current.style.transform =
          `translate(${s.x + 40}px, ${s.y - 18}px)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [enableSpeech]);

  return (
    <>
      <div ref={ref} aria-hidden="true" style={{
        position:'fixed',left:0,top:0,width:72,height:72,
        pointerEvents:'none',zIndex:50,
        transition:'transform .12s linear',
      }}>
        <GuideGlyph form={form}/>
      </div>
      {speechText && (
        <div ref={speechRef} style={{
          position:'fixed',left:0,top:0,zIndex:51,pointerEvents:'none',
          maxWidth:260,
          animation:'speakIn 600ms ease-out both',
        }}>
          <div className="cjk" style={{
            background:'rgba(19,35,31,.78)',
            color:'var(--fg)',
            border:'.5px solid rgba(125,211,199,.28)',
            borderRadius:'2px 14px 14px 14px',
            padding:'10px 14px',
            font:'400 14px/1.55 "Noto Serif TC", serif',
            letterSpacing:'.02em',
            backdropFilter:'blur(8px)',
            WebkitBackdropFilter:'blur(8px)',
            boxShadow:'0 6px 24px rgba(0,0,0,.4), 0 0 0 .5px rgba(125,211,199,.1)',
          }}>
            {speechText}
            <div className="mono" style={{
              fontSize:9,letterSpacing:'.2em',color:'var(--teal)',
              opacity:.65,marginTop:6,
            }}>— 苔苔 · TAITAI</div>
          </div>
        </div>
      )}
      <style>{`
        @keyframes speakIn{
          from{opacity:0;transform:translate(var(--tx,0), var(--ty,0)) translateY(6px);}
          to{opacity:1;}
        }
      `}</style>
    </>
  );
};

const GuideGlyph = ({ form }) => {
  // All variants share the same 48x48 frame and the same --flap / --tilt CSS vars
  // pushed from the parent, so the host can swap form without re-wiring physics.
  const tilt = `rotate(var(--tilt, 0deg))`;
  if (form === 'leaf') {
    return (
      <svg viewBox="0 0 48 48" style={{width:'100%',height:'100%',transform:tilt,filter:'drop-shadow(0 0 6px rgba(111,143,114,.6))'}}>
        <g style={{transform:'translate(24px,24px) rotate(calc(var(--flap, 0) * 10deg))', transformOrigin:'center'}}>
          <path d="M 0 -14 C 8 -10, 10 0, 0 14 C -10 0, -8 -10, 0 -14 Z"
                fill="#6F8F72" opacity=".95"/>
          <line x1="0" y1="-12" x2="0" y2="12" stroke="#2a3a2c" strokeWidth=".6" opacity=".5"/>
        </g>
      </svg>
    );
  }
  if (form === 'ember') {
    return (
      <svg viewBox="0 0 48 48" style={{width:'100%',height:'100%',transform:tilt}}>
        <defs>
          <radialGradient id="ember-g" cx="50%" cy="60%" r="55%">
            <stop offset="0%" stopColor="#FFE0B0"/>
            <stop offset="35%" stopColor="#E8793E"/>
            <stop offset="80%" stopColor="rgba(232,121,62,.15)"/>
            <stop offset="100%" stopColor="rgba(232,121,62,0)"/>
          </radialGradient>
        </defs>
        <circle cx="24" cy="24" r="22" fill="url(#ember-g)"/>
        <circle cx="24" cy="26" r="3" fill="#FFF5DC" opacity=".85"/>
      </svg>
    );
  }
  if (form === 'dot') {
    return (
      <svg viewBox="0 0 48 48" style={{width:'100%',height:'100%'}}>
        <defs>
          <radialGradient id="dot-g" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#EAF0EA"/>
            <stop offset="40%" stopColor="rgba(125,211,199,.6)"/>
            <stop offset="100%" stopColor="rgba(125,211,199,0)"/>
          </radialGradient>
        </defs>
        <circle cx="24" cy="24" r="20" fill="url(#dot-g)"/>
        <circle cx="24" cy="24" r="3" fill="#EAF0EA"/>
      </svg>
    );
  }
  // default — 苔苔: 苔蘚小精靈 with 藍腹鷴-style star-trail tail and translucent insect wings
  return (
    <svg viewBox="0 0 72 72" style={{width:'100%',height:'100%',transform:tilt,overflow:'visible'}}>
      <defs>
        <radialGradient id="taitai-body" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#b8d2b8"/>
          <stop offset="45%" stopColor="#6F8F72"/>
          <stop offset="100%" stopColor="#2f4a37"/>
        </radialGradient>
        <radialGradient id="taitai-wing" cx="100%" cy="50%" r="80%">
          <stop offset="0%" stopColor="rgba(125,211,199,0)"/>
          <stop offset="60%" stopColor="rgba(125,211,199,.22)"/>
          <stop offset="100%" stopColor="rgba(234,240,234,.08)"/>
        </radialGradient>
        <linearGradient id="taitai-plume" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%"  stopColor="#EAF0EA" stopOpacity=".95"/>
          <stop offset="55%" stopColor="#7DD3C7" stopOpacity=".55"/>
          <stop offset="100%" stopColor="#7DD3C7" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="taitai-side" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#3a4a6a" stopOpacity=".7"/>
          <stop offset="100%" stopColor="#3a4a6a" stopOpacity="0"/>
        </linearGradient>
        <filter id="taitai-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.4"/>
        </filter>
      </defs>

      {/* ambient halo */}
      <circle cx="36" cy="32" r="22" fill="rgba(111,143,114,.07)"/>

      {/* TAIL — 藍腹鷴-style plumes with star-trail sparkles, sways with flap */}
      <g style={{transformOrigin:'36px 40px',
                 transform:'rotate(calc(var(--flap, 0) * 3deg))'}}>
        {/* dark side plumes */}
        <path d="M 36 40 Q 26 52 28 66" stroke="url(#taitai-side)" strokeWidth="2"
              fill="none" strokeLinecap="round" opacity=".85"/>
        <path d="M 36 40 Q 46 52 44 66" stroke="url(#taitai-side)" strokeWidth="2"
              fill="none" strokeLinecap="round" opacity=".85"/>
        {/* outer wisps */}
        <path d="M 36 40 Q 22 50 20 64" stroke="rgba(125,211,199,.28)" strokeWidth=".8"
              fill="none" strokeLinecap="round"/>
        <path d="M 36 40 Q 50 50 52 64" stroke="rgba(125,211,199,.28)" strokeWidth=".8"
              fill="none" strokeLinecap="round"/>
        {/* central long white feather — the signature 藍腹鷴 plume */}
        <path d="M 36 40 Q 35 54 37 72" stroke="url(#taitai-plume)" strokeWidth="2.6"
              fill="none" strokeLinecap="round"/>
        <path d="M 36 40 Q 35 54 37 72" stroke="#EAF0EA" strokeWidth=".5"
              fill="none" strokeLinecap="round" opacity=".75"/>
        {/* star sparkles along tail */}
        <g>
          <circle cx="33" cy="47" r="1.6" fill="#EAF0EA" opacity=".25" filter="url(#taitai-glow)"/>
          <circle cx="33" cy="47" r=".8" fill="#EAF0EA" opacity=".95"/>
          <circle cx="39" cy="52" r=".5" fill="#7DD3C7" opacity=".85"/>
          <circle cx="35" cy="57" r="1.5" fill="#7DD3C7" opacity=".25" filter="url(#taitai-glow)"/>
          <circle cx="35" cy="57" r=".85" fill="#EAF0EA"/>
          <circle cx="29" cy="59" r=".5" fill="#EAF0EA" opacity=".7"/>
          <circle cx="43" cy="59" r=".5" fill="#EAF0EA" opacity=".7"/>
          <circle cx="37" cy="63" r=".7" fill="#7DD3C7" opacity=".85"/>
          <circle cx="34" cy="68" r=".45" fill="#EAF0EA" opacity=".6"/>
        </g>
      </g>

      {/* WINGS — translucent insect wings, scaling with flap.
          Each wing is one <g> with a single CSS transform; transform-origin
          defaults to the SVG user-space (0,0), so scaleX flips around the
          path's own anchor at (0,0) and the translate then pins it to body. */}
      <g>
        {/* left */}
        <g style={{transform:'translate(36px,30px) scaleX(calc(0.55 + var(--flap, 0) * 0.55)) scaleY(0.95)'}}>
          <path d="M 0 0 C -14 -10, -24 -3, -22 8 C -18 13, -6 8, 0 2 Z"
                fill="url(#taitai-wing)" stroke="rgba(125,211,199,.55)" strokeWidth=".4"/>
          <path d="M 0 0 Q -10 -3 -20 1" stroke="rgba(125,211,199,.4)" strokeWidth=".3" fill="none"/>
          <path d="M 0 0 Q -10 3 -19 8" stroke="rgba(125,211,199,.4)" strokeWidth=".3" fill="none"/>
          <path d="M -3 0 Q -10 0 -18 5" stroke="rgba(125,211,199,.22)" strokeWidth=".25" fill="none"/>
        </g>
        {/* right — same path, mirrored via negative scaleX */}
        <g style={{transform:'translate(36px,30px) scaleX(calc(-0.55 - var(--flap, 0) * 0.55)) scaleY(0.95)'}}>
          <path d="M 0 0 C -14 -10, -24 -3, -22 8 C -18 13, -6 8, 0 2 Z"
                fill="url(#taitai-wing)" stroke="rgba(125,211,199,.55)" strokeWidth=".4"/>
          <path d="M 0 0 Q -10 -3 -20 1" stroke="rgba(125,211,199,.4)" strokeWidth=".3" fill="none"/>
          <path d="M 0 0 Q -10 3 -19 8" stroke="rgba(125,211,199,.4)" strokeWidth=".3" fill="none"/>
          <path d="M -3 0 Q -10 0 -18 5" stroke="rgba(125,211,199,.22)" strokeWidth=".25" fill="none"/>
        </g>
      </g>

      {/* BODY — round mossy orb with sprouts, eyes, blush */}
      <g>
        {/* body glow */}
        <circle cx="36" cy="32" r="14" fill="rgba(111,143,114,.28)" filter="url(#taitai-glow)"/>
        {/* sprouts behind head */}
        <path d="M 31 21 Q 28 17 29 13" stroke="#6F8F72" strokeWidth=".85"
              fill="none" strokeLinecap="round"/>
        <circle cx="29" cy="13" r="1.6" fill="#9eb89f"/>
        <circle cx="28.4" cy="12.5" r=".5" fill="#EAF0EA" opacity=".8"/>
        <path d="M 41 21 Q 44 17 43 14" stroke="#6F8F72" strokeWidth=".85"
              fill="none" strokeLinecap="round"/>
        <circle cx="43" cy="14" r="1.3" fill="#9eb89f"/>
        <circle cx="42.5" cy="13.5" r=".4" fill="#EAF0EA" opacity=".75"/>
        {/* third tiny sprout */}
        <path d="M 36 19 Q 36 16 35 14" stroke="#6F8F72" strokeWidth=".6"
              fill="none" strokeLinecap="round" opacity=".7"/>
        <circle cx="35" cy="14" r=".9" fill="#9eb89f" opacity=".85"/>

        {/* main body */}
        <circle cx="36" cy="32" r="11.5" fill="url(#taitai-body)"/>
        {/* moss speckles */}
        <circle cx="31" cy="28" r=".9" fill="#2f4a37" opacity=".6"/>
        <circle cx="41" cy="34" r=".7" fill="#2f4a37" opacity=".55"/>
        <circle cx="33" cy="36" r=".6" fill="#b8d2b8" opacity=".7"/>
        <circle cx="42" cy="28" r=".55" fill="#b8d2b8" opacity=".65"/>
        <circle cx="38" cy="39" r=".5" fill="#2f4a37" opacity=".5"/>
        <circle cx="29" cy="33" r=".45" fill="#b8d2b8" opacity=".55"/>

        {/* eyes — chibi-cute, dark with tiny highlight */}
        <ellipse cx="32.2" cy="30.5" rx="1.6" ry="2" fill="#0e1612"/>
        <ellipse cx="39.8" cy="30.5" rx="1.6" ry="2" fill="#0e1612"/>
        <circle cx="32.7" cy="29.8" r=".55" fill="#EAF0EA"/>
        <circle cx="40.3" cy="29.8" r=".55" fill="#EAF0EA"/>
        <circle cx="32.1" cy="31.2" r=".3" fill="#EAF0EA" opacity=".5"/>
        <circle cx="39.7" cy="31.2" r=".3" fill="#EAF0EA" opacity=".5"/>

        {/* tiny smile */}
        <path d="M 34 34.5 Q 36 36 38 34.5" stroke="#0e1612" strokeWidth=".55"
              fill="none" strokeLinecap="round" opacity=".75"/>

        {/* cheek blush — ember warmth */}
        <ellipse cx="30" cy="33" rx="1.5" ry="1.1" fill="#E8793E" opacity=".32"/>
        <ellipse cx="42" cy="33" rx="1.5" ry="1.1" fill="#E8793E" opacity=".32"/>
      </g>
    </svg>
  );
};

Object.assign(window, { SpiritGuide });
