// articles.js — sample article data + helpers.
// Each article references a sectionId; the section's accent color is looked up via
// SECTIONS in orbit.jsx (window.SECTIONS) at render time so we don't duplicate.

const ARTICLES = [
  // ── 山徑 / Trail — with photo figures ─────────────────────────────────────
  {
    id:'yushan-2025-11',
    section:'trail',
    title:'玉山主峰，雪後',
    subtitle:'抵達不是重點，雪上行走是。',
    date:'2025-11-08',
    meta:[
      { tag:'LOC', label:'地點', value:'玉山國家公園 · 排雲山莊起登' },
      { tag:'ALT', label:'海拔', value:'3,952 m' },
      { tag:'WX',  label:'天氣', value:'晴 / 風 12 kt / −8°C' },
      { tag:'DUR', label:'歷時', value:'12 h 40 min' },
    ],
    body:[
      { kind:'p', text:'四點半從排雲出發。頭燈光圈裡能看見的，是前一天午後落下、被風重新整理過的薄雪——不深，但每一步踩下去，會發出一種乾燥的、像撕紙的聲音。' },
      { kind:'p', text:'凌晨的稜線比想像中安靜。十一月初的山，遊客還沒完全回來，整段風口只有我和同伴的呼吸聲，加上冰爪敲到岩石的金屬叩。' },
      { kind:'fig', placeholder:'pre-dawn ridge · headlamps · rime ice on rocks', caption:'四點五十分，主東叉路口。風從圈谷裡升上來。' },
      { kind:'p', text:'天亮前最後一段碎石坡。我有意放慢，因為知道一旦上到主峰，太陽會把整座山的耐心都收走，回程必須用同樣的速度倒帶。' },
      { kind:'pullquote', text:'山徑不保證抵達真相，但會讓腳底比較誠實。' },
      { kind:'p', text:'六點十二分到頂。沒有預期的那種「終於」。比較像是一種「對，就是這裡」。雲海在東側一千公尺以下，南峰看起來像一張被剪下來貼回去的紙。' },
      { kind:'fig', placeholder:'summit cairn · cloud sea east · south peak silhouette', caption:'頂上的三角點，被前人留下的繩結擦得發亮。' },
      { kind:'p', text:'回程的雪比上行時更亮。走在自己幾小時前的腳印上，是這趟意外的安慰——像在跟過去的自己打招呼，但他已經比現在的我更累了。' },
      { kind:'p', text:'下山到塔塔加時，相機還在背包裡。今天第一次帶相機沒拿出來。' },
    ],
  },

  // ── 經 / Sutra — pure text ────────────────────────────────────────────────
  {
    id:'wuzhu-2025-11-22',
    section:'sutra',
    title:'應無所住而生其心',
    subtitle:'今天的「住」是什麼？',
    date:'2025-11-22',
    meta:[
      { tag:'SRC', label:'出處', value:'金剛經 · 第十品 莊嚴淨土分' },
      { tag:'HR',  label:'時刻', value:'04:30 — 05:10' },
      { tag:'DAY', label:'第', value:'第 41 日' },
    ],
    body:[
      { kind:'verse', text:'應無所住而生其心', source:'《金剛經》' },
      { kind:'p', text:'抄了第三遍。今天抄到第三遍才看見「應」這個字——不是「應該」的應，是「呼應」的應。一直以為這句話在叫人「不要住」，但它其實是說：心要在「無所住」這個狀態裡，去呼應、去回應。' },
      { kind:'p', text:'差別很大。「不要住」是禁止；「住於無所住而生心」是描述。前者讓人緊張，後者讓人鬆開。' },
      { kind:'pullquote', text:'最近的「住」是手機。早上六點前不開。試十四天。' },
      { kind:'p', text:'今天的住，是不是手機？昨天設了一個小規矩：早上六點前不開手機。執行兩天，發現自己會用其他東西替代——盯著天花板、整理書架、研究馬克杯把手的角度。住，會自動找下一個容器。' },
      { kind:'p', text:'也許「無所住」不是清空容器，是讓自己不必要某一個容器。容器一直在，只是不再黏。' },
      { kind:'p', text:'六祖那個版本的故事是：他聽見這句就開悟了。我抄了四十一天，到第四十一天才開始看清楚這個句子的句法。慢，但這也算一種誠實。' },
      { kind:'p', text:'明天繼續抄。' },
    ],
  },

  // placeholders for the other three nodes so prev/next + side menu have something to point at
  {
    id:'ground-placeholder',
    section:'ground',
    title:'立冬：泥土的味道變了',
    subtitle:'今天踩到的土，比上個月酸一點。',
    date:'2025-11-01',
    meta:[
      { tag:'SES', label:'節氣', value:'立冬' },
      { tag:'LOC', label:'地點', value:'院子 · 北側' },
    ],
    body:[
      { kind:'p', text:'（內容待補。本日記錄關於土壤酸度、葉子分解、和秋冬交界處植物群落的微小變化。）' },
    ],
  },
  {
    id:'library-placeholder',
    section:'library',
    title:'A Field Guide to Getting Lost · 摺角第三次',
    subtitle:'Rebecca Solnit · 重讀',
    date:'2025-11-15',
    meta:[
      { tag:'STATUS', label:'狀態', value:'重讀' },
      { tag:'AUTH',   label:'作者', value:'Rebecca Solnit' },
    ],
    body:[
      { kind:'p', text:'（內容待補。本書讀第三次的筆記，關於迷路本身可能就是目的的這個論點。）' },
    ],
  },
  {
    id:'work-placeholder',
    section:'work',
    title:'某金融科技 App 重新設計 · 第二輪原型',
    subtitle:'從 IA 重整到第二輪可用性測試的紀錄',
    date:'2025-11-19',
    meta:[
      { tag:'STATUS',  label:'狀態', value:'進行中' },
      { tag:'PERIOD',  label:'期間', value:'2025 Q4 – ongoing' },
      { tag:'ROLE',    label:'角色', value:'Product Design Lead' },
    ],
    body:[
      { kind:'p', text:'（內容待補。本紀錄關於專案脈絡、研究發現、和兩輪原型測試之間的設計決定。）' },
    ],
  },
];

const ARTICLES_BY_ID = Object.fromEntries(ARTICLES.map(a => [a.id, a]));

function getArticle(id) {
  return ARTICLES_BY_ID[id];
}

function getArticlesBySection(sectionId) {
  return ARTICLES.filter(a => a.section === sectionId);
}

function getAdjacent(articleId) {
  const a = ARTICLES_BY_ID[articleId];
  if (!a) return { prev:null, next:null };
  const sameSection = getArticlesBySection(a.section);
  const i = sameSection.findIndex(x => x.id === articleId);
  return {
    prev: i > 0 ? sameSection[i-1] : null,
    next: i < sameSection.length - 1 ? sameSection[i+1] : null,
  };
}

function getLatestPerSection() {
  // 5 cards for the side menu's "other sections" list.
  return ['trail','ground','sutra','library','work']
    .map(id => ({ sectionId:id, article:getArticlesBySection(id)[0] || null }))
    .filter(x => x.article);
}

Object.assign(window, { ARTICLES, getArticle, getArticlesBySection, getAdjacent, getLatestPerSection });
