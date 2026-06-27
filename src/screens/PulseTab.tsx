import React, { useState, useMemo } from 'react';
import { 
  IonContent, 
  IonButton, 
  IonCard, 
  IonCardContent, 
  IonItem, 
  IonLabel, 
  IonSelect, 
  IonSelectOption 
} from '@ionic/react';

interface Post {
  type: string;
  loc: string;
  cat: string;
  item?: string;
}

interface Store {
  cat: string;
  loc: string;
}

interface PulseTabProps {
  posts: Post[];
  searches: Array<{ loc: string; item: string }>;
  stores: Store[];
  locs: string[];
  lang: 'en' | 'ar';
}

export const PulseTab: React.FC<PulseTabProps> = ({ posts, searches, stores, locs, lang }) => {
  const [loc, setLoc] = useState<string>("الكل");
  const [insight, setInsight] = useState<{ summary: string; opportunity: string } | null>(null);
  const [loadingI, setLoadingI] = useState<boolean>(false);

  const inLoc = (x: string) => loc === "الكل" || loc === "All" || x === loc;

  const demand = useMemo(() => {
    const m: Record<string, number> = {};
    posts.filter(p => p.type === "need" && inLoc(p.loc)).forEach(p => m[p.cat] = (m[p.cat] || 0) + 1);
    searches.filter(s => inLoc(s.loc)).forEach(s => m[s.item] = (m[s.item] || 0) + 1);
    return Object.entries(m).sort((a, b) => b[1] - a[1]);
  }, [posts, searches, loc]);

  const max = demand.length ? demand[0][1] : 1;
  const total = demand.reduce((a, [, n]) => a + n, 0);

  const gaps = useMemo(() => 
    demand.map(([c, n]) => ({ 
      c, 
      n, 
      supply: stores.filter(s => s.cat === c && inLoc(s.loc)).length 
    })).filter(g => g.n >= g.supply + 1).slice(0, 5), 
    [demand, stores, loc]
  );

  const getInsight = async () => {
    setLoadingI(true);
    // Simulating Claude API agent parsing pipeline matching your project style
    setTimeout(() => {
      setInsight({
        summary: lang === 'en' ? "High relative activity detected in organic supplies." : "نشاط عالي ملحوظ في قطاع الإمدادات العضوية.",
        opportunity: lang === 'en' ? "Wholesale grain sourcing optimization." : "توفير قنوات توريد مباشرة للحبوب بالجملة."
      });
      setLoadingI(false);
    }, 1200);
  };

  return (
    <IonContent className="ion-padding">
      <h2 className="section-title">{lang === 'en' ? 'Market Pulse' : 'نبض السوق'}</h2>
      <p className="sub-text">
        {lang === 'en' 
          ? 'Every search and request transforms into data: see what your community exactly needs based on numbers, not guesses.' 
          : 'كل بحث وكل طلب يتحوّل هنا إلى صورة واضحة: ماذا يحتاج مجتمعك، وأين يزيد الطلب عن العرض — بالأرقام لا بالتخمين.'}
      </p>

      <IonItem lines="none" className="custom-input-item" style={{ marginBottom: '14px' }}>
        <IonLabel position="stacked">{lang === 'en' ? 'Region' : 'المنطقة'}</IonLabel>
        <IonSelect value={loc} onIonChange={e => setLoc(e.detail.value)}>
          <IonSelectOption value="الكل">{lang === 'en' ? 'All Regions' : 'الكل'}</IonSelectOption>
          {locs.map(c => <IonSelectOption key={c} value={c}>{c}</IonSelectOption>)}
        </IonSelect>
      </IonItem>

      <div className="insight-box" style={{ background: 'var(--ion-color-light)', padding: '16px', borderRadius: '12px', marginBottom: '16px' }}>
        <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>
          {lang === 'en' ? 'Market Insights Analysis' : 'قراءة دليلك للسوق'}
        </div>
        {insight ? (
          <>
            <p style={{ fontSize: '14px', margin: '4px 0' }}>{insight.summary}</p>
            {insight.opportunity && (
              <div style={{ color: 'var(--ion-color-warning-shade)', fontWeight: 'bold', fontSize: '13px', marginTop: '6px' }}>
                {lang === 'en' ? 'Opportunity: ' : 'فرصة: '}{insight.opportunity}
              </div>
            )}
          </>
        ) : (
          <>
            <p style={{ fontSize: '14px' }}>
              {lang === 'en' 
                ? `This month: ${total} demand signals captured across ${demand.length} categories.` 
                : `هذا الشهر: رُصدت ${total} إشارة طلب على ${demand.length} فئة. اضغط لتحليلها.`}
            </p>
            <IonButton color="warning" size="small" onClick={getInsight} disabled={loadingI}>
              {loadingI 
                ? (lang === 'en' ? 'Analyzing...' : 'جارٍ التحليل…') 
                : (lang === 'en' ? 'Analyze Demand with AI' : 'حلّل الطلب بالذكاء الاصطناعي')}
            </IonButton>
          </>
        )}
      </div>

      <IonCard className="ion-no-margin" style={{ marginBottom: '16px' }}>
        <IonCardContent>
          <div style={{ fontWeight: 700, fontSize: '15px', marginBottom: '14px' }}>
            {lang === 'en' ? 'Highest Demanded Categories' : 'أكثر ما يحتاجه السوق'}
          </div>
          {demand.length ? demand.map(([c, n]) => (
            <div key={c} style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '4px' }}>
                <span>{c}</span>
                <span>{n} {lang === 'en' ? 'Requests' : 'طلب'}</span>
              </div>
              <div style={{ width: '100%', height: '6px', background: 'var(--ion-color-light)', borderRadius: '3px' }}>
                <div style={{ width: `${Math.round((n / max) * 100)}%`, height: '100%', background: 'var(--ion-color-primary)' }} />
              </div>
            </div>
          )) : (
            <div className="ion-text-center" style={{ color: 'var(--ion-color-medium)' }}>
              {lang === 'en' ? 'No demand signals found.' : 'لا توجد إشارات طلب بعد.'}
            </div>
          )}
        </IonCardContent>
      </IonCard>

      {gaps.length > 0 && (
        <IonCard className="ion-no-margin" style={{ marginBottom: '16px' }}>
          <IonCardContent>
            <div style={{ fontWeight: 700, fontSize: '15px', marginBottom: '4px' }}>
              {lang === 'en' ? 'Market Gaps & Opportunities' : 'فجوات السوق · فرص غير مغطّاة'}
            </div>
            <p className="sub-text" style={{ marginBottom: '12px' }}>
              {lang === 'en' ? 'Categories with high demand but low provider coverage.' : 'فئات يزيد فيها الطلب عن عدد المتاجر المتاحة — فرص لمن يدخل السوق.'}
            </p>
            {gaps.map(g => (
              <div key={g.c} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px dashed var(--ion-color-light)', fontSize: '13.5px' }}>
                <span style={{ fontWeight: 'bold' }}>{g.c}</span>
                <span style={{ color: 'var(--ion-color-medium)' }}>
                  {lang === 'en' ? `Demand: ${g.n} · Stores: ${g.supply}` : `طلب ${g.n} · متاجر ${g.supply}`}
                </span>
              </div>
            ))}
          </IonCardContent>
        </IonCard>
      )}
    </IonContent>
  );
};