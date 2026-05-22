// app.jsx — main shell: chrome, atmosphere, orbit, moth, panel, tweaks.

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "orbitSpeed": 1,
  "orbitMotion": true,
  "guideForm": "tai",
  "guideSpeech": true,
  "showLatin": true,
  "stars": 0.75,
  "mist": 0.6,
  "contour": 0.55,
  "mountains": 0.85
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [hoverId, setHoverId] = React.useState(null);
  const [openId, setOpenId] = React.useState(null);          // section drawer
  const [now, setNow] = React.useState(formatNow());

  // If we arrived from reading.html with ?open=<section>, open that drawer
  // one frame later so the slide-in transition actually plays.
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const section = params.get('open');
    if (section) {
      const id = requestAnimationFrame(() => setOpenId(section));
      return () => cancelAnimationFrame(id);
    }
  }, []);

  React.useEffect(() => {
    const id = setInterval(() => setNow(formatNow()), 30000);
    return () => clearInterval(id);
  }, []);

  // pause orbit when a node is hovered, focused, or drawer open
  const paused = !t.orbitMotion || !!hoverId || !!openId;
  const activeId = openId || hoverId;

  const openArticle = (articleId) => {
    // Navigate to the standalone reading page (fade-handled by nav.js).
    window.__navigate(`reading.html?id=${encodeURIComponent(articleId)}`);
  };

  return (
    <div id="scene">
      <Atmosphere stars={t.stars} mist={t.mist} contour={t.contour} mountains={t.mountains} />

      <TopLeft />
      <TopRight now={now} />
      <OrbitSystem
        speed={t.orbitSpeed}
        paused={paused}
        activeId={activeId}
        onHover={setHoverId}
        onSelect={setOpenId}
        showLatin={t.showLatin}
      />
      <BottomLegend hoveredSection={hoverId} />

      {/* spirit guide moth — drifts on homepage */}
      <SpiritGuide form={t.guideForm} enableSpeech={t.guideSpeech} />

      {/* section drawer */}
      <DetailPanel
        sectionId={openId}
        onClose={() => setOpenId(null)}
        onOpenArticle={openArticle}
      />

      {/* tweaks */}
      <TweaksPanel title="Tweaks · 調整">
        <TweakSection label="Orbit · 軌道" />
        <TweakToggle label="Motion" value={t.orbitMotion}
                     onChange={v => setTweak('orbitMotion', v)} />
        <TweakSlider label="Speed" value={t.orbitSpeed} min={0.2} max={3} step={0.1}
                     onChange={v => setTweak('orbitSpeed', v)} />
        <TweakToggle label="Show Latin labels" value={t.showLatin}
                     onChange={v => setTweak('showLatin', v)} />

        <TweakSection label="Spirit guide · 苔苔" />
        <TweakSelect label="Form" value={t.guideForm}
                     options={[
                       {value:'tai',   label:'苔苔 · Moss sprite'},
                       {value:'leaf',  label:'葉 · Leaf'},
                       {value:'ember', label:'火種 · Ember'},
                       {value:'dot',   label:'點 · Dot'},
                     ]}
                     onChange={v => setTweak('guideForm', v)} />
        <TweakToggle label="Whispers" value={t.guideSpeech}
                     onChange={v => setTweak('guideSpeech', v)} />

        <TweakSection label="Atmosphere · 大氣" />
        <TweakSlider label="Stars" value={Math.round(t.stars*100)} min={0} max={100}
                     onChange={v => setTweak('stars', v/100)} unit="%" />
        <TweakSlider label="Mist" value={Math.round(t.mist*100)} min={0} max={100}
                     onChange={v => setTweak('mist', v/100)} unit="%" />
        <TweakSlider label="Contour" value={Math.round(t.contour*100)} min={0} max={100}
                     onChange={v => setTweak('contour', v/100)} unit="%" />
        <TweakSlider label="Mountains" value={Math.round(t.mountains*100)} min={0} max={100}
                     onChange={v => setTweak('mountains', v/100)} unit="%" />

        <TweakButton label="說一句吧 · whisper now" onClick={() => {
          window.dispatchEvent(new CustomEvent('guide:speak'));
        }} secondary />
      </TweaksPanel>
    </div>
  );
}

const TopLeft = () => (
  <header style={{
    position:'absolute',top:24,left:28,zIndex:10,
    pointerEvents:'auto',userSelect:'none',
  }}>
    <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:8}}>
      <Sigil />
      <div className="mono" style={{
        fontSize:10,letterSpacing:'.32em',color:'var(--fg-2)',
      }}>ORBIT · OF · ME</div>
    </div>
    <div className="cjk" style={{
      fontSize:14,letterSpacing:'.24em',color:'var(--fg)',opacity:.85,
      paddingLeft:26,
    }}>
      我 的 山 系
    </div>
  </header>
);

const Sigil = () => (
  <svg width="18" height="18" viewBox="-9 -9 18 18">
    <circle cx="0" cy="0" r="7.5" fill="none" stroke="#7DD3C7" strokeOpacity=".55" strokeWidth=".7"/>
    <circle cx="0" cy="0" r="5" fill="none" stroke="#6F8F72" strokeOpacity=".5" strokeWidth=".5" strokeDasharray="1 2"/>
    <circle cx="0" cy="0" r="1.6" fill="#E8793E"/>
  </svg>
);

const TopRight = ({ now }) => (
  <header style={{
    position:'absolute',top:24,right:28,zIndex:10,
    textAlign:'right',pointerEvents:'auto',userSelect:'none',
  }}>
    <div className="mono" style={{
      fontSize:10,letterSpacing:'.22em',color:'var(--fg-2)',opacity:.85,
      display:'flex',gap:14,justifyContent:'flex-end',
    }}>
      <span>{now.tz}</span>
      <span>{now.time}</span>
    </div>
    <div className="mono" style={{
      fontSize:9,letterSpacing:'.22em',color:'var(--fg-2)',opacity:.5,marginTop:6,
      display:'flex',gap:14,justifyContent:'flex-end',
    }}>
      <span>ALT 3,402m</span>
      <span>23.69°N 121.21°E</span>
      <span>晚 · 微霧</span>
    </div>
  </header>
);

const BottomLegend = ({ hoveredSection }) => {
  const lines = hoveredSection
    ? hint(hoveredSection)
    : ['懸停 · hover', '點擊節點 · click any node', '小山靈在這裡某處 · the guide is somewhere near'];
  return (
    <footer style={{
      position:'absolute',left:0,right:0,bottom:22,zIndex:10,
      display:'flex',justifyContent:'center',pointerEvents:'none',
    }}>
      <div className="mono" style={{
        display:'flex',gap:22,fontSize:9,letterSpacing:'.24em',
        color:'var(--fg-2)',opacity:.6,
      }}>
        {lines.map((l,i) => <span key={i}>{l}</span>)}
      </div>
    </footer>
  );
};

function hint(id){
  return ({
    trail:   ['→ 山徑 · TRAIL', '高山步道與場地筆記'],
    ground:  ['→ 地土 · GROUND', '土壤、節氣與人地連結'],
    sutra:   ['→ 經 · SUTRA', '每日讀經與心得'],
    library: ['→ 書庫 · LIBRARY', '讀過、在讀、想讀'],
    work:    ['→ 專案 · MY WORK', '事業、案子、構想'],
  })[id] || [];
}

function formatNow(){
  const d = new Date();
  const hh = String(d.getHours()).padStart(2,'0');
  const mm = String(d.getMinutes()).padStart(2,'0');
  return { time:`${hh}:${mm}`, tz:'TAIPEI · UTC+8' };
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>);
