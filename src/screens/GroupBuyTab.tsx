import React, { useState, useMemo } from 'react';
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

interface GroupBuyItem {
  id: string;
  item: string;
  cat: string;
  loc: string;
  note: string;
  members: string[];
  target: number;
}

interface GroupBuyTabProps {
  groupbuys: GroupBuyItem[];
  joinGroup: (id: string) => void;
  createGroup: (group: Omit<GroupBuyItem, 'id'> & { id: string; t: number }) => void;
  profile: { name?: string };
  categories: string[];
  addCategory: (cat: string) => void;
  toast: (msg: string) => void;
  locs: string[];
  lang: 'en' | 'ar';
}

export const GroupBuyTab: React.FC<GroupBuyTabProps> = ({ 
  groupbuys, joinGroup, createGroup, profile, categories, toast, locs, lang 
}) => {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  const me = profile?.name || (lang === 'en' ? "You" : "أنت");

  // Filter group purchases based on the search bar input
  const filteredGroupBuys = useMemo(() => {
    return groupbuys.filter(g => {
      const query = searchQuery.toLowerCase();
      return (
        g.item.toLowerCase().includes(query) ||
        g.cat.toLowerCase().includes(query) ||
        g.loc.toLowerCase().includes(query)
      );
    });
  }, [groupbuys, searchQuery]);

  return (
    <IonContent className="ion-padding">
      <h2 className="section-title">{lang === 'en' ? 'Group Buying' : 'شراء جماعي'}</h2>
      <p className="sub-text">
        {lang === 'en' 
          ? 'The biggest obstacle for micro-businesses: low individual purchase volume drives shipping costs up. Pool orders with your neighbors to access direct wholesale pricing structures.'
          : 'المشكلة الأكبر للأعمال الصغيرة: الكميات قليلة والتوصيل غالٍ. اجمع طلبك مع جيرانك للوصول لسعر الجملة وتقليل التوصيل.'}
      </p>

      {/* Added Search Bar */}
      <IonSearchbar 
        value={searchQuery}
        onIonInput={e => setSearchQuery(e.detail.value!)}
        placeholder={lang === 'en' ? 'Search group orders...' : 'ابحث عن طلبات جماعية…'}
        className="custom-searchbar"
        style={{ marginBottom: '12px' }}
      />
      
      {filteredGroupBuys.length === 0 && (
        <div className="ion-text-center" style={{ padding: '30px', color: 'var(--ion-color-medium)' }}>
          {lang === 'en' ? 'No matching group purchase listings found.' : 'لا توجد طلبات جماعية مطابقة لبحثك.'}
        </div>
      )}

      {filteredGroupBuys.map(g => {
        const joined = g.members.length;
        const pct = Math.min(100, Math.round((joined / g.target) * 100));
        const full = joined >= g.target;
        const mine = g.members.includes(me);

        return (
          <IonCard key={g.id} className="ion-no-margin" style={{ marginBottom: '16px' }}>
            <IonCardContent>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <div style={{ fontWeight: 700, fontSize: '16px' }}>{g.item}</div>
                <span className="custom-pill">{g.cat}</span>
              </div>
              <div style={{ fontSize: '12.5px', color: 'var(--ion-color-medium)', marginBottom: '8px' }}>
                {g.loc} · {g.note}
              </div>
              
              <div className="progress-container" style={{ margin: '12px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '4px' }}>
                  <span>
                    {lang === 'en' ? `${joined} of ${g.target} joined` : `${joined} من ${g.target} انضمّوا`}
                  </span>
                  <span style={{ color: full ? 'var(--ion-color-success)' : 'var(--ion-color-warning)' }}>
                    {full 
                      ? (lang === 'en' ? 'Completed' : 'مكتمل') 
                      : (lang === 'en' ? `${g.target - joined} needed` : `${g.target - joined} ناقص`)}
                  </span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'var(--ion-color-light)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${pct}%`, height: '100%', background: 'var(--ion-color-success)' }} />
                </div>
              </div>

              {full ? (
                <div style={{ background: 'var(--ion-color-success-tint)', color: 'var(--ion-color-success)', fontWeight: 700, fontSize: '13px', padding: '10px', borderRadius: '12px', textAlign: 'center' }}>
                  {lang === 'en' 
                    ? 'Wholesale price target activated - Organizer will communicate logistical dispatch next steps.' 
                    : 'تم تفعيل السعر الجماعي — سيتواصل المنظّم مع الأعضاء.'}
                </div>
              ) : mine ? (
                <IonButton expand="block" fill="clear" disabled>
                  {lang === 'en' ? 'You joined' : 'أنت منضمّ'}
                </IonButton>
              ) : (
                <IonButton expand="block" color="success" onClick={() => { joinGroup(g.id); toast(lang === 'en' ? "Joined group buy" : "انضممت للطلب الجماعي"); }}>
                  {lang === 'en' ? 'Join Group Buy' : 'انضم للطلب'}
                </IonButton>
              )}
            </IonCardContent>
          </IonCard>
        );
      })}

      <IonButton expand="block" color="primary" onClick={() => setOpen(true)} style={{ marginTop: '16px' }}>
        {lang === 'en' ? 'Start Group Buy Request' : 'ابدأ طلباً جماعياً'}
      </IonButton>

      <IonModal isOpen={open} onDidDismiss={() => setOpen(false)}>
        <CreateGroupModal 
          close={() => setOpen(false)} 
          create={createGroup} 
          me={me} 
          categories={categories} 
          locs={locs} 
          lang={lang}
        />
      </IonModal>
    </IonContent>
  );
};

interface CreateGroupProps {
  close: () => void;
  create: (group: Omit<GroupBuyItem, 'id'> & { id: string; t: number }) => void;
  me: string;
  categories: string[];
  locs: string[];
  lang: 'en' | 'ar';
}

const CreateGroupModal: React.FC<CreateGroupProps> = ({ close, create, me, categories, locs, lang }) => {
  const [item, setItem] = useState("");
  const [cat, setCat] = useState(categories[0]);
  const [loc, setLoc] = useState(locs[0] || "القوع");
  const [target, setTarget] = useState("5");
  const [note, setNote] = useState("");

  // Common local business inventory items for the selection list
  const suggestedItems = [
    { en: "Premium Wholesale Flour (25kg)", ar: "دقيق فاخر بالجملة (٢٥ كجم)" },
    { en: "Organic Cooking Oil Bulk (20L)", ar: "زيت طهي عضوي بالجملة (٢٠ لتر)" },
    { en: "Cardboard Packaging Boxes (x500)", ar: "صناديق كرتون للتغليف (٥٠٠ حبة)" },
    { en: "Eco-Friendly Paper Bags (x1000)", ar: "أكياس ورقية صديقة للبيئة (١٠٠٠ حبة)" },
    { en: "Raw Unrefined Sugar Bags (50kg)", ar: "أكياس سكر خام غير مكرر (٥٠ كجم)" },
    { en: "Specialty Coffee Beans (10kg)", ar: "حبوب بن مختصة (١٠ كجم)" }
  ];

  const submit = () => {
    if (!item.trim()) return;
    create({
      id: "g" + Date.now(),
      item: item.trim(),
      cat,
      loc,
      target: Number(target) || 3,
      note: note.trim() || (lang === 'en' ? "New group buy request." : "طلب جماعي جديد."),
      members: [me],
      t: Date.now()
    });
    close();
  };

  return (
    <>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{lang === 'en' ? 'New Group Purchase' : 'طلب جماعي جديد'}</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={close}>{lang === 'en' ? 'Cancel' : 'إلغاء'}</IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <p className="sub-text">
          {lang === 'en' 
            ? 'Define structural item details. Nearby businesses tracking matching metrics can join the logistics cluster.' 
            : 'حدّد ما تريد شراءه جماعياً، وسينضم إليك من يحتاج نفس الشيء.'}
        </p>
        
        {/* Updated Item field to choose from standard common items */}
        <IonItem lines="none" className="custom-input-item">
          <IonLabel position="stacked">{lang === 'en' ? 'Requested Item' : 'المنتج المطلوب'}</IonLabel>
          <IonSelect value={item} onIonChange={e => setItem(e.detail.value)} placeholder={lang === 'en' ? 'Select an item to buy' : 'اختر المنتج المراد شراؤه'}>
            {suggestedItems.map((si, i) => (
              <IonSelectOption key={i} value={lang === 'en' ? si.en : si.ar}>
                {lang === 'en' ? si.en : si.ar}
              </IonSelectOption>
            ))}
          </IonSelect>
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
          <IonLabel position="stacked">{lang === 'en' ? 'Target Member Count' : 'عدد المشاركين المستهدف'}</IonLabel>
          <IonInput type="number" value={target} onIonInput={e => setTarget(e.detail.value!)} />
        </IonItem>

        <IonItem lines="none" className="custom-input-item">
          <IonLabel position="stacked">{lang === 'en' ? 'Additional Notes' : 'ملاحظة'}</IonLabel>
          <IonTextarea rows={2} value={note} onIonInput={e => setNote(e.detail.value!)} placeholder={lang === 'en' ? 'Provide volume limits or delivery timelines...' : 'تفاصيل الكمية أو الموعد…'} />
        </IonItem>

        <IonButton expand="block" color="success" onClick={submit} style={{ marginTop: '24px' }}>
          {lang === 'en' ? 'Create Group Buy' : 'إنشاء الطلب الجماعي'}
        </IonButton>
      </IonContent>
    </>
  );
};