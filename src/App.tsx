import React, { useState, useRef, createContext, useContext } from 'react';
import {
  IonApp,
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonPage,
  IonTabs,
  IonTab,
  IonTabBar,
  IonTabButton,
  IonIcon,
  IonButton,
  IonButtons,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonInput,
  IonModal,
  IonTextarea,
  IonChip,
  IonProgressBar,
  IonSearchbar,
  IonFab,
  IonFabButton,
  IonGrid,
  IonRow,
  IonCol,
  IonSpinner,
  setupIonicReact,
} from '@ionic/react';
import {
  homeOutline,
  sparklesOutline,
  peopleOutline,
  notificationsOutline,
  addOutline,
  arrowBackOutline,
  callOutline,
  checkmarkCircle,
  warningOutline,
  locationOutline,
  chatbubbleOutline,
  storefrontOutline,
  searchOutline,
  analyticsOutline,
  bulbOutline,
  cashOutline,
  documentTextOutline,
  businessOutline,
  languageOutline,
  arrowForwardOutline,
} from 'ionicons/icons';

setupIonicReact({ mode: 'ios' });

/* ─── LANG CONTEXT ───────────────────────────────────────────────────────── */
type Lang = 'ar' | 'en';
const LangCtx = createContext<{ lang: Lang; t: (ar: string, en: string) => string }>({
  lang: 'ar',
  t: (ar) => ar,
});
const useLang = () => useContext(LangCtx);

/* ─── THEME ──────────────────────────────────────────────────────────────── */
// Palette: #fffff8 (cream white), #fef1e2 (warm sand), #244039 (deep forest), #25715d (green)
const THEME = `
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700;800&display=swap');

  * { box-sizing: border-box; }

  :root {
    --n-bg:      #fffff8;
    --n-surface: #fef1e2;
    --n-dark:    #244039;
    --n-green:   #25715d;
    --n-green2:  #1d5a4a;
    --n-muted:   #6b7b74;
    --n-border:  #dde8e4;
    --n-white:   #ffffff;
    --n-red:     #c0392b;
    --n-red-bg:  #fff0f0;
    --n-green-bg:#f0fdf8;

    --ion-background-color:     #fffff8;
    --ion-background-color-rgb: 255,255,248;
    --ion-text-color:           #244039;
    --ion-text-color-rgb:       36,64,57;
    --ion-color-primary:        #25715d;
    --ion-color-primary-rgb:    37,113,93;
    --ion-color-primary-contrast: #ffffff;
    --ion-color-primary-shade:  #1d5a4a;
    --ion-color-primary-tint:   #2d8570;
    --ion-card-background:      #ffffff;
    --ion-item-background:      #ffffff;
    --ion-border-color:         #dde8e4;
    --ion-toolbar-background:   #244039;
    --ion-toolbar-color:        #fffff8;
    --ion-tab-bar-background:   #244039;
    --ion-tab-bar-color:        #7a9e95;
    --ion-tab-bar-color-selected: #fef1e2;
  }

  ion-app, ion-page {
    background: var(--n-bg) !important;
  }
  ion-content {
    --background: var(--n-bg);
  }
  ion-toolbar {
    --background: var(--n-dark);
    --color: var(--n-bg);
    --border-color: transparent;
  }
  ion-tab-bar {
    --background: var(--n-dark);
    border-top: 1px solid rgba(255,255,255,0.08);
    height: 60px;
  }
  ion-tab-button {
    --color: #7a9e95;
    --color-selected: #fef1e2;
  }
  ion-card {
    border-radius: 16px;
    box-shadow: 0 1px 6px rgba(36,64,57,0.08);
    margin: 0 0 12px;
    border: 1px solid var(--n-border);
  }
  ion-button {
    --border-radius: 12px;
    font-weight: 700;
    text-transform: none;
    letter-spacing: 0;
  }
  ion-chip {
    --background: var(--n-bg);
    --color: var(--n-muted);
    border: 1.5px solid var(--n-border);
    border-radius: 20px;
    font-weight: 600;
  }
  ion-chip.chip-sel {
    --background: var(--n-dark);
    --color: var(--n-bg);
    border-color: var(--n-dark);
  }
  ion-item {
    --background: #ffffff;
    --border-color: var(--n-border);
    --color: var(--n-dark);
  }
  ion-searchbar {
    --background: #ffffff;
    --border-radius: 12px;
    --box-shadow: 0 1px 4px rgba(36,64,57,0.08);
    --color: var(--n-dark);
    --placeholder-color: var(--n-muted);
    --icon-color: var(--n-muted);
  }

  .page-bg { --background: var(--n-bg); }

  /* typography */
  body, ion-label, ion-note, ion-title, p, span, div, button {
    font-family: 'IBM Plex Sans Arabic', 'Inter', sans-serif;
  }
  .lang-en body, .lang-en ion-label, .lang-en p, .lang-en span, .lang-en div, .lang-en button {
    font-family: 'Inter', 'IBM Plex Sans Arabic', sans-serif;
  }

  /* cards */
  .stat-card {
    background: #ffffff;
    border-radius: 16px;
    padding: 14px 10px;
    text-align: center;
    box-shadow: 0 1px 4px rgba(36,64,57,0.07);
    border: 1px solid var(--n-border);
  }
  .stat-value { font-size: 22px; font-weight: 800; }
  .stat-label { font-size: 11px; color: var(--n-muted); margin-top: 3px; }

  .svc-card {
    background: #ffffff;
    border-radius: 16px;
    padding: 18px 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    box-shadow: 0 1px 4px rgba(36,64,57,0.07);
    border: 1.5px solid var(--n-border);
    cursor: pointer;
    width: 100%;
    text-align: right;
    transition: box-shadow 0.14s, transform 0.14s;
  }
  .svc-card:active { box-shadow: 0 3px 14px rgba(36,64,57,0.14); transform: scale(0.975); }
  .svc-title { font-size: 14px; font-weight: 700; color: var(--n-dark); }
  .svc-desc  { font-size: 12px; color: var(--n-muted); }

  .svc-row {
    background: #ffffff;
    border-radius: 16px;
    padding: 16px;
    display: flex;
    align-items: center;
    gap: 14px;
    box-shadow: 0 1px 4px rgba(36,64,57,0.07);
    border: 1.5px solid var(--n-border);
    cursor: pointer;
    width: 100%;
    margin-bottom: 12px;
    transition: box-shadow 0.14s, transform 0.14s;
  }
  .svc-row:active { box-shadow: 0 3px 14px rgba(36,64,57,0.14); transform: scale(0.975); }

  .icon-circle {
    width: 46px; height: 46px; border-radius: 50%;
    background: var(--n-dark);
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }

  .post-card {
    background: #ffffff;
    border-radius: 16px;
    padding: 16px;
    margin-bottom: 12px;
    box-shadow: 0 1px 4px rgba(36,64,57,0.07);
    border: 1px solid var(--n-border);
  }
  .badge-need  { background: var(--n-red-bg);   color: var(--n-red);   font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 20px; }
  .badge-offer { background: var(--n-green-bg); color: var(--n-green); font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 20px; }

  .supplier-card {
    background: #ffffff;
    border-radius: 16px;
    padding: 16px;
    margin-bottom: 12px;
    box-shadow: 0 1px 4px rgba(36,64,57,0.07);
    border: 1px solid var(--n-border);
  }

  .q-card {
    background: var(--n-dark);
    color: #ffffff;
    border-radius: 18px;
    padding: 24px;
    margin-bottom: 20px;
  }

  .section-title {
    font-size: 14px;
    font-weight: 700;
    color: var(--n-muted);
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin: 20px 0 10px;
  }

  .lang-btn {
    background: rgba(255,255,255,0.12);
    border: 1px solid rgba(255,255,255,0.2);
    border-radius: 8px;
    color: var(--n-bg);
    font-size: 12px;
    font-weight: 700;
    padding: 4px 10px;
    cursor: pointer;
    display: flex; align-items: center; gap: 4px;
    font-family: 'Inter', sans-serif;
  }

  .activity-item {
    display: flex; align-items: center; gap: 12px;
    padding: 12px 0;
    border-bottom: 1px solid var(--n-border);
  }
  .activity-item:last-child { border-bottom: none; }
`;

/* ─── AI SERVICE ─────────────────────────────────────────────────────────── */
const MODEL = 'claude-sonnet-4-6';

const PROMPTS: Record<string, string> = {
  supplier: `You are a UAE supplier-finder assistant. Help small business owners in the Al Qua'a, Al Ain, and Abu Dhabi regions find suppliers. Be concise, practical, and bilingual (Arabic/English). Provide realistic estimates.`,
  health:   `You are a UAE small business health advisor. Analyze the owner's answers and give a practical, encouraging assessment with 2-3 specific action items. Be concise. Score out of 100.`,
  advisor:  `You are a UAE business advisor specializing in government programs, funding (Khalifa Fund, Mohammed Bin Rashid Fund, etc.), licensing, and support for Emirati SMEs. Be practical and specific with names of programs and contact info. Respond concisely.`,
};

async function callAI(promptKey: string, userMessage: string, context: object = {}): Promise<string> {
  const body: Record<string, unknown> = {
    model: MODEL,
    max_tokens: 1000,
    system: PROMPTS[promptKey],
    messages: [{ role: 'user', content: `Context: ${JSON.stringify(context)}\n\nUser: ${userMessage}` }],
  };
  if (promptKey === 'supplier') {
    body.tools = [{ type: 'web_search_20250305', name: 'web_search' }];
  }
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message);
  return data.content
    .map((i: Record<string, unknown>) => (i.type === 'text' ? i.text : ''))
    .filter(Boolean)
    .join('\n');
}

/* ─── MOCK DATA ──────────────────────────────────────────────────────────── */
const MOCK_POSTS = [
  { id: 1, location: 'القعا / Al Qua\'a', type: 'need',  textAr: 'مطلوب مورد دقيق يوصّل أسبوعياً للقعا بسعر معقول',                textEn: 'Looking for a flour supplier delivering weekly to Al Qua\'a',         replies: 3, time: '2h' },
  { id: 2, location: 'العين / Al Ain',    type: 'offer', textAr: 'تمر طازج بالجملة — متوفر بكميات كبيرة، يصلح للمحلات والمطاعم', textEn: 'Fresh dates wholesale — large quantities, suitable for shops/restaurants', replies: 1, time: '5h' },
  { id: 3, location: 'أبوظبي / Abu Dhabi',type: 'need',  textAr: 'محتاج ناقلة مبردة لتوصيل بضاعة من العين للمدينة',               textEn: 'Need a refrigerated truck from Al Ain to Abu Dhabi city',                replies: 0, time: '1d' },
  { id: 4, location: 'القعا / Al Qua\'a', type: 'offer', textAr: 'خبز منزلي وحلويات تقليدية — توصيل داخل القعا',                   textEn: 'Homemade bread & traditional sweets — delivery within Al Qua\'a',       replies: 7, time: '1d' },
];

const HEALTH_QS = [
  { ar: 'هل تتابع مبيعاتك اليومية؟',         en: 'Do you track your daily sales?',
    opts: [{ ar: 'نعم دائماً', en: 'Yes, always' }, { ar: 'أحياناً', en: 'Sometimes' }, { ar: 'لا', en: 'No' }] },
  { ar: 'هل تعرف تكلفة كل منتج تبيعه؟',      en: 'Do you know the cost of each product you sell?',
    opts: [{ ar: 'نعم', en: 'Yes' }, { ar: 'بشكل تقريبي', en: 'Roughly' }, { ar: 'لا', en: 'No' }] },
  { ar: 'كم مرة تراجع مخزونك؟',               en: 'How often do you check your inventory?',
    opts: [{ ar: 'يومياً', en: 'Daily' }, { ar: 'أسبوعياً', en: 'Weekly' }, { ar: 'نادراً', en: 'Rarely' }] },
  { ar: 'هل عندك زبائن ثابتين يرجعون بانتظام؟',en: 'Do you have returning regular customers?',
    opts: [{ ar: 'كثير', en: 'Many' }, { ar: 'بعض', en: 'Some' }, { ar: 'قليل', en: 'Few' }] },
  { ar: 'هل سبق تقدمت لتمويل حكومي أو دعم؟', en: 'Have you applied for government funding/support?',
    opts: [{ ar: 'نعم', en: 'Yes' }, { ar: 'سمعت عنه بس ما تقدمت', en: 'Heard of it but haven\'t applied' }, { ar: 'ما أعرف عنه', en: 'Not aware of it' }] },
  { ar: 'كيف تحدد أسعار منتجاتك؟',           en: 'How do you set your prices?',
    opts: [{ ar: 'بحسب التكلفة والربح', en: 'Cost + margin' }, { ar: 'بحسب المنافسين', en: 'Match competitors' }, { ar: 'بالتخمين', en: 'Guesswork' }] },
  { ar: 'هل تستخدم أي وسيلة للتسويق؟',       en: 'Do you use any marketing?',
    opts: [{ ar: 'سوشيال ميديا وغيره', en: 'Social media & more' }, { ar: 'من فم لفم فقط', en: 'Word of mouth only' }, { ar: 'ما عندي وقت', en: 'No time for it' }] },
  { ar: 'كيف تجد موردينك الحالين؟',           en: 'How did you find your current suppliers?',
    opts: [{ ar: 'ناس أوصوني', en: 'Recommendations' }, { ar: 'أبحث بنفسي', en: 'Self-research' }, { ar: 'نفس المورد من سنين', en: 'Same supplier for years' }] },
];

/* ─── SHARED COMPONENTS ──────────────────────────────────────────────────── */
function IC({ icon, size = 22 }: { icon: string; size?: number }) {
  return (
    <div className="icon-circle">
      <IonIcon icon={icon} style={{ fontSize: size, color: '#fef1e2' }} />
    </div>
  );
}

function LangToggle({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <button className="lang-btn" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>
      <IonIcon icon={languageOutline} style={{ fontSize: 14 }} />
      {lang === 'ar' ? 'EN' : 'عربي'}
    </button>
  );
}

function PageHeader({
  title, icon, onBack, lang, setLang,
}: {
  title: string; icon?: string; onBack?: () => void; lang: Lang; setLang: (l: Lang) => void;
}) {
  return (
    <IonHeader>
      <IonToolbar>
        {onBack && (
          <IonButtons slot="start">
            <IonButton onClick={onBack} style={{ '--color': '#fef1e2' }}>
              <IonIcon icon={lang === 'ar' ? arrowBackOutline : arrowForwardOutline} />
            </IonButton>
          </IonButtons>
        )}
        <IonTitle style={{ color: '#fef1e2' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {icon && <IonIcon icon={icon} style={{ color: '#fef1e2', opacity: 0.7 }} />}
            <span style={{ fontWeight: 700 }}>{title}</span>
          </div>
        </IonTitle>
        <IonButtons slot="end">
          <div style={{ marginRight: 12 }}>
            <LangToggle lang={lang} setLang={setLang} />
          </div>
        </IonButtons>
      </IonToolbar>
    </IonHeader>
  );
}

/* ─── HOME TAB ───────────────────────────────────────────────────────────── */
function HomeTab({ setActiveTab, lang, setLang }: { setActiveTab: (t: string) => void; lang: Lang; setLang: (l: Lang) => void }) {
  const { t } = useLang();
  return (
    <IonPage>
      <PageHeader title="Nabras · نبراس" icon={sparklesOutline} lang={lang} setLang={setLang} />
      <IonContent className="ion-padding page-bg">
        {/* Welcome */}
        <div style={{ marginBottom: 20, paddingTop: 4 }}>
          <p style={{ fontSize: 22, fontWeight: 800, margin: '0 0 4px', color: 'var(--n-dark)' }}>
            {t('أهلاً، أحمد', 'Hello, Ahmed')}
          </p>
          <p style={{ fontSize: 14, color: 'var(--n-muted)', margin: 0 }}>
            {t('كيف نقدر نساعد عملك اليوم؟', 'How can we help your business today?')}
          </p>
        </div>

        {/* Stats */}
        <IonGrid style={{ padding: 0, marginBottom: 20 }}>
          <IonRow>
            {[
              { label: t('صحة العمل', 'Business Health'), value: '82%', color: 'var(--n-green)' },
              { label: t('موردين', 'Suppliers'),          value: '12',  color: 'var(--n-dark)'  },
              { label: t('ردود', 'Replies'),              value: '5',   color: '#a0522d'        },
            ].map(s => (
              <IonCol key={s.label} size="4" style={{ padding: '0 4px' }}>
                <div className="stat-card">
                  <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              </IonCol>
            ))}
          </IonRow>
        </IonGrid>

        {/* Services */}
        <p className="section-title">{t('الخدمات', 'Services')}</p>
        <IonGrid style={{ padding: 0, marginBottom: 20 }}>
          <IonRow>
            {[
              { icon: searchOutline,    title: t('ابحث عن مورد', 'Find Supplier'),    desc: t('أسعار وتوصيل لمنطقتك', 'Prices & delivery near you'), tab: 'nabras' },
              { icon: analyticsOutline, title: t('فحص العمل', 'Business Check'),      desc: t('8 أسئلة سريعة', '8 quick questions'),                 tab: 'nabras' },
              { icon: bulbOutline,      title: t('مشورة', 'Advisor'),                 desc: t('تمويل، تراخيص، دعم', 'Funding, licences, support'),   tab: 'nabras' },
              { icon: peopleOutline,    title: t('المجتمع', 'Community'),             desc: t('حاجات وعروض محلية', 'Local needs & offers'),           tab: 'community' },
            ].map(svc => (
              <IonCol key={svc.title} size="6" style={{ padding: '0 4px 8px' }}>
                <button className="svc-card" onClick={() => setActiveTab(svc.tab)}>
                  <IC icon={svc.icon} />
                  <span className="svc-title">{svc.title}</span>
                  <span className="svc-desc">{svc.desc}</span>
                </button>
              </IonCol>
            ))}
          </IonRow>
        </IonGrid>

        {/* Recent */}
        <p className="section-title">{t('النشاط الأخير', 'Recent Activity')}</p>
        <div style={{ background: '#fff', borderRadius: 16, padding: '4px 16px', border: '1px solid var(--n-border)' }}>
          {[
            { icon: checkmarkCircle,   text: t('تم إيجاد 5 موردين', '5 suppliers found'),          color: 'var(--n-green)' },
            { icon: checkmarkCircle,   text: t('نتيجة صحة العمل: 82%', 'Business health: 82%'),    color: 'var(--n-green)' },
            { icon: chatbubbleOutline, text: t('3 ردود جديدة في المجتمع', '3 new community replies'), color: '#a0522d'       },
          ].map((a, i) => (
            <div key={i} className="activity-item">
              <IonIcon icon={a.icon} style={{ fontSize: 20, color: a.color, flexShrink: 0 }} />
              <span style={{ fontSize: 14, color: 'var(--n-dark)' }}>{a.text}</span>
            </div>
          ))}
        </div>
      </IonContent>
    </IonPage>
  );
}

/* ─── SUPPLIER SCREEN ────────────────────────────────────────────────────── */
function SupplierScreen({ onBack, lang, setLang }: { onBack: () => void; lang: Lang; setLang: (l: Lang) => void }) {
  const { t } = useLang();
  const [step, setStep] = useState<'form' | 'loading' | 'results'>('form');
  const [product,  setProduct]  = useState('');
  const [location, setLocation] = useState('القعا');
  const [maxFee,   setMaxFee]   = useState('150');
  const [loadStep, setLoadStep] = useState(0);
  const [aiNote,   setAiNote]   = useState('');
  const [error,    setError]    = useState('');

  const loadingSteps = [
    t('فهم طلبك...', 'Understanding your request...'),
    t('البحث عن الموردين...', 'Searching suppliers...'),
    t('مقارنة أسعار التوصيل...', 'Comparing delivery fees...'),
    t('إعداد التوصيات...', 'Preparing recommendations...'),
  ];

  const mockResults = [
    { name: 'Al Ain Trading Co.', stars: 5, fee: 80,  arrival: t('غداً', 'Tomorrow'),   phone: '050-123-4567' },
    { name: 'National Mills UAE', stars: 4, fee: 120, arrival: t('يومان', '2 days'),     phone: '056-789-0123' },
    { name: "Al Qua'a Supplies",  stars: 4, fee: 95,  arrival: t('اليوم', 'Today'),      phone: '055-456-7890' },
  ];

  const search = async () => {
    if (!product) return;
    setStep('loading'); setLoadStep(0); setError('');
    const iv = setInterval(() => setLoadStep(p => Math.min(p + 1, 3)), 900);
    try {
      const note = await callAI('supplier',
        `I need a supplier for ${product} delivering to ${location}, max delivery fee ${maxFee} AED.`,
        { product, location, maxFee });
      setAiNote(note);
    } catch (e) { setError(e instanceof Error ? e.message : 'Error'); setAiNote(''); }
    clearInterval(iv); setLoadStep(4);
    setTimeout(() => setStep('results'), 400);
  };

  if (step === 'loading') return (
    <IonPage>
      <PageHeader title={t('جاري البحث', 'Searching...')} onBack={() => setStep('form')} lang={lang} setLang={setLang} />
      <IonContent className="page-bg" style={{ textAlign: 'center' }}>
        <div style={{ paddingTop: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28 }}>
          <IonSpinner name="crescent" style={{ '--color': 'var(--n-green)', transform: 'scale(2)' }} />
          <p style={{ fontWeight: 700, fontSize: 17, color: 'var(--n-dark)' }}>{t('جاري البحث...', 'Searching...')}</p>
          <div style={{ width: '100%', padding: '0 24px' }}>
            {loadingSteps.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i < 3 ? '1px solid var(--n-border)' : 'none' }}>
                <IonIcon icon={loadStep > i ? checkmarkCircle : loadStep === i ? warningOutline : storefrontOutline}
                  style={{ fontSize: 20, color: loadStep > i ? 'var(--n-green)' : loadStep === i ? '#a0522d' : 'var(--n-border)', flexShrink: 0 }} />
                <span style={{ color: loadStep >= i ? 'var(--n-dark)' : 'var(--n-muted)', fontSize: 14 }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </IonContent>
    </IonPage>
  );

  if (step === 'results') return (
    <IonPage>
      <PageHeader title={t('النتائج', 'Results')} onBack={() => setStep('form')} lang={lang} setLang={setLang} />
      <IonContent className="ion-padding page-bg">
        <p style={{ fontSize: 13, color: 'var(--n-muted)', marginBottom: 14 }}>
          {t(`وجدنا ${mockResults.length} موردين لـ "${product}"`, `Found ${mockResults.length} suppliers for "${product}"`)}
        </p>
        {error && (
          <div style={{ background: 'var(--n-red-bg)', border: '1px solid #fca5a5', borderRadius: 12, padding: 14, marginBottom: 12, color: 'var(--n-red)', fontSize: 13 }}>
            {t('خطأ في الاتصال بالذكاء الاصطناعي', 'AI connection error')}: {error}
          </div>
        )}
        {mockResults.map((r, i) => (
          <div key={i} className="supplier-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <p style={{ margin: 0, fontWeight: 700, fontSize: 16, color: 'var(--n-dark)' }}>{r.name}</p>
              <span style={{ color: 'var(--n-green)', letterSpacing: 2 }}>{'★'.repeat(r.stars)}{'☆'.repeat(5 - r.stars)}</span>
            </div>
            <IonGrid style={{ padding: 0, marginBottom: 12 }}>
              <IonRow>
                <IonCol style={{ background: 'var(--n-bg)', borderRadius: 10, padding: 10, marginLeft: 4 }}>
                  <p style={{ margin: 0, fontSize: 11, color: 'var(--n-muted)' }}>{t('رسوم التوصيل', 'Delivery')}</p>
                  <p style={{ margin: '3px 0 0', fontWeight: 800, fontSize: 20, color: 'var(--n-dark)' }}>{r.fee} <span style={{ fontSize: 12 }}>AED</span></p>
                </IonCol>
                <IonCol style={{ background: 'var(--n-bg)', borderRadius: 10, padding: 10, marginRight: 4 }}>
                  <p style={{ margin: 0, fontSize: 11, color: 'var(--n-muted)' }}>{t('موعد الوصول', 'Arrival')}</p>
                  <p style={{ margin: '3px 0 0', fontWeight: 800, fontSize: 20, color: 'var(--n-green)' }}>{r.arrival}</p>
                </IonCol>
              </IonRow>
            </IonGrid>
            <IonButton expand="block" fill="outline" color="primary">
              <IonIcon icon={callOutline} slot="start" />
              {r.phone}
            </IonButton>
          </div>
        ))}
        {aiNote && (
          <div style={{ background: '#fff', border: '1px solid var(--n-border)', borderRadius: 16, padding: 16 }}>
            <p style={{ margin: '0 0 8px', fontWeight: 700, color: 'var(--n-dark)', fontSize: 14 }}>
              {t('ملاحظة من المساعد', 'AI Note')}
            </p>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.7, color: 'var(--n-dark)', whiteSpace: 'pre-wrap' }}>{aiNote}</p>
          </div>
        )}
      </IonContent>
    </IonPage>
  );

  return (
    <IonPage>
      <PageHeader title={t('ابحث عن مورد', 'Find a Supplier')} icon={searchOutline} onBack={onBack} lang={lang} setLang={setLang} />
      <IonContent className="ion-padding page-bg">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden' }}>
            <IonItem lines="none">
              <IonSelect
                label={t('ماذا تحتاج؟', 'What do you need?')}
                labelPlacement="stacked"
                value={product}
                onIonChange={e => setProduct(e.detail.value)}
                interface="action-sheet"
              >
                <IonSelectOption value="flour">{t('دقيق', 'Flour')}</IonSelectOption>
                <IonSelectOption value="sugar">{t('سكر', 'Sugar')}</IonSelectOption>
                <IonSelectOption value="oil">{t('زيت طعام', 'Cooking Oil')}</IonSelectOption>
                <IonSelectOption value="feed">{t('علف حيوانات', 'Animal Feed')}</IonSelectOption>
                <IonSelectOption value="building">{t('مواد بناء', 'Building Materials')}</IonSelectOption>
                <IonSelectOption value="packaging">{t('مواد تغليف', 'Packaging')}</IonSelectOption>
              </IonSelect>
            </IonItem>
          </div>
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden' }}>
            <IonItem lines="none">
              <IonSelect
                label={t('موقعك', 'Your Location')}
                labelPlacement="stacked"
                value={location}
                onIonChange={e => setLocation(e.detail.value)}
                interface="action-sheet"
              >
                <IonSelectOption value="القعا">Al Qua'a · القعا</IonSelectOption>
                <IonSelectOption value="العين">Al Ain · العين</IonSelectOption>
                <IonSelectOption value="خط الملاحة">Khat Al Malaha · خط الملاحة</IonSelectOption>
                <IonSelectOption value="أبوظبي">Abu Dhabi · أبوظبي</IonSelectOption>
              </IonSelect>
            </IonItem>
          </div>
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden' }}>
            <IonItem lines="none">
              <IonInput
                label={t('أقصى رسوم توصيل (درهم)', 'Max Delivery Fee (AED)')}
                labelPlacement="stacked"
                type="number"
                value={maxFee}
                onIonChange={e => setMaxFee(String(e.detail.value))}
              />
            </IonItem>
          </div>
        </div>
        <IonButton expand="block" color="primary" onClick={search} disabled={!product}>
          <IonIcon icon={searchOutline} slot="start" />
          {t('ابحث الآن', 'Search Now')}
        </IonButton>
      </IonContent>
    </IonPage>
  );
}

/* ─── HEALTH CHECK SCREEN ────────────────────────────────────────────────── */
function HealthScreen({ onBack, lang, setLang }: { onBack: () => void; lang: Lang; setLang: (l: Lang) => void }) {
  const { t } = useLang();
  const [step,    setStep]    = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [result,  setResult]  = useState('');
  const [error,   setError]   = useState('');

  const pick = async (optAr: string) => {
    const newAns = [...answers, optAr];
    setAnswers(newAns);
    if (step < HEALTH_QS.length - 1) {
      setStep(step + 1);
    } else {
      setLoading(true);
      try {
        const summary = HEALTH_QS.map((q, i) => `${q.en}: ${newAns[i]}`).join('\n');
        const res = await callAI('health', `Business owner answers:\n${summary}\n\nProvide a comprehensive assessment in ${lang === 'ar' ? 'Arabic' : 'English'}.`);
        setResult(res);
      } catch (e) { setError(e instanceof Error ? e.message : 'Error'); setResult(''); }
      setLoading(false);
      setStep(8);
    }
  };

  if (loading) return (
    <IonPage>
      <IonContent style={{ '--background': 'var(--n-bg)', textAlign: 'center' }}>
        <div style={{ paddingTop: 130, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
          <IonSpinner name="crescent" style={{ '--color': 'var(--n-green)', transform: 'scale(2)' }} />
          <p style={{ fontWeight: 700, fontSize: 16, color: 'var(--n-dark)' }}>
            {t('جاري تحليل وضع عملك...', 'Analysing your business...')}
          </p>
        </div>
      </IonContent>
    </IonPage>
  );

  if (step === 8) return (
    <IonPage>
      <PageHeader title={t('نتيجة الفحص', 'Health Result')} onBack={() => { setStep(0); setAnswers([]); setResult(''); }} lang={lang} setLang={setLang} />
      <IonContent className="ion-padding page-bg">
        {/* Score card */}
        <div style={{ background: 'var(--n-dark)', borderRadius: 20, padding: 28, textAlign: 'center', marginBottom: 16 }}>
          <p style={{ margin: 0, fontSize: 58, fontWeight: 800, color: '#fef1e2', lineHeight: 1 }}>
            78<span style={{ fontSize: 28, color: 'var(--n-green)' }}>/100</span>
          </p>
          <p style={{ margin: '10px 0 0', fontSize: 14, color: '#7a9e95' }}>
            {t('نتيجة صحة عملك', 'Your Business Health Score')}
          </p>
        </div>

        {/* Strengths */}
        <div style={{ background: 'var(--n-green-bg)', borderRadius: 16, padding: 16, marginBottom: 12, border: '1px solid #bbf7d0' }}>
          <p style={{ fontWeight: 700, color: 'var(--n-green)', marginBottom: 10, margin: '0 0 10px' }}>
            {t('نقاط القوة', 'Strengths')}
          </p>
          {[t('علاقة جيدة مع الزبائن', 'Strong customer relationships'), t('تسعير معقول للسوق', 'Competitive pricing')].map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0' }}>
              <IonIcon icon={checkmarkCircle} style={{ color: 'var(--n-green)', fontSize: 18, flexShrink: 0 }} />
              <span style={{ fontSize: 14, color: 'var(--n-dark)' }}>{s}</span>
            </div>
          ))}
        </div>

        {/* Needs attention */}
        <div style={{ background: '#fffbeb', borderRadius: 16, padding: 16, marginBottom: 12, border: '1px solid #fde68a' }}>
          <p style={{ fontWeight: 700, color: '#92400e', marginBottom: 10, margin: '0 0 10px' }}>
            {t('يحتاج اهتمام', 'Needs Attention')}
          </p>
          {[t('إدارة المخزون', 'Inventory management'), t('التسويق الرقمي', 'Digital marketing')].map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0' }}>
              <IonIcon icon={warningOutline} style={{ color: '#d97706', fontSize: 18, flexShrink: 0 }} />
              <span style={{ fontSize: 14, color: 'var(--n-dark)' }}>{s}</span>
            </div>
          ))}
        </div>

        {error && (
          <div style={{ background: 'var(--n-red-bg)', borderRadius: 12, padding: 14, color: 'var(--n-red)', fontSize: 13, marginBottom: 12 }}>
            AI error: {error}
          </div>
        )}
        {result && (
          <div style={{ background: '#fff', borderRadius: 16, padding: 16, border: '1px solid var(--n-border)' }}>
            <p style={{ fontWeight: 700, color: 'var(--n-dark)', margin: '0 0 10px', fontSize: 14 }}>
              {t('توصيات المساعد', 'AI Recommendations')}
            </p>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.8, color: 'var(--n-dark)', whiteSpace: 'pre-wrap' }}>{result}</p>
          </div>
        )}
      </IonContent>
    </IonPage>
  );

  const q = HEALTH_QS[step];
  return (
    <IonPage>
      <PageHeader title={t('فحص العمل', 'Business Check')} icon={analyticsOutline} onBack={() => step > 0 ? setStep(step - 1) : onBack()} lang={lang} setLang={setLang} />
      <IonContent className="ion-padding page-bg">
        {/* Progress */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 13, color: 'var(--n-muted)' }}>
              {t(`سؤال ${step + 1} من ${HEALTH_QS.length}`, `Question ${step + 1} of ${HEALTH_QS.length}`)}
            </span>
            <span style={{ fontSize: 13, color: 'var(--n-green)', fontWeight: 700 }}>
              {Math.round((step / HEALTH_QS.length) * 100)}%
            </span>
          </div>
          <IonProgressBar value={step / HEALTH_QS.length} style={{ '--background': 'var(--n-border)', '--progress-background': 'var(--n-green)', borderRadius: 6, height: 8 }} />
        </div>

        {/* Question */}
        <div className="q-card">
          <p style={{ margin: '0 0 6px', fontSize: 12, color: '#7a9e95', fontWeight: 600 }}>
            {t(`سؤال ${step + 1}`, `Q${step + 1}`)}
          </p>
          <p style={{ margin: 0, fontSize: 18, fontWeight: 600, lineHeight: 1.5, color: '#fffff8' }}>
            {lang === 'ar' ? q.ar : q.en}
          </p>
        </div>

        {/* Options */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {q.opts.map((opt, i) => (
            <button key={i} onClick={() => pick(opt.ar)}
              style={{ background: '#fff', border: '1.5px solid var(--n-border)', borderRadius: 14, padding: '14px 18px', fontWeight: 600, fontSize: 15, color: 'var(--n-dark)', cursor: 'pointer', textAlign: lang === 'ar' ? 'right' : 'left', transition: 'background 0.12s' }}
              onMouseDown={e => (e.currentTarget.style.background = 'var(--n-surface)')}
              onMouseUp={e => (e.currentTarget.style.background = '#fff')}
            >
              {lang === 'ar' ? opt.ar : opt.en}
            </button>
          ))}
        </div>
      </IonContent>
    </IonPage>
  );
}

/* ─── ADVISOR SCREEN ─────────────────────────────────────────────────────── */
type AdvisorCat = { id: string; ar: string; en: string; icon: string };
const ADVISOR_CATS: AdvisorCat[] = [
  { id: 'funding',  ar: 'تمويل ومنح',      en: 'Funding & Grants',      icon: cashOutline         },
  { id: 'license',  ar: 'تراخيص وتسجيل',   en: 'Licences & Registration',icon: documentTextOutline },
  { id: 'advice',   ar: 'استشارة تجارية',   en: 'Business Advice',        icon: bulbOutline         },
  { id: 'gov',      ar: 'برامج حكومية',     en: 'Government Programs',    icon: businessOutline     },
];

function AdvisorScreen({ onBack, lang, setLang }: { onBack: () => void; lang: Lang; setLang: (l: Lang) => void }) {
  const { t } = useLang();
  const [category, setCategory] = useState<AdvisorCat | null>(null);
  const [loading,  setLoading]  = useState(false);
  const [result,   setResult]   = useState('');
  const [error,    setError]    = useState('');

  const getAdvice = async (cat: AdvisorCat) => {
    setCategory(cat); setLoading(true); setError('');
    try {
      const res = await callAI('advisor', `I need information about: ${cat.en}. Respond in ${lang === 'ar' ? 'Arabic' : 'English'}.`);
      setResult(res);
    } catch (e) { setError(e instanceof Error ? e.message : 'Error'); }
    setLoading(false);
  };

  if (loading) return (
    <IonPage>
      <IonContent style={{ '--background': 'var(--n-bg)', textAlign: 'center' }}>
        <div style={{ paddingTop: 130, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
          <IC icon={category?.icon ?? bulbOutline} size={26} />
          <IonSpinner name="crescent" style={{ '--color': 'var(--n-green)', marginTop: 10 }} />
          <p style={{ fontWeight: 700, color: 'var(--n-dark)' }}>
            {t(`جاري البحث عن ${category?.ar}...`, `Searching ${category?.en}...`)}
          </p>
        </div>
      </IonContent>
    </IonPage>
  );

  if (result || error) return (
    <IonPage>
      <PageHeader title={lang === 'ar' ? category?.ar ?? '' : category?.en ?? ''} onBack={() => { setResult(''); setError(''); setCategory(null); }} lang={lang} setLang={setLang} />
      <IonContent className="ion-padding page-bg">
        {error && <div style={{ background: 'var(--n-red-bg)', borderRadius: 12, padding: 14, color: 'var(--n-red)', fontSize: 13, marginBottom: 12 }}>Error: {error}</div>}
        {result && (
          <div style={{ background: '#fff', borderRadius: 16, padding: 18, border: '1px solid var(--n-border)' }}>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.8, color: 'var(--n-dark)', whiteSpace: 'pre-wrap' }}>{result}</p>
          </div>
        )}
      </IonContent>
    </IonPage>
  );

  return (
    <IonPage>
      <PageHeader title={t('مشورة واتصالات', 'Advisor')} icon={bulbOutline} onBack={onBack} lang={lang} setLang={setLang} />
      <IonContent className="ion-padding page-bg">
        <p style={{ fontSize: 15, fontWeight: 600, marginBottom: 16, color: 'var(--n-dark)' }}>
          {t('ماذا تحتاج؟', 'What do you need?')}
        </p>
        <IonGrid style={{ padding: 0 }}>
          <IonRow>
            {ADVISOR_CATS.map(cat => (
              <IonCol key={cat.id} size="6" style={{ padding: '0 4px 8px' }}>
                <button className="svc-card" onClick={() => getAdvice(cat)}>
                  <IC icon={cat.icon} />
                  <span className="svc-title">{lang === 'ar' ? cat.ar : cat.en}</span>
                </button>
              </IonCol>
            ))}
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
}

/* ─── NABRAS HUB ─────────────────────────────────────────────────────────── */
type HubScreen = 'hub' | 'supplier' | 'health' | 'advisor';
const HUB_SERVICES: { id: 'supplier' | 'health' | 'advisor'; icon: string; ar: string; en: string; descAr: string; descEn: string }[] = [
  { id: 'supplier', icon: searchOutline,    ar: 'ابحث عن مورد',       en: 'Find Supplier',      descAr: 'أسعار وتوصيل لمنطقتك',        descEn: 'Prices & delivery near you'         },
  { id: 'health',   icon: analyticsOutline, ar: 'فحص صحة العمل',      en: 'Business Health',    descAr: '8 أسئلة تعطيك صورة واضحة',    descEn: '8 questions, clear picture'         },
  { id: 'advisor',  icon: bulbOutline,      ar: 'مشورة وجهات اتصال',  en: 'Advisor & Contacts', descAr: 'تمويل، تراخيص، دعم حكومي',    descEn: 'Funding, licences, gov support'     },
];

function NabrasHub({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const { t } = useLang();
  const [screen, setScreen] = useState<HubScreen>('hub');

  if (screen === 'supplier') return <SupplierScreen onBack={() => setScreen('hub')} lang={lang} setLang={setLang} />;
  if (screen === 'health')   return <HealthScreen   onBack={() => setScreen('hub')} lang={lang} setLang={setLang} />;
  if (screen === 'advisor')  return <AdvisorScreen  onBack={() => setScreen('hub')} lang={lang} setLang={setLang} />;

  return (
    <IonPage>
      <PageHeader title={t('نبراس', 'Nabras')} icon={sparklesOutline} lang={lang} setLang={setLang} />
      <IonContent className="ion-padding page-bg">
        <p style={{ fontSize: 14, color: 'var(--n-muted)', marginBottom: 20 }}>
          {t('اختر خدمة:', 'Choose a service:')}
        </p>
        {HUB_SERVICES.map(svc => (
          <button key={svc.id} className="svc-row" onClick={() => setScreen(svc.id)}>
            <IC icon={svc.icon} size={22} />
            <div style={{ flex: 1, textAlign: lang === 'ar' ? 'right' : 'left' }}>
              <p style={{ margin: 0, fontWeight: 700, fontSize: 16, color: 'var(--n-dark)' }}>
                {lang === 'ar' ? svc.ar : svc.en}
              </p>
              <p style={{ margin: '3px 0 0', fontSize: 13, color: 'var(--n-muted)' }}>
                {lang === 'ar' ? svc.descAr : svc.descEn}
              </p>
            </div>
            <IonIcon
              icon={lang === 'ar' ? arrowBackOutline : arrowForwardOutline}
              style={{ color: 'var(--n-muted)', fontSize: 18, flexShrink: 0 }}
            />
          </button>
        ))}
      </IonContent>
    </IonPage>
  );
}

/* ─── COMMUNITY TAB ──────────────────────────────────────────────────────── */
function CommunityTab({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const { t } = useLang();
  const [filter,    setFilter]    = useState('all');
  const [posts,     setPosts]     = useState(MOCK_POSTS);
  const [showModal, setShowModal] = useState(false);
  const [newType,   setNewType]   = useState('need');
  const [newText,   setNewText]   = useState('');
  const [newLoc,    setNewLoc]    = useState('القعا / Al Qua\'a');
  const modal = useRef<HTMLIonModalElement>(null);

  const filtered = filter === 'all' ? posts : posts.filter(p => p.type === filter);

  const submit = () => {
    if (!newText.trim()) return;
    const blank = { id: Date.now(), location: newLoc, type: newType, textAr: newText.trim(), textEn: newText.trim(), replies: 0, time: t('الآن', 'now') };
    setPosts([blank, ...posts]);
    setNewText(''); setShowModal(false);
  };

  return (
    <IonPage>
      <PageHeader title={t('المجتمع', 'Community')} icon={peopleOutline} lang={lang} setLang={setLang} />
      <IonContent className="ion-padding page-bg">
        <IonSearchbar
          placeholder={t('ابحث في المنشورات...', 'Search posts...')}
          style={{ '--background': '#fff', '--border-radius': '12px', marginBottom: 8, padding: 0 }}
        />
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          {[['all', t('الكل', 'All')], ['need', t('مطلوب', 'Need')], ['offer', t('متوفر', 'Offer')]].map(([val, label]) => (
            <IonChip key={val} className={filter === val ? 'chip-sel' : ''} onClick={() => setFilter(val)}>{label}</IonChip>
          ))}
        </div>

        {filtered.map(post => (
          <div key={post.id} className="post-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <IonIcon icon={locationOutline} style={{ fontSize: 12, color: 'var(--n-muted)' }} />
                <span style={{ fontSize: 12, color: 'var(--n-muted)' }}>{post.location} · {post.time}</span>
              </div>
              <span className={post.type === 'need' ? 'badge-need' : 'badge-offer'}>
                {post.type === 'need' ? t('مطلوب', 'Need') : t('متوفر', 'Offer')}
              </span>
            </div>
            <p style={{ margin: '0 0 12px', fontSize: 15, lineHeight: 1.6, color: 'var(--n-dark)' }}>
              {lang === 'ar' ? post.textAr : post.textEn}
            </p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <IonIcon icon={chatbubbleOutline} style={{ fontSize: 13, color: 'var(--n-muted)' }} />
                <span style={{ fontSize: 12, color: 'var(--n-muted)' }}>
                  {post.replies} {t('ردود', 'replies')}
                </span>
              </div>
              <IonButton fill="outline" size="small" color="primary">
                {post.type === 'need' ? t('رد', 'Reply') : t('تواصل مع البائع', 'Contact Seller')}
              </IonButton>
            </div>
          </div>
        ))}
      </IonContent>

      <IonFab vertical="bottom" horizontal="end" slot="fixed">
        <IonFabButton color="primary" onClick={() => setShowModal(true)}>
          <IonIcon icon={addOutline} />
        </IonFabButton>
      </IonFab>

      <IonModal ref={modal} isOpen={showModal} onWillDismiss={() => setShowModal(false)} initialBreakpoint={0.75} breakpoints={[0, 0.75]}>
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="start"><IonButton onClick={() => setShowModal(false)}>{t('إلغاء', 'Cancel')}</IonButton></IonButtons>
            <IonTitle>{t('منشور جديد', 'New Post')}</IonTitle>
            <IonButtons slot="end"><IonButton strong onClick={submit} color="primary">{t('نشر', 'Post')}</IonButton></IonButtons>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding page-bg">
          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            {[['need', t('مطلوب', 'Need')], ['offer', t('متوفر', 'Offer')]].map(([val, label]) => (
              <IonButton key={val} expand="block" fill={newType === val ? 'solid' : 'outline'} color="primary"
                style={{ flex: 1 }} onClick={() => setNewType(val)}>{label}</IonButton>
            ))}
          </div>
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden', marginBottom: 12 }}>
            <IonItem lines="none">
              <IonSelect label={t('الموقع', 'Location')} value={newLoc} onIonChange={e => setNewLoc(e.detail.value)} interface="action-sheet">
                <IonSelectOption value="القعا / Al Qua'a">Al Qua'a · القعا</IonSelectOption>
                <IonSelectOption value="العين / Al Ain">Al Ain · العين</IonSelectOption>
                <IonSelectOption value="أبوظبي / Abu Dhabi">Abu Dhabi · أبوظبي</IonSelectOption>
              </IonSelect>
            </IonItem>
          </div>
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden' }}>
            <IonItem lines="none">
              <IonTextarea
                label={t('اكتب منشورك هنا...', 'Write your post...')}
                labelPlacement="stacked"
                rows={4}
                value={newText}
                onIonChange={e => setNewText(e.detail.value ?? '')}
              />
            </IonItem>
          </div>
        </IonContent>
      </IonModal>
    </IonPage>
  );
}

/* ─── ROOT APP ───────────────────────────────────────────────────────────── */
export default function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const [, setActiveTab] = useState('home');

  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;

  return (
    <LangCtx.Provider value={{ lang, t }}>
      <IonApp>
        <style>{THEME}</style>
        <IonTabs onIonTabsDidChange={e => setActiveTab(e.detail.tab)}>

          <IonTab tab="home">
            <HomeTab setActiveTab={setActiveTab} lang={lang} setLang={setLang} />
          </IonTab>

          <IonTab tab="nabras">
            <NabrasHub lang={lang} setLang={setLang} />
          </IonTab>

          <IonTab tab="community">
            <CommunityTab lang={lang} setLang={setLang} />
          </IonTab>

          <IonTab tab="notifications">
            <IonPage>
              <PageHeader title={t('الإشعارات', 'Notifications')} icon={notificationsOutline} lang={lang} setLang={setLang} />
              <IonContent className="ion-padding page-bg">
                <p style={{ color: 'var(--n-muted)', fontSize: 14 }}>
                  {t('لا توجد إشعارات جديدة', 'No new notifications')}
                </p>
              </IonContent>
            </IonPage>
          </IonTab>

          <IonTabBar slot="bottom">
            <IonTabButton tab="home">
              <IonIcon icon={homeOutline} />
              <IonLabel>{t('الرئيسية', 'Home')}</IonLabel>
            </IonTabButton>
            <IonTabButton tab="nabras">
              <IonIcon icon={sparklesOutline} />
              <IonLabel>{t('نبراس', 'Nabras')}</IonLabel>
            </IonTabButton>
            <IonTabButton tab="community">
              <IonIcon icon={peopleOutline} />
              <IonLabel>{t('المجتمع', 'Community')}</IonLabel>
            </IonTabButton>
            <IonTabButton tab="notifications">
              <IonIcon icon={notificationsOutline} />
              <IonLabel>{t('إشعارات', 'Alerts')}</IonLabel>
            </IonTabButton>
          </IonTabBar>

        </IonTabs>
      </IonApp>
    </LangCtx.Provider>
  );
}