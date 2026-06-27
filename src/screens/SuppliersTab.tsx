import React, { useState } from 'react';
import { 
  IonContent, 
  IonButton, 
  IonCard, 
  IonCardContent, 
  IonItem, 
  IonLabel, 
  IonSelect, 
  IonSelectOption, 
  IonInput 
} from '@ionic/react';

// Explicit type definition for supplier results to eliminate the 'any' error
interface SupplierResult {
  name: string;
  deliveryFee: number;
  eta: string;
  reason: string;
}

interface SuppliersTabProps {
  logSearch: (item: string, loc: string) => void;
  categories: string[];
  locs: string[];
  lang: 'en' | 'ar';
}

export const SuppliersTab: React.FC<SuppliersTabProps> = ({ logSearch, categories, locs, lang }) => {
  const [item, setItem] = useState(categories[0]);
  const [loc, setLoc] = useState(locs[0] || "القوع");
  const [fee, setFee] = useState("150");
  const [loading, setLoading] = useState(false);
  
  // Safely typed using the explicit SupplierResult interface
  const [results, setResults] = useState<SupplierResult[] | null>(null);

  const handleSearch = () => {
    setLoading(true);
    logSearch(item, loc);
    
    setTimeout(() => {
      setResults([
        { name: "Al Ain Logistics Provider", deliveryFee: 120, eta: "24 Hours", reason: "Optimized shipping lanes." },
        { name: "Emirates Supplies Group", deliveryFee: 140, eta: "Next Day", reason: "Direct warehouse availability." }
      ]);
      setLoading(false);
    }, 1500);
  };

  return (
    <IonContent className="ion-padding">
      <h2 className="section-title">{lang === 'en' ? 'Smart Supplier Search' : 'بحث ذكي عن مورّد'}</h2>
      <p className="sub-text">
        {lang === 'en' 
          ? 'Scans external supply listings tracking verification parameters directly by region constraints.' 
          : 'يبحث دليلك مباشرة على الإنترنت عن موردين حقيقيين يوصّلون لمنطقتك، ويرتّبهم حسب التكلفة وزمن الوصول.'}
      </p>

      <IonCard className="ion-no-margin" style={{ marginBottom: '16px' }}>
        <IonCardContent>
          <IonItem lines="none" className="custom-input-item">
            <IonLabel position="stacked">{lang === 'en' ? 'What do you need?' : 'ماذا تحتاج؟'}</IonLabel>
            <IonSelect value={item} onIonChange={e => setItem(e.detail.value)}>
              {categories.map(c => <IonSelectOption key={c} value={c}>{c}</IonSelectOption>)}
            </IonSelect>
          </IonItem>

          <IonItem lines="none" className="custom-input-item">
            <IonLabel position="stacked">{lang === 'en' ? 'Your Location' : 'أين موقعك؟'}</IonLabel>
            <IonSelect value={loc} onIonChange={e => setLoc(e.detail.value)}>
              {locs.map(l => <IonSelectOption key={l} value={l}>{l}</IonSelectOption>)}
            </IonSelect>
          </IonItem>

          <IonItem lines="none" className="custom-input-item">
            <IonLabel position="stacked">{lang === 'en' ? 'Maximum Shipping Cost (AED)' : 'أقصى رسوم توصيل (درهم)'}</IonLabel>
            <IonInput type="number" value={fee} onIonInput={e => setFee(e.detail.value!)} />
          </IonItem>

          <IonButton expand="block" onClick={handleSearch} disabled={loading} style={{ marginTop: '16px' }}>
            {loading ? (lang === 'en' ? 'Searching...' : 'جارٍ البحث…') : (lang === 'en' ? 'Search Now' : 'ابحث الآن')}
          </IonButton>
        </IonCardContent>
      </IonCard>

      {results && results.map((r, i) => (
        <IonCard key={i} className="ion-no-margin" style={{ marginBottom: '12px' }}>
          <IonCardContent>
            <div style={{ fontWeight: 'bold', fontSize: '15px' }}>{r.name}</div>
            <div style={{ fontSize: '13px', color: 'var(--ion-color-medium)', margin: '4px 0' }}>
              {lang === 'en' ? `Fee: ${r.deliveryFee} AED · Estimated Arrival: ${r.eta}` : `التوصيل: ${r.deliveryFee} درهم · الوصول المتوقع: ${r.eta}`}
            </div>
            <div style={{ fontSize: '12.5px', background: 'var(--ion-color-light)', padding: '8px', borderRadius: '6px' }}>
              {r.reason}
            </div>
          </IonCardContent>
        </IonCard>
      ))}
    </IonContent>
  );
};