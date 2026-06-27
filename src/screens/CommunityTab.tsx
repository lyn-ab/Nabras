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

interface Post {
  id: string;
  type: 'need' | 'offer';
  cat: string;
  loc: string;
  text: string;
  author: string;
  comments: number;
}

interface CommunityTabProps {
  posts: Post[];
  addPost: (post: any) => void;
  categories: string[];
  locs: string[];
  lang: 'en' | 'ar';
}

export const CommunityTab: React.FC<CommunityTabProps> = ({ posts, addPost, categories, locs, lang }) => {
  const [filter, setFilter] = useState<'all' | 'need' | 'offer'>('all');
  const [q, setQ] = useState("");
  const [openModal, setOpenModal] = useState(false);

  const shown = posts.filter(p => filter === 'all' ? true : p.type === filter).filter(p => 
    !q || p.text.toLowerCase().includes(q.toLowerCase()) || 
    p.cat.toLowerCase().includes(q.toLowerCase()) || 
    p.loc.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <IonContent className="ion-padding">
      <h2 className="section-title">{lang === 'en' ? 'Community Boards' : 'المجتمع'}</h2>
      <p className="sub-text">
        {lang === 'en' 
          ? 'Local business interaction dashboard. Log structural requests or coordinate supplies with neighbors.' 
          : 'سوق محلي بسيط: انشر ما تحتاجه أو ما تعرضه، وتواصل مباشرة مع جيرانك في العمل.'}
      </p>

      <IonSearchbar 
        value={q} 
        onIonInput={e => setQ(e.detail.value!)} 
        placeholder={lang === 'en' ? 'Search board...' : 'ابحث…'}
        className="custom-searchbar"
      />

      <div style={{ display: 'flex', gap: '8px', margin: '12px 0' }}>
        <IonButton size="small" fill={filter === 'all' ? 'solid' : 'outline'} onClick={() => setFilter('all')}>
          {lang === 'en' ? 'All' : 'الكل'}
        </IonButton>
        <IonButton size="small" fill={filter === 'need' ? 'solid' : 'outline'} onClick={() => setFilter('need')}>
          {lang === 'en' ? 'Demands' : 'مطلوب'}
        </IonButton>
        <IonButton size="small" fill={filter === 'offer' ? 'solid' : 'outline'} onClick={() => setFilter('offer')}>
          {lang === 'en' ? 'Offers' : 'معروض'}
        </IonButton>
      </div>

      {shown.map(p => (
        <IonCard key={p.id} className="ion-no-margin" style={{ marginBottom: '12px' }}>
          <IonCardContent>
            <div style={{ fontSize: '11px', color: 'var(--ion-color-medium)' }}>Location: {p.loc}</div>
            <div style={{ fontWeight: 'bold', color: p.type === 'need' ? 'var(--ion-color-danger)' : 'var(--ion-color-success)', fontSize: '12px', margin: '4px 0' }}>
              {p.type === 'need' ? (lang === 'en' ? 'Required' : 'مطلوب') : (lang === 'en' ? 'Offered' : 'معروض')} · {p.cat}
            </div>
            <p style={{ color: 'var(--ion-color-dark)', margin: '6px 0', fontSize: '14px' }}>{p.text}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--ion-color-medium)' }}>
              <span>{p.author}</span>
              <span>{p.type === 'need' ? `${p.comments} replies` : (lang === 'en' ? 'Contact seller' : 'تواصل')}</span>
            </div>
          </IonCardContent>
        </IonCard>
      ))}

      <IonButton expand="block" style={{ marginTop: '16px' }} onClick={() => setOpenModal(true)}>
        {lang === 'en' ? 'New Post' : 'منشور جديد'}
      </IonButton>

      <IonModal isOpen={openModal} onDidDismiss={() => setOpenModal(false)}>
        <NewPostModal close={() => setOpenModal(false)} addPost={addPost} categories={categories} locs={locs} lang={lang} />
      </IonModal>
    </IonContent>
  );
};

interface NewPostProps {
  close: () => void;
  addPost: (post: any) => void;
  categories: string[];
  locs: string[];
  lang: 'en' | 'ar';
}
const NewPostModal: React.FC<NewPostProps> = ({ close, addPost, categories, locs, lang }) => {
  const [type, setType] = useState<'need' | 'offer'>('need');
  const [cat, setCat] = useState(categories[0]);
  const [loc, setLoc] = useState(locs[0] || "القوع");
  const [text, setText] = useState("");

  const submit = () => {
    if (!text.trim()) return;
    addPost({
      id: "u" + Date.now(),
      type,
      cat,
      loc,
      text: text.trim(),
      author: lang === 'en' ? 'You' : 'أنت',
      comments: 0,
      t: Date.now()
    });
    close();
  };

  return (
    <>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{lang === 'en' ? 'New Post' : 'منشور جديد'}</IonTitle>
          <IonButtons slot="end"><IonButton onClick={close}>{lang === 'en' ? 'Cancel' : 'إلغاء'}</IonButton></IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
          <IonButton fill={type === 'need' ? 'solid' : 'outline'} size="small" onClick={() => setType('need')}>
            {lang === 'en' ? 'Demand' : 'مطلوب'}
          </IonButton>
          <IonButton fill={type === 'offer' ? 'solid' : 'outline'} size="small" onClick={() => setType('offer')}>
            {lang === 'en' ? 'Offer' : 'معروض'}
          </IonButton>
        </div>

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
          <IonLabel position="stacked">{lang === 'en' ? 'Details' : 'التفاصيل'}</IonLabel>
          <IonTextarea rows={3} value={text} onIonInput={e => setText(e.detail.value!)} />
        </IonItem>

        <IonButton expand="block" color="success" onClick={submit} style={{ marginTop: '20px' }}>
          {lang === 'en' ? 'Publish' : 'نشر'}
        </IonButton>
      </IonContent>
    </>
  );
};