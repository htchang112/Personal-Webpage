// panel.jsx — peek drawer for a section. Slides in from the right.
// Content is placeholder per the brief — user will supply real entries later.

const SECTION_CONTENT = {
  trail: {
    cjk:'山徑', latin:'Trail', tag:'TRL',
    tagline:'高山步道、稜線、風與腳底的對話。',
    intro:'紀錄走過的台灣高山。海拔、天氣、心情、和路上的微小事件。每一條路線會附上一張現場照、地形概要、和一段不太正經的反省。',
    chips:['百岳', '中級山', '溯溪', '單攻', '縱走'],
    entries:[
      { articleId:'yushan-2025-11', date:'2025-11-08', alt:'3,952m', route:'玉山主峰', condition:'晴，風 12kt', note:'稜上看見薄霧像一張軟掉的紙。', photo:'snow ridge · pre-dawn' },
      { date:'2025-10-22', alt:'3,402m', route:'雪山主東', condition:'多雲，5°C', note:'圈谷裡比我記得的更安靜。', photo:'glacial cirque · midday' },
      { date:'2025-09-14', alt:'2,880m', route:'合歡群峰', condition:'晴，無風', note:'第一次帶相機沒拿出來。', photo:'open ridge · golden hour' },
    ],
  },
  ground: {
    cjk:'地土', latin:'Ground', tag:'GRD',
    tagline:'土壤、季節、人與地的連結。',
    intro:'關於土地的零碎觀察。從小農、復育、原住民傳統，到自己院子那盆死了三次的蕨。',
    chips:['土壤', '節氣', '原民知識', '小農', '城市野地'],
    entries:[
      { articleId:'ground-placeholder', date:'2025-11-01', tag:'季節', title:'立冬：泥土的味道變了', note:'今天踩到的土聞起來比上個月酸一點，葉子分解得更深。' },
      { date:'2025-10-12', tag:'復育', title:'拜訪南投的霧林咖啡園', note:'他們把雜草留下來餵土。半年內鳥種從 4 種變成 11 種。' },
      { date:'2025-09-05', tag:'紀錄', title:'院子那盆腎蕨第四次活回來', note:'我覺得它在嘲笑我。' },
    ],
  },
  sutra: {
    cjk:'經', latin:'Sutra', tag:'STR',
    tagline:'每日讀經、抄寫與心得。',
    intro:'每天清晨讀一段，抄一行，留一個問句。不是要參透，是要練習慢一點。',
    chips:['金剛經', '心經', '六祖壇經', '阿含經', '密勒日巴'],
    entries:[
      { articleId:'wuzhu-2025-11-22', date:'2025-11-22', verse:'應無所住而生其心', source:'金剛經', reflect:'最近的「住」是手機。早上六點前不開，試十四天。' },
      { date:'2025-11-21', verse:'色不異空，空不異色', source:'心經', reflect:'走在霧裡，空和色之間沒有時差。' },
      { date:'2025-11-20', verse:'不思善，不思惡', source:'六祖壇經', reflect:'寫到一半發現我又在分。' },
    ],
  },
  library: {
    cjk:'書庫', latin:'Library', tag:'LIB',
    tagline:'讀過、想再讀、和正在讀的書。',
    intro:'書、筆記、引文。沒有書評，只有摺角、底線、和我為什麼會被那一行擊中的小理由。',
    chips:['讀過 · 89', '在讀 · 24', '想讀 · 41', '重讀 · 12'],
    entries:[
      { articleId:'library-placeholder', status:'在讀',  title:'A Field Guide to Getting Lost', author:'Rebecca Solnit', quote:'迷路本身可能就是目的。' },
      { status:'讀過', title:'雪山書',                          author:'劉克襄',        quote:'山不需要我們，但我們需要記住山。' },
      { status:'想讀', title:'The Snow Leopard',                author:'Peter Matthiessen', quote:'—'},
      { status:'重讀', title:'Mountains of the Mind',           author:'Robert Macfarlane', quote:'高度，是被我們想像出來的距離。' },
    ],
  },
  work: {
    cjk:'專案', latin:'My Work', tag:'WRK',
    tagline:'事業、工作、現在正在做的事情。',
    intro:'這裡是工作上的紀錄區。客戶案、個人專案、研究筆記、想嘗試的點子。寫給未來的自己看：當時為什麼這麼做、學到什麼、下一步往哪裡。',
    chips:['進行中 · 4', '已交付 · 11', '構想中 · 7', '暫停 · 3'],
    entries:[
      { articleId:'work-placeholder', status:'進行中', period:'2025 Q4 – ongoing', role:'Product Design Lead',
        title:'某金融科技 App 重新設計',
        note:'從研究到 IA 重整。目前在第二輪 prototype 測試。',
        tags:['Fintech','iOS','Research'] },
      { status:'進行中', period:'2025.09 – 2026.02', role:'Solo · side',
        title:'山徑日誌（這個網站）',
        note:'把這幾年的山、書、經文整理進一個小宇宙。',
        tags:['Personal','Web','Slow'] },
      { status:'已交付', period:'2025.03 – 08', role:'Design Consultant',
        title:'NPO 環境教育平台',
        note:'六個月內把訪客留存從 12% 拉到 38%。',
        tags:['NPO','Education','Case study'] },
      { status:'構想中', period:'someday',         role:'TBD',
        title:'高山步道離線地圖工具',
        note:'手機沒訊號還能看等高線、回程路徑、天氣窗。',
        tags:['Outdoor','PWA','Sketch'] },
    ],
  },
};

const DetailPanel = ({ sectionId, onClose, onOpenArticle }) => {
  // mount/unmount on sectionId — animate in/out via transition on a key change
  const content = sectionId ? SECTION_CONTENT[sectionId] : null;
  const open = !!sectionId;

  // escape to close
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <>
      {/* scrim — clicking outside closes */}
      <div onClick={onClose} style={{
        position:'fixed',inset:0,zIndex:60,
        background: open ? 'rgba(7,17,31,.45)' : 'transparent',
        backdropFilter: open ? 'blur(2px)' : 'none',
        WebkitBackdropFilter: open ? 'blur(2px)' : 'none',
        pointerEvents: open ? 'auto' : 'none',
        transition:'background .35s ease, backdrop-filter .35s ease',
      }}/>
      <aside aria-hidden={!open} style={{
        position:'fixed',top:0,right:0,bottom:0,zIndex:61,
        width:'min(520px, 92vw)',
        background:'linear-gradient(180deg, rgba(13,27,42,.96), rgba(7,17,31,.97))',
        borderLeft:'.5px solid rgba(125,211,199,.18)',
        boxShadow:'-24px 0 60px rgba(0,0,0,.55)',
        transform: open ? 'translateX(0)' : 'translateX(102%)',
        transition:'transform .5s cubic-bezier(.4,.2,.2,1)',
        display:'flex',flexDirection:'column',overflow:'hidden',
      }}>
        {content && <PanelInner key={sectionId} content={content} onClose={onClose} onOpenArticle={onOpenArticle}/>}
      </aside>
    </>
  );
};

const PanelInner = ({ content, onClose, onOpenArticle }) => {
  return (
    <>
      {/* header */}
      <div style={{
        position:'relative',padding:'28px 32px 18px',
        borderBottom:'.5px dashed rgba(170,183,176,.18)',
      }}>
        <div className="mono" style={{
          fontSize:10,letterSpacing:'.32em',color:'var(--teal)',opacity:.75,marginBottom:14,
        }}>
          // {content.tag} · SECTION
        </div>
        <div style={{display:'flex',alignItems:'baseline',gap:16,flexWrap:'wrap'}}>
          <h2 className="cjk" style={{
            margin:0,fontSize:46,fontWeight:400,letterSpacing:'.08em',
            color:'var(--fg)',
          }}>{content.cjk}</h2>
          <span className="latin" style={{
            fontSize:22,color:'var(--fg-2)',
          }}>{content.latin}</span>
        </div>
        <p className="cjk" style={{
          marginTop:14,marginBottom:0,
          fontSize:15,lineHeight:1.7,color:'var(--fg-2)',
          maxWidth:'42ch',textWrap:'pretty',
        }}>{content.tagline}</p>

        <button onClick={onClose} aria-label="關閉" style={{
          position:'absolute',right:20,top:20,
          width:32,height:32,borderRadius:'50%',
          border:'.5px solid rgba(170,183,176,.25)',
          color:'var(--fg-2)',fontSize:14,
          display:'grid',placeItems:'center',
        }}>✕</button>
      </div>

      {/* scrolling body */}
      <div style={{padding:'24px 32px 80px',overflowY:'auto',flex:1}}>
        <p className="cjk" style={{
          marginTop:0,fontSize:14,lineHeight:1.85,color:'var(--fg)',
          opacity:.86,maxWidth:'46ch',textWrap:'pretty',
        }}>
          {content.intro}
        </p>

        {/* chips */}
        {content.chips && (
          <div style={{display:'flex',flexWrap:'wrap',gap:6,marginTop:18}}>
            {content.chips.map(c => (
              <span key={c} className="mono" style={{
                fontSize:10,letterSpacing:'.16em',
                padding:'5px 10px',borderRadius:'999px',
                border:'.5px solid rgba(170,183,176,.25)',
                color:'var(--fg-2)',
              }}>{c}</span>
            ))}
          </div>
        )}

        <div style={{marginTop:30}}>
          <SectionLabel>近期 · Latest</SectionLabel>
          {content.tag === 'TRL' && <TrailEntries entries={content.entries} onOpenArticle={onOpenArticle}/>}
          {content.tag === 'GRD' && <GroundEntries entries={content.entries} onOpenArticle={onOpenArticle}/>}
          {content.tag === 'STR' && <SutraEntries entries={content.entries} onOpenArticle={onOpenArticle}/>}
          {content.tag === 'LIB' && <LibraryEntries entries={content.entries} onOpenArticle={onOpenArticle}/>}
          {content.tag === 'WRK' && <WorkEntries entries={content.entries} onOpenArticle={onOpenArticle}/>}
        </div>

        {/* footer */}
        <div className="mono" style={{
          marginTop:40,fontSize:10,letterSpacing:'.2em',
          color:'var(--fg-2)',opacity:.4,
        }}>
          // 此區內容待補 · placeholder entries
        </div>
      </div>
    </>
  );
};

const SectionLabel = ({ children }) => (
  <div className="mono" style={{
    fontSize:10,letterSpacing:'.28em',color:'var(--fg-2)',
    opacity:.6,paddingBottom:10,
    borderBottom:'.5px solid rgba(170,183,176,.12)',
    marginBottom:16,
  }}>{children}</div>
);

/* ── per-section entry layouts ────────────────────────────────────────── */

// Wraps an entry so it becomes a click target when it has an articleId.
const EntryArticle = ({ articleId, onOpenArticle, style, children }) => {
  const clickable = !!articleId && !!onOpenArticle;
  const [hover, setHover] = React.useState(false);
  return (
    <article
      onClick={clickable ? () => onOpenArticle(articleId) : undefined}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        ...style,
        cursor: clickable ? 'pointer' : 'default',
        transition: 'transform .25s ease, background .25s ease',
        ...(clickable && hover ? { transform:'translateX(4px)' } : {}),
      }}>
      {children}
    </article>
  );
};

const ReadMore = ({ accent = 'var(--fg-2)' }) => (
  <div className="mono" style={{
    marginTop:10,fontSize:9,letterSpacing:'.28em',
    color:accent,opacity:.85,
  }}>閱讀 ·  READ →</div>
);

const TrailEntries = ({ entries, onOpenArticle }) => (
  <div style={{display:'flex',flexDirection:'column',gap:18}}>
    {entries.map((e,i) => (
      <EntryArticle key={i} articleId={e.articleId} onOpenArticle={onOpenArticle}
        style={{
          display:'grid',gridTemplateColumns:'112px 1fr',gap:14,
          padding:'14px 0',
          borderTop: i === 0 ? 'none' : '.5px dashed rgba(170,183,176,.12)',
        }}>
        <PhotoSlot label={e.photo}/>
        <div>
          <div className="mono" style={{
            fontSize:9,letterSpacing:'.22em',color:'var(--moss)',opacity:.85,
          }}>{e.date} · {e.alt} · {e.condition}</div>
          <h3 className="cjk" style={{
            margin:'4px 0 6px',fontSize:18,fontWeight:400,letterSpacing:'.04em',
          }}>{e.route}</h3>
          <p className="cjk" style={{
            margin:0,fontSize:13,lineHeight:1.7,color:'var(--fg-2)',
            textWrap:'pretty',
          }}>{e.note}</p>
          {e.articleId && <ReadMore accent="var(--moss)"/>}
        </div>
      </EntryArticle>
    ))}
  </div>
);

const GroundEntries = ({ entries, onOpenArticle }) => (
  <div style={{display:'flex',flexDirection:'column',gap:14}}>
    {entries.map((e,i) => (
      <EntryArticle key={i} articleId={e.articleId} onOpenArticle={onOpenArticle}
        style={{
          padding:'14px 16px',borderRadius:6,
          background:'rgba(19,35,31,.55)',
          border:'.5px solid rgba(170,183,176,.1)',
        }}>
        <div style={{display:'flex',justifyContent:'space-between',gap:10,alignItems:'baseline'}}>
          <span className="cjk" style={{fontSize:11,color:'var(--moss)',letterSpacing:'.2em'}}>
            {e.tag}
          </span>
          <span className="mono" style={{fontSize:9,color:'var(--fg-2)',opacity:.5,letterSpacing:'.2em'}}>
            {e.date}
          </span>
        </div>
        <h3 className="cjk" style={{margin:'8px 0 6px',fontSize:16,fontWeight:400}}>
          {e.title}
        </h3>
        <p className="cjk" style={{margin:0,fontSize:13,lineHeight:1.7,color:'var(--fg-2)'}}>
          {e.note}
        </p>
        {e.articleId && <ReadMore accent="var(--moss)"/>}
      </EntryArticle>
    ))}
  </div>
);

const SutraEntries = ({ entries, onOpenArticle }) => (
  <div style={{display:'flex',flexDirection:'column',gap:22}}>
    {entries.map((e,i) => (
      <EntryArticle key={i} articleId={e.articleId} onOpenArticle={onOpenArticle}
        style={{
          padding:'18px 20px',borderLeft:'1px solid var(--teal)',
          background:'linear-gradient(90deg, rgba(125,211,199,.06), transparent 70%)',
        }}>
        <div className="mono" style={{
          fontSize:9,letterSpacing:'.2em',color:'var(--teal)',opacity:.75,
        }}>{e.date} · {e.source}</div>
        <blockquote className="cjk" style={{
          margin:'10px 0',fontSize:22,lineHeight:1.5,letterSpacing:'.08em',
          fontWeight:400,color:'var(--fg)',
        }}>「{e.verse}」</blockquote>
        <p className="cjk" style={{
          margin:0,fontSize:13,lineHeight:1.7,color:'var(--fg-2)',opacity:.85,
        }}>{e.reflect}</p>
        {e.articleId && <ReadMore accent="var(--teal)"/>}
      </EntryArticle>
    ))}
  </div>
);

const LibraryEntries = ({ entries, onOpenArticle }) => (
  <div style={{display:'flex',flexDirection:'column'}}>
    {entries.map((e,i) => (
      <EntryArticle key={i} articleId={e.articleId} onOpenArticle={onOpenArticle}
        style={{
          display:'grid',gridTemplateColumns:'52px 1fr auto',gap:14,
          padding:'14px 0',alignItems:'baseline',
          borderTop:'.5px dashed rgba(170,183,176,.12)',
        }}>
        <span className="mono" style={{
          fontSize:9,letterSpacing:'.18em',
          color: e.status === '在讀' ? 'var(--ember)'
               : e.status === '讀過' ? 'var(--moss)'
               : e.status === '重讀' ? 'var(--teal)'
               : 'var(--fg-2)',
          opacity:.85,
        }}>{e.status}</span>
        <div>
          <div className="cjk" style={{fontSize:15,letterSpacing:'.02em'}}>
            {e.title}
          </div>
          <div className="latin" style={{fontSize:12,color:'var(--fg-2)',marginTop:2}}>
            {e.author}
          </div>
          {e.quote && e.quote !== '—' && (
            <div className="cjk" style={{
              marginTop:8,fontSize:12,lineHeight:1.6,color:'var(--fg-2)',
              opacity:.75,fontStyle:'italic',
            }}>“{e.quote}”</div>
          )}
          {e.articleId && <ReadMore accent="var(--teal)"/>}
        </div>
      </EntryArticle>
    ))}
  </div>
);

const GuideEntries = ({ whispers }) => (
  <div style={{display:'flex',flexDirection:'column',gap:10}}>
    <p className="cjk" style={{
      margin:0,fontSize:13,lineHeight:1.85,color:'var(--fg-2)',
      maxWidth:'46ch',textWrap:'pretty',
    }}>
      它有時候會說話。下面是最近說過的：
    </p>
    {whispers.map((w,i) => (
      <div key={i} style={{
        padding:'12px 16px',
        background:'rgba(35,26,46,.5)',
        borderRadius:'2px 12px 12px 12px',
        border:'.5px solid rgba(232,121,62,.15)',
      }}>
        <span className="cjk" style={{fontSize:13,lineHeight:1.65,color:'var(--fg)',opacity:.9}}>
          {w}
        </span>
      </div>
    ))}
  </div>
);

const WorkEntries = ({ entries, onOpenArticle }) => {
  const statusColor = (s) => ({
    '進行中':'var(--ember)',
    '已交付':'var(--moss)',
    '構想中':'var(--teal)',
    '暫停':'var(--fg-2)',
  }[s] || 'var(--fg-2)');
  return (
    <div style={{display:'flex',flexDirection:'column'}}>
      {entries.map((e,i) => (
        <EntryArticle key={i} articleId={e.articleId} onOpenArticle={onOpenArticle}
          style={{
            padding:'18px 0',
            borderTop: i === 0 ? 'none' : '.5px dashed rgba(170,183,176,.14)',
          }}>
          <div style={{display:'flex',justifyContent:'space-between',gap:10,alignItems:'baseline',marginBottom:8}}>
            <span className="mono" style={{
              fontSize:10,letterSpacing:'.22em',color:statusColor(e.status),
            }}>● {e.status}</span>
            <span className="mono" style={{
              fontSize:9,letterSpacing:'.18em',color:'var(--fg-2)',opacity:.6,
            }}>{e.period}</span>
          </div>
          <h3 className="cjk" style={{
            margin:'0 0 4px',fontSize:17,fontWeight:400,letterSpacing:'.03em',
          }}>{e.title}</h3>
          <div className="latin" style={{fontSize:11,color:'var(--fg-2)',opacity:.7,marginBottom:8}}>
            {e.role}
          </div>
          <p className="cjk" style={{
            margin:0,fontSize:13,lineHeight:1.7,color:'var(--fg-2)',
            textWrap:'pretty',
          }}>{e.note}</p>
          <div style={{display:'flex',flexWrap:'wrap',gap:6,marginTop:10}}>
            {e.tags.map(t => (
              <span key={t} className="mono" style={{
                fontSize:9,letterSpacing:'.14em',
                padding:'3px 8px',borderRadius:'2px',
                background:'rgba(170,183,176,.06)',
                color:'var(--fg-2)',opacity:.85,
              }}>{t}</span>
            ))}
          </div>
          {e.articleId && <ReadMore accent="var(--ember)"/>}
        </EntryArticle>
      ))}
    </div>
  );
};

const PhotoSlot = ({ label }) => (
  <div style={{
    width:'100%',aspectRatio:'1 / 1',
    background:'repeating-linear-gradient(135deg, rgba(170,183,176,.06) 0 6px, rgba(170,183,176,.02) 6px 12px)',
    border:'.5px dashed rgba(170,183,176,.22)',
    borderRadius:3,
    display:'grid',placeItems:'center',padding:6,textAlign:'center',
  }}>
    <span className="mono" style={{
      fontSize:8,letterSpacing:'.14em',color:'var(--fg-2)',opacity:.55,lineHeight:1.3,
    }}>{label}</span>
  </div>
);

Object.assign(window, { DetailPanel });
