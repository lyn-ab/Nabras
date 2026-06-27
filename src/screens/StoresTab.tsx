import React, { useState } from 'react';
import { 
  IonContent, 
  IonButton, 
  IonCard, 
  IonCardContent, 
  IonItem, 
  IonLabel, 
  IonInput, 
  IonSelect, 
  IonSelectOption, 
  IonTextarea,
  IonModal,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonSearchbar
} from '@ionic/react';

interface Product {
  n: string;
  p: number;
  u: string;
}

interface Store {
  id: string;
  name: string;
  cat: string;
  loc: string;
  rating: number;
  fee: number;
  eta: string;
  open: boolean;
  desc?: string;
  phone?: string;
  products?: Product[];
  owner?: boolean;
}

interface StoresTabProps {
  stores: Store[];
  categories: string[];
  profile: { role: string; saved?: string[]; name?: string; category?: string; loc?: string };
  toggleSave: (id: string) => void;
  openStore: (store: Store) => void;
  registerStore: (store: any) => void;
  locs: string[];
  lang: 'en' | 'ar';
}

export const StoresTab: React.FC<StoresTabProps> = ({ 
  stores, categories, profile, toggleSave, openStore, registerStore, locs, lang 
}) => {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("الكل");
  const [showRegister, setShowRegister] = useState(false);

  const shown = stores.filter(s => cat === "الكل" || cat === "All" || s.cat === cat).filter(s => 
    !q || s.name.toLowerCase().includes(q.toLowerCase()) || 
    s.cat.toLowerCase().includes(q.toLowerCase()) || 
    s.loc.toLowerCase().includes(q.toLowerCase()) || 
    (s.products || []).some(p => p.n.toLowerCase().includes(q.toLowerCase()))
  );

  const usedCats = [lang === 'en' ? 'All' : 'الكل', ...categories.filter(c => stores.some(s => s.cat === c))];

  if (showRegister) {
    return (
      <RegisterStoreView 
        categories={categories} 
        profile={profile} 
        registerStore={registerStore} 
        locs={locs} 
        lang={lang} 
        onClose={() => setShowRegister(false)} 
      />
    );
  }

  return (
    <IonContent className="ion-padding">
      <h2 className="section-title">{lang === 'en' ? 'Marketplace' : 'سوق دليلك'}</h2>
      <p className="sub-text">
        {lang === 'en' 
          ? 'Browse local stores and suppliers, search by specific item details, and coordinate configurations instantly.' 
          : 'تصفّح المتاجر والموردين في منطقتك، ابحث بالاسم أو المنتج، واطّلع على الأسعار وتواصل مباشرة.'}
      </p>

      <IonSearchbar 
        value={q} 
        onIonInput={e => setQ(e.detail.value!)} 
        placeholder={lang === 'en' ? 'Search stores or items...' : 'ابحث باسم المتجر أو المنتج…'} 
        className="custom-searchbar"
      />
      
      <div className="chips-container" style={{ display: 'flex', overflowX: 'auto', paddingBottom: '12px' }}>
        {usedCats.map(c => (
          <IonButton 
            key={c} 
            fill={cat === c ? 'solid' : 'outline'} 
            color="primary" 
            size="small"
            onClick={() => setCat(c)}
            style={{ marginInlineEnd: '8px', flexShrink: 0 }}
          >
            {c}
          </IonButton>
        ))}
      </div>

      {profile.role !== "supplier" && (
        <IonCard className="ion-no-margin" style={{ marginBottom: '16px', background: 'var(--ion-color-success-tint)' }}>
          <IonCardContent>
            <div style={{ fontWeight: 700, marginBottom: '4px' }}>
              {lang === 'en' ? 'Own a Local Business?' : 'عندك متجر أو منتجات؟'}
            </div>
            <p className="sub-text" style={{ marginBottom: '10px' }}>
              {lang === 'en' ? 'Register your items free to gain priority visibility across business buyers.' : 'سجّل متجرك مجاناً ليظهر هنا أمام كل أصحاب الأعمال في منطقتك.'}
            </p>
            <IonButton color="success" size="small" onClick={() => setShowRegister(true)}>
              {lang === 'en' ? 'Register Store' : 'سجّل متجرك'}
            </IonButton>
          </IonCardContent>
        </IonCard>
      )}

      {shown.length === 0 && (
        <div className="ion-text-center" style={{ padding: '40px 0', color: 'var(--ion-color-medium)' }}>
          {lang === 'en' ? 'No matching storefronts found.' : 'لا توجد متاجر مطابقة لبحثك.'}
        </div>
      )}

      {shown.map(s => (
        <IonCard key={s.id} className="ion-no-margin" style={{ marginBottom: '16px' }}>
          <IonCardContent>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div>
                <div style={{ fontWeight: 'bold', fontSize: '16px' }}>
                  {s.name}
                  {s.owner && <span style={{ background: 'var(--ion-color-warning)', fontSize: '10px', padding: '2px 6px', borderRadius: '4px', marginInlineStart: '6px' }}>{lang === 'en' ? 'Yours' : 'متجرك'}</span>}
                </div>
                <div style={{ fontSize: '12.5px', color: 'var(--ion-color-medium)', margin: '4px 0' }}>
                  {s.cat} · {s.loc} · {s.open ? (lang === 'en' ? 'Open Now' : 'مفتوح الآن') : (lang === 'en' ? 'Closed' : 'مغلق')}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--ion-color-medium)' }}>
                  {lang === 'en' ? `Delivery: ${s.fee} AED · Time: ${s.eta}` : `التوصيل: ${s.fee} درهم · الوقت: ${s.eta}`}
                </div>
              </div>
              <IonButton fill="clear" onClick={() => toggleSave(s.id)}>
                {profile.saved?.includes(s.id) ? 'Solid' : 'Outline'}
              </IonButton>
            </div>
            <IonButton expand="block" fill="outline" style={{ marginTop: '12px' }} onClick={() => openStore(s)}>
              {lang === 'en' ? 'View Store Details' : 'عرض المتجر والمنتجات'}
            </IonButton>
          </IonCardContent>
        </IonCard>
      ))}
    </IonContent>
  );
};

// Internal sub-component for handling marketplace registrations
interface RegisterProps {
  categories: string[];
  profile: any;
  registerStore: (store: any) => void;
  locs: string[];
  lang: 'en' | 'ar';
  onClose: () => void;
}
const RegisterStoreView: React.FC<RegisterProps> = ({ categories, profile, registerStore, locs, lang, onClose }) => {
  const [name, setName] = useState(profile.role === "supplier" ? profile.name : "");
  const [cat, setCat] = useState(categories[0]);
  const [loc, setLoc] = useState(locs[0] || "القوع");
  const [fee, setFee] = useState("80");
  const [eta, setEta] = useState("");
  const [phone, setPhone] = useState("");
  const [desc, setDesc] = useState("");

  const submit = () => {
    if (!name.trim()) return;
    registerStore({
      id: "st" + Date.now(),
      name: name.trim(),
      cat,
      loc,
      rating: 5,
      fee: Number(fee) || 0,
      eta: eta.trim() || "As requested",
      open: true,
      desc: desc.trim() || "New storefront registration.",
      phone: phone.trim(),
      products: [],
      owner: true
    });
    onClose();
  };

  return (
    <IonContent className="ion-padding">
      <IonButton fill="clear" size="small" onClick={onClose}>
        {lang === 'en' ? 'Back' : 'رجوع'}
      </IonButton>
      <h2 className="section-title">{lang === 'en' ? 'Register Store' : 'سجّل متجرك'}</h2>
      
      <IonItem lines="none" className="custom-input-item">
        <IonLabel position="stacked">{lang === 'en' ? 'Store Name' : 'اسم المتجر'}</IonLabel>
        <IonInput value={name} onIonInput={e => setName(e.detail.value!)} />
      </IonItem>

      <IonItem lines="none" className="custom-input-item">
        <IonLabel position="stacked">{lang === 'en' ? 'Category' : 'الفئة'}</IonLabel>
        <IonSelect value={cat} onIonChange={e => setCat(e.detail.value)}>
          {categories.map(c => <IonSelectOption key={c} value={c}>{c}</IonSelectOption>)}
        </IonSelect>
      </IonItem>

      <IonItem lines="none" className="custom-input-item">
        <IonLabel position="stacked">{lang === 'en' ? 'Region' : 'المنطقة'}</IonLabel>
        <IonSelect value={loc} onIonChange={e => setLoc(e.detail.value)}>
          {locs.map(l => <IonSelectOption key={l} value={l}>{l}</IonSelectOption>)}
        </IonSelect>
      </IonItem>

      <IonItem lines="none" className="custom-input-item">
        <IonLabel position="stacked">{lang === 'en' ? 'Delivery Fees (AED)' : 'رسوم التوصيل (درهم)'}</IonLabel>
        <IonInput type="number" value={fee} onIonInput={e => setFee(e.detail.value!)} />
      </IonItem>

      <IonItem lines="none" className="custom-input-item">
        <IonLabel position="stacked">{lang === 'en' ? 'Contact Number' : 'رقم التواصل'}</IonLabel>
        <IonInput value={phone} onIonInput={e => setPhone(e.detail.value!)} />
      </IonItem>

      <IonItem lines="none" className="custom-input-item">
        <IonLabel position="stacked">{lang === 'en' ? 'Description' : 'وصف المتجر'}</IonLabel>
        <IonTextarea rows={2} value={desc} onIonInput={e => setDesc(e.detail.value!)} />
      </IonItem>

      <IonButton expand="block" color="success" onClick={submit} style={{ marginTop: '20px' }}>
        {lang === 'en' ? 'Publish Store' : 'نشر المتجر'}
      </IonButton>
    </IonContent>
  );
};