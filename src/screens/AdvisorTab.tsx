import React, { useState } from 'react';
import { IonContent, IonButton, IonCard, IonCardContent } from '@ionic/react';

interface AdvisorTabProps {
  lang: 'en' | 'ar';
}

export const AdvisorTab: React.FC<AdvisorTabProps> = ({ lang }) => {
  const [cat, setCat] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [programs, setProgramsProgram] = useState<any[] | null>(null);

  const cats = [
    { k: "funding", ar: "تمويل", en: "Funding" },
    { k: "license", ar: "تراخيص", en: "Licensing" },
    { k: "advice", ar: "استشارة عمل", en: "Consultation" }
  ];

  const selectCat = (key: string) => {
    setCat(key);
    setLoading(true);

    setTimeout(() => {
      setProgramsProgram([
        { 
          name: lang === 'en' ? "SME National Support Program" : "البرنامج الوطني لدعم المشاريع الصغيرة", 
          eligible: lang === 'en' ? "Eligible" : "مؤهل", 
          funding: lang === 'en' ? "Facilitated institutional low-interest capital access." : "تسهيلات ائتمانية مرنة للمشاريع الناشئة." 
        }
      ]);
      setLoading(false);
    }, 1000);
  };

  return (
    <IonContent className="ion-padding">
      <h2 className="section-title">{lang === 'en' ? 'Guidance and Support' : 'الإرشاد والدعم'}</h2>
      <p className="sub-text">
        {lang === 'en' 
          ? 'Official funding directories and institutional frameworks localized for UAE business owners.' 
          : 'برامج تمويل وجهات حكومية حقيقية في الإمارات مع روابطها الرسمية. تحقّق دائماً من التفاصيل عبر الموقع الرسمي.'}
      </p>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
        {cats.map(c => (
          <IonButton 
            key={c.k} 
            fill={cat === c.k ? 'solid' : 'outline'} 
            size="small" 
            onClick={() => selectCat(c.k)}
          >
            {lang === 'en' ? c.en : c.ar}
          </IonButton>
        ))}
      </div>

      {loading && <div className="ion-text-center">{lang === 'en' ? 'Loading parameters...' : 'نجهّز الإرشاد…'}</div>}

      {programs && programs.map((p, i) => (
        <IonCard key={i} className="ion-no-margin" style={{ marginBottom: '12px' }}>
          <IonCardContent>
            <div style={{ fontWeight: 'bold', fontSize: '15px' }}>{p.name}</div>
            <span style={{ display: 'inline-block', background: 'var(--ion-color-primary-tint)', fontSize: '11px', padding: '2px 6px', borderRadius: '4px', margin: '6px 0' }}>
              {p.eligible}
            </span>
            <div style={{ fontSize: '13.5px', color: 'var(--ion-color-dark)' }}>{p.funding}</div>
          </IonCardContent>
        </IonCard> programme
      ))}
    </IonContent>
  );
};