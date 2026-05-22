// reading.jsx — immersive article reading page + slide-out left menu.
// Mounted on top of the homepage; atmosphere from the homepage shows through.

const ReadingPage = ({ articleId, fontScale = 1, leading = 1.85, onOpen, onClose, onHome }) => {
  const article = getArticle(articleId);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [entered, setEntered] = React.useState(false);

  // entry/exit animation — mount, paint once, then flip the class so the
  // article tweens in. Without the rAF the first frame paints with `entered`
  // already true so no transition runs.
  React.useEffect(() => {
    const raf = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(raf);
  }, [articleId]);

  // ESC closes (menu first, then page)
  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (menuOpen) setMenuOpen(false);
      else onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen, onClose]);

  // arrow keys for prev/next
  const { prev, next } = getAdjacent(articleId);
  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft' && prev) onOpen(prev.id);
      else if (e.key === 'ArrowRight' && next) onOpen(next.id);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [prev, next, onOpen]);

  if (!article) return null;
  const accent = sectionAccent(article.section);
  const accentName = sectionAccentName(article.section);
  const sectCjk = sectionCjk(article.section);

  return (
    <div style={{
      position:'fixed',inset:0,zIndex:40,
      opacity: entered ? 1 : 0,
      transition: 'opacity .5s ease-out',
      overflow:'hidden',
    }}>
      {/* dim overlay so the orbit doesn't show through, but the atmosphere does */}
      <div aria-hidden="true" style={{
        position:'absolute',inset:0,
        background:
          'radial-gradient(120% 80% at 50% 30%, rgba(7,17,31,.0) 0%, rgba(7,17,31,.55) 50%, rgba(7,17,31,.92) 100%)',
        pointerEvents:'none',
      }}/>

      {/* top-left: menu trigger */}
      <button onClick={() => setMenuOpen(true)} aria-label="開啟選單"
              style={{
                position:'absolute',top:24,left:28,zIndex:5,
                width:44,height:44,borderRadius:'50%',
                display:'grid',placeItems:'center',
                background:'rgba(7,17,31,.4)',
                border:'.5px solid rgba(170,183,176,.25)',
                backdropFilter:'blur(8px)',WebkitBackdropFilter:'blur(8px)',
                color:'var(--fg-2)',
              }}>
        <MenuIcon/>
      </button>

      {/* top-right: back to section drawer */}
      <button onClick={onClose} aria-label={`返回 ${sectCjk}`} style={{
        position:'absolute',top:24,right:28,zIndex:6,
        display:'flex',alignItems:'center',gap:10,
        padding:'9px 16px 9px 12px',
        borderRadius:999,
        background:'rgba(7,17,31,.5)',
        border:`.5px solid ${accent}55`,
        backdropFilter:'blur(8px)',WebkitBackdropFilter:'blur(8px)',
        color:'var(--fg)',
      }}>
        <span style={{
          display:'inline-block',width:8,height:8,borderRadius:'50%',
          background:accent, boxShadow:`0 0 10px ${accent}`,
          marginRight:2,
        }}/>
        <span className="cjk" style={{fontSize:12,letterSpacing:'.18em',color:'var(--fg-2)'}}>
          ← 返回
        </span>
        <span className="cjk" style={{fontSize:12,letterSpacing:'.22em',color:accent}}>
          {sectCjk}
        </span>
      </button>

      {/* the scrolling article column */}
      <main style={{
        position:'absolute',inset:0,overflowY:'auto',overflowX:'hidden',
        scrollbarWidth:'thin',scrollbarColor:'rgba(170,183,176,.18) transparent',
      }}>
        {/* hero — title in front of mountain silhouette (silhouette already exists in Atmosphere) */}
        <header style={{
          padding:'min(22vh, 220px) 32px 56px',
          maxWidth:780,margin:'0 auto',textAlign:'left',
        }}>
          <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:32}}>
            <span style={{
              display:'inline-block',width:6,height:6,borderRadius:'50%',
              background:accent,boxShadow:`0 0 8px ${accent}`,
            }}/>
            <span className="cjk" style={{
              fontSize:13,letterSpacing:'.28em',color:'var(--fg-2)',
            }}>{sectionCjk(article.section)}</span>
            <span className="mono" style={{
              fontSize:10,letterSpacing:'.24em',color:'var(--fg-2)',opacity:.55,
            }}>{sectionLatin(article.section)}</span>
          </div>
          <h1 className="cjk" style={{
            margin:0,fontSize:`clamp(40px, 7vmin, 64px)`,fontWeight:400,
            letterSpacing:'.04em',lineHeight:1.22,color:'var(--fg)',
            textWrap:'balance',
          }}>{article.title}</h1>
          {article.subtitle && (
            <p className="cjk" style={{
              marginTop:24,marginBottom:0,
              fontSize:`clamp(16px, 2.2vmin, 19px)`,
              lineHeight:1.7,color:'var(--fg-2)',
              maxWidth:'40ch',textWrap:'pretty',
            }}>{article.subtitle}</p>
          )}

          {/* metadata row */}
          <dl style={{
            marginTop:48,paddingTop:22,
            borderTop:`.5px solid rgba(170,183,176,.18)`,
            display:'grid',
            gridTemplateColumns:'repeat(auto-fit, minmax(160px, 1fr))',
            gap:'18px 28px',
          }}>
            {article.meta.map(m => (
              <div key={m.tag}>
                <div className="mono" style={{
                  fontSize:9,letterSpacing:'.24em',color:accent,opacity:.8,
                  marginBottom:4,
                }}>{m.tag} · {m.label}</div>
                <div className="cjk" style={{
                  fontSize:13,color:'var(--fg)',opacity:.92,
                }}>{m.value}</div>
              </div>
            ))}
          </dl>
        </header>

        {/* body */}
        <article style={{
          maxWidth:680,margin:'0 auto',padding:'0 32px 32px',
          fontSize:`${16 * fontScale}px`,
          lineHeight:leading,
        }}>
          {article.body.map((block, i) => <Block key={i} block={block} accent={accent} fontScale={fontScale}/>)}
        </article>

        {/* prev / next footer */}
        <PrevNext articleId={articleId} accent={accent} onOpen={onOpen}/>

        {/* trailing breath */}
        <div style={{height:'18vh',pointerEvents:'none'}}/>
      </main>

      {/* left side menu */}
      <SideMenu
        open={menuOpen}
        currentArticleId={articleId}
        onDismiss={() => setMenuOpen(false)}
        onHome={() => { setMenuOpen(false); (onHome || onClose)(); }}
        onOpen={(id) => { setMenuOpen(false); onOpen(id); }}
      />
    </div>
  );
};

// ── content blocks ─────────────────────────────────────────────────────────

const Block = ({ block, accent, fontScale }) => {
  if (block.kind === 'p') {
    return (
      <p className="cjk" style={{
        margin:'0 0 1.4em',color:'var(--fg)',opacity:.92,textWrap:'pretty',
      }}>{block.text}</p>
    );
  }
  if (block.kind === 'verse') {
    return (
      <div style={{
        margin:'2.4em 0',padding:'24px 0 28px',textAlign:'center',
        borderTop:`.5px solid ${accent}33`,borderBottom:`.5px solid ${accent}33`,
      }}>
        <div className="cjk" style={{
          fontSize:`${28 * fontScale}px`,letterSpacing:'.16em',lineHeight:1.5,
          color:'var(--fg)',
        }}>{block.text}</div>
        {block.source && (
          <div className="mono" style={{
            fontSize:10,letterSpacing:'.28em',color:accent,opacity:.7,marginTop:14,
          }}>— {block.source}</div>
        )}
      </div>
    );
  }
  if (block.kind === 'pullquote') {
    return (
      <blockquote className="cjk" style={{
        margin:'2em 0',padding:'4px 0 4px 22px',
        borderLeft:`2px solid ${accent}`,
        fontSize:`${20 * fontScale}px`,lineHeight:1.6,letterSpacing:'.04em',
        color:'var(--fg)',fontStyle:'normal',
        textWrap:'pretty',
      }}>{block.text}</blockquote>
    );
  }
  if (block.kind === 'fig') {
    return (
      <figure style={{margin:'2.2em 0'}}>
        <div style={{
          width:'100%',aspectRatio:'4 / 3',
          background:'repeating-linear-gradient(135deg, rgba(170,183,176,.07) 0 10px, rgba(170,183,176,.03) 10px 20px)',
          border:'.5px dashed rgba(170,183,176,.3)',
          borderRadius:3,
          display:'grid',placeItems:'center',padding:24,
        }}>
          <span className="mono" style={{
            fontSize:10,letterSpacing:'.2em',color:'var(--fg-2)',opacity:.65,
            textAlign:'center',lineHeight:1.6,
          }}>{block.placeholder}</span>
        </div>
        {block.caption && (
          <figcaption className="cjk" style={{
            marginTop:10,fontSize:12,lineHeight:1.6,
            color:'var(--fg-2)',opacity:.75,
            paddingLeft:14,borderLeft:`1px solid ${accent}55`,
          }}>{block.caption}</figcaption>
        )}
      </figure>
    );
  }
  return null;
};

// ── prev / next ────────────────────────────────────────────────────────────

const PrevNext = ({ articleId, accent, onOpen }) => {
  const { prev, next } = getAdjacent(articleId);
  return (
    <nav style={{
      maxWidth:780,margin:'80px auto 0',padding:'40px 32px 28px',
      borderTop:'.5px dashed rgba(170,183,176,.18)',
      display:'grid',gridTemplateColumns:'1fr 1fr',gap:24,
    }}>
      <PrevNextLink dir="prev" article={prev} accent={accent} onOpen={onOpen}/>
      <PrevNextLink dir="next" article={next} accent={accent} onOpen={onOpen}/>
    </nav>
  );
};

const PrevNextLink = ({ dir, article, accent, onOpen }) => {
  const isPrev = dir === 'prev';
  if (!article) {
    return (
      <div style={{
        textAlign: isPrev ? 'left' : 'right',
        color:'var(--fg-2)',opacity:.3,
      }}>
        <div className="mono" style={{fontSize:9,letterSpacing:'.28em'}}>
          {isPrev ? '← 已是最早' : '已是最新 →'}
        </div>
      </div>
    );
  }
  return (
    <button onClick={() => onOpen(article.id)} style={{
      textAlign: isPrev ? 'left' : 'right',
      padding:0,background:'none',border:0,cursor:'pointer',
    }}>
      <div className="mono" style={{
        fontSize:9,letterSpacing:'.28em',color:accent,opacity:.8,marginBottom:8,
      }}>
        {isPrev ? '← 上一篇' : '下一篇 →'}
      </div>
      <div className="cjk" style={{
        fontSize:16,letterSpacing:'.04em',color:'var(--fg)',
        opacity:.9,textWrap:'balance',lineHeight:1.4,
      }}>{article.title}</div>
      <div className="mono" style={{
        fontSize:9,letterSpacing:'.18em',color:'var(--fg-2)',opacity:.5,marginTop:6,
      }}>{article.date}</div>
    </button>
  );
};

// ── side menu ──────────────────────────────────────────────────────────────

const SideMenu = ({ open, currentArticleId, onDismiss, onHome, onOpen }) => {
  const [search, setSearch] = React.useState('');
  const latest = getLatestPerSection();
  const filtered = search.trim().length === 0
    ? latest
    : ARTICLES.filter(a =>
        a.title.toLowerCase().includes(search.toLowerCase()) ||
        (a.subtitle || '').toLowerCase().includes(search.toLowerCase()))
        .map(a => ({ sectionId:a.section, article:a }));

  return (
    <>
      <div onClick={onDismiss} style={{
        position:'fixed',inset:0,zIndex:62,
        background: open ? 'rgba(7,17,31,.55)' : 'transparent',
        backdropFilter: open ? 'blur(3px)' : 'none',
        WebkitBackdropFilter: open ? 'blur(3px)' : 'none',
        pointerEvents: open ? 'auto' : 'none',
        transition:'background .35s ease, backdrop-filter .35s ease',
      }}/>
      <aside aria-hidden={!open} style={{
        position:'fixed',top:0,left:0,bottom:0,zIndex:63,
        width:'min(380px, 86vw)',
        background:'linear-gradient(180deg, rgba(13,27,42,.97), rgba(7,17,31,.98))',
        borderRight:'.5px solid rgba(125,211,199,.18)',
        boxShadow:'24px 0 60px rgba(0,0,0,.55)',
        transform: open ? 'translateX(0)' : 'translateX(-102%)',
        transition:'transform .5s cubic-bezier(.4,.2,.2,1)',
        display:'flex',flexDirection:'column',
      }}>
        {/* header */}
        <div style={{padding:'24px 28px 18px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <div>
            <div className="mono" style={{fontSize:10,letterSpacing:'.32em',color:'var(--fg-2)',opacity:.7}}>
              ORBIT · OF · ME
            </div>
            <div className="cjk" style={{fontSize:13,letterSpacing:'.22em',color:'var(--fg)',opacity:.85,marginTop:6}}>
              我 的 山 系
            </div>
          </div>
          <button onClick={onDismiss} aria-label="關閉選單" style={{
            width:32,height:32,borderRadius:'50%',
            border:'.5px solid rgba(170,183,176,.25)',
            color:'var(--fg-2)',fontSize:14,
            display:'grid',placeItems:'center',
          }}>✕</button>
        </div>

        {/* back home */}
        <button onClick={onHome} style={{
          margin:'12px 20px 0',padding:'14px 16px',
          display:'flex',alignItems:'center',gap:12,
          border:'.5px solid rgba(232,121,62,.35)',
          background:'rgba(232,121,62,.06)',
          borderRadius:8,
          color:'var(--fg)',textAlign:'left',
        }}>
          <span style={{
            display:'inline-block',width:8,height:8,borderRadius:'50%',
            background:'var(--ember)',boxShadow:'0 0 10px var(--ember)',
          }}/>
          <span className="cjk" style={{fontSize:14,letterSpacing:'.16em'}}>
            ← 回首頁
          </span>
          <span className="latin" style={{fontSize:11,color:'var(--fg-2)',marginLeft:'auto',opacity:.7}}>
            orbit
          </span>
        </button>

        {/* search */}
        <div style={{padding:'18px 20px 8px'}}>
          <div className="mono" style={{
            fontSize:9,letterSpacing:'.28em',color:'var(--fg-2)',opacity:.55,marginBottom:8,
          }}>SEARCH · 搜尋</div>
          <input
            type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="關鍵字、標題、地點…"
            style={{
              width:'100%',padding:'10px 12px',
              background:'rgba(13,27,42,.55)',
              border:'.5px solid rgba(170,183,176,.18)',
              borderRadius:6,
              color:'var(--fg)',font:'400 13px/1.4 "Noto Serif TC", serif',
              outline:'none',
            }}
            onFocus={e => e.target.style.borderColor='rgba(125,211,199,.5)'}
            onBlur={e => e.target.style.borderColor='rgba(170,183,176,.18)'}
          />
        </div>

        {/* section list */}
        <div style={{
          flex:1,overflowY:'auto',padding:'8px 20px 28px',
          scrollbarWidth:'thin',scrollbarColor:'rgba(170,183,176,.18) transparent',
        }}>
          <div className="mono" style={{
            fontSize:9,letterSpacing:'.28em',color:'var(--fg-2)',opacity:.55,
            margin:'12px 0',
          }}>
            {search.trim().length === 0 ? '其他節點 · 最新一篇' : `搜尋結果 · ${filtered.length} 篇`}
          </div>
          {filtered.length === 0 && (
            <div className="cjk" style={{fontSize:13,color:'var(--fg-2)',opacity:.5,padding:'14px 0'}}>
              沒有結果。
            </div>
          )}
          {filtered.map(({ sectionId, article }) => (
            <button key={article.id}
              onClick={() => onOpen(article.id)}
              disabled={article.id === currentArticleId}
              style={{
                width:'100%',padding:'14px 14px',marginBottom:6,
                display:'grid',gridTemplateColumns:'auto 1fr',gap:12,alignItems:'flex-start',
                background: article.id === currentArticleId ? 'rgba(125,211,199,.06)' : 'transparent',
                border:'.5px solid rgba(170,183,176,.1)',
                borderRadius:6,textAlign:'left',
                opacity: article.id === currentArticleId ? .55 : 1,
                cursor: article.id === currentArticleId ? 'default' : 'pointer',
              }}>
              <span style={{
                display:'inline-block',width:8,height:8,borderRadius:'50%',marginTop:6,
                background: sectionAccent(sectionId),
                boxShadow:`0 0 8px ${sectionAccent(sectionId)}`,
              }}/>
              <div>
                <div style={{display:'flex',gap:8,alignItems:'baseline',marginBottom:4}}>
                  <span className="cjk" style={{
                    fontSize:12,letterSpacing:'.2em',color:sectionAccent(sectionId),
                  }}>{sectionCjk(sectionId)}</span>
                  <span className="mono" style={{
                    fontSize:9,letterSpacing:'.18em',color:'var(--fg-2)',opacity:.5,
                  }}>{sectionLatin(sectionId).toUpperCase()}</span>
                </div>
                <div className="cjk" style={{
                  fontSize:14,letterSpacing:'.02em',color:'var(--fg)',
                  opacity:.92,lineHeight:1.4,
                  textWrap:'balance',
                }}>{article.title}</div>
                <div className="mono" style={{
                  fontSize:9,letterSpacing:'.18em',color:'var(--fg-2)',opacity:.5,marginTop:6,
                }}>{article.date}</div>
              </div>
            </button>
          ))}
        </div>

        <div style={{padding:'14px 28px',
          borderTop:'.5px dashed rgba(170,183,176,.14)',
          fontSize:9,letterSpacing:'.24em',
          color:'var(--fg-2)',opacity:.45,
          fontFamily:'IBM Plex Mono, monospace',
        }}>
          ESC · CLOSE / ← → · 上下篇
        </div>
      </aside>
    </>
  );
};

// ── icons + helpers ────────────────────────────────────────────────────────

const MenuIcon = () => (
  <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
    <line x1="0" y1="1" x2="16" y2="1" stroke="currentColor" strokeWidth="1.2"/>
    <line x1="0" y1="6" x2="12" y2="6" stroke="currentColor" strokeWidth="1.2"/>
    <line x1="0" y1="11" x2="16" y2="11" stroke="currentColor" strokeWidth="1.2"/>
  </svg>
);

function sectionAccent(id) {
  return ({
    trail:'#6F8F72', ground:'#6F8F72',
    sutra:'#7DD3C7', library:'#7DD3C7',
    work:'#E8793E',
  })[id] || '#7DD3C7';
}
function sectionAccentName(id) {
  return ({
    trail:'moss', ground:'moss',
    sutra:'teal', library:'teal',
    work:'ember',
  })[id] || 'teal';
}
function sectionCjk(id) {
  return ({
    trail:'山徑', ground:'地土', sutra:'經', library:'書庫', work:'專案',
  })[id] || '';
}
function sectionLatin(id) {
  return ({
    trail:'Trail', ground:'Ground', sutra:'Sutra', library:'Library', work:'My Work',
  })[id] || '';
}

Object.assign(window, { ReadingPage });

// ── ReadingApp ─────────────────────────────────────────────────────────────
// Standalone shell for reading.html. Reads ?id= from URL, mounts atmosphere
// + resting moth + the page, and routes prev/next/menu through window.__navigate
// so nav.js can fade the page-transition overlay before swapping pages.

function ReadingApp() {
  const [t, setTweak] = useTweaks(/*EDITMODE-BEGIN*/{
    "readingFontScale": 1,
    "readingLeading": 1.85,
    "readingStars": 0.7,
    "readingMist": 0.6
  }/*EDITMODE-END*/);
  const params = new URLSearchParams(window.location.search);
  const articleId = params.get('id');
  const article = articleId ? getArticle(articleId) : null;

  const openArticle = (id) => window.__navigate(`reading.html?id=${encodeURIComponent(id)}`);
  const closeToSection = () => {
    if (article) window.__navigate(`index.html?open=${article.section}`);
    else window.__navigate('index.html');
  };

  const tweaksPanel = (
    <TweaksPanel title="Tweaks · 閱讀">
      <TweakSection label="Reading · 閱讀"/>
      <TweakSlider label="Font scale" value={t.readingFontScale} min={0.85} max={1.4} step={0.05}
                   onChange={v => setTweak('readingFontScale', v)} unit="×"/>
      <TweakSlider label="Line height" value={t.readingLeading} min={1.5} max={2.2} step={0.05}
                   onChange={v => setTweak('readingLeading', v)}/>
      <TweakSection label="Atmosphere · 大氣"/>
      <TweakSlider label="Stars" value={Math.round(t.readingStars*100)} min={0} max={100}
                   onChange={v => setTweak('readingStars', v/100)} unit="%"/>
      <TweakSlider label="Mist" value={Math.round(t.readingMist*100)} min={0} max={100}
                   onChange={v => setTweak('readingMist', v/100)} unit="%"/>
    </TweaksPanel>
  );

  if (!article) {
    return (
      <>
        <Atmosphere stars={t.readingStars} mist={t.readingMist} contour={0.45} mountains={0.85}/>
        <div style={{
          position:'fixed',inset:0,display:'grid',placeItems:'center',padding:32,
        }}>
          <div style={{textAlign:'center'}}>
            <div className="mono" style={{
              fontSize:10,letterSpacing:'.32em',color:'var(--ember)',opacity:.85,marginBottom:14,
            }}>// 404 · NOT FOUND</div>
            <h1 className="cjk" style={{
              fontSize:32,fontWeight:400,letterSpacing:'.06em',margin:'0 0 18px',
            }}>找不到這篇</h1>
            <p className="cjk" style={{
              margin:'0 0 28px',color:'var(--fg-2)',maxWidth:'36ch',
            }}>可能還沒寫，或者你迷路了。苔苔說沒關係，迷路也算一種旅行。</p>
            <button onClick={() => window.__navigate('index.html')} style={{
              padding:'10px 18px',borderRadius:999,
              border:'.5px solid rgba(232,121,62,.45)',
              background:'rgba(232,121,62,.08)',color:'var(--fg)',
            }}>
              <span className="cjk" style={{fontSize:13,letterSpacing:'.2em'}}>← 回首頁</span>
            </button>
          </div>
        </div>
        {tweaksPanel}
      </>
    );
  }

  return (
    <>
      <Atmosphere stars={t.readingStars} mist={t.readingMist} contour={0.5} mountains={0.85}/>
      <SpiritGuide form="tai" enableSpeech={false} resting={true}/>
      <ReadingPage
        articleId={articleId}
        fontScale={t.readingFontScale}
        leading={t.readingLeading}
        onOpen={openArticle}
        onClose={closeToSection}
        onHome={() => window.__navigate('index.html')}
      />
      {tweaksPanel}
    </>
  );
}

// Mount as a standalone app when this script is loaded by reading.html.
// (index.html doesn't mount us — it uses ReadingPage as a child component only,
// which it no longer does after the standalone refactor, but the export stays
// for any future in-page reuse.)
if (document.getElementById('root') && !window.__readingMounted) {
  window.__readingMounted = true;
  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(<ReadingApp/>);
}
