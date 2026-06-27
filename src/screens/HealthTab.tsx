import React, { useState } from 'react';
import { 
  IonContent, 
  IonButton, 
  IonCard, 
  IonCardContent, 
  IonText 
} from '@ionic/react';

interface HealthTabProps {
  answers: Array<number | null>;
  setAnswers: (ans: Array<number | null>) => void;
  result: any;
  setResult: (res: any) => void;
  questions: string[];
  questionOptions: Array<{ v: number; l_ar: string; l_en: string }>;
  lang: 'en' | 'ar';
}

export const HealthTab: React.FC<HealthTabProps> = ({ 
  answers, setAnswers, result, setResult, questions, questionOptions, lang 
}) => {
  const [step, setStep] = useState<number>(result ? questions.length : 0);
  const [loading, setLoading] = useState<boolean>(false);

  const pickOption = (v: number) => {
    const updated = [...answers];
    updated[step] = v;
    setAnswers(updated);
    
    setTimeout(() => {
      if (step < questions.length - 1) {
        setStep(step + 1);
      } else {
        processResults(updated);
      }
    }, 200);
  };

  const processResults = (currentAnswers: Array<number | null>) => {
    setLoading(true);
    setStep(questions.length);
    
    // Simulate AI diagnostic parsing step matching source
    setTimeout(() => {
      setResult({
        score: 78,
        strengths: lang === 'en' ? ["Direct communication channel with your users"] : ["معرفة مباشرة بزبائنك"],
        attention: lang === 'en' ? ["Data structuring optimization required"] : ["تنظيم البيانات المالي"],
        recommendations: lang === 'en' ? ["Log sales on a daily basis", "Compare competitor price structures"] : ["سجّل المبيعات يومياً", "قارن أسعار الموردين"]
      });
      setLoading(false);
    }, 1000);
  };

  const resetQuiz = () => {
    setAnswers(Array(questions.length).fill(null));
    setResult(null);
    setStep(0);
  };

  if (loading) {
    return (
      <IonContent className="ion-padding ion-text-center">
        <h2 className="section-title">{lang === 'en' ? 'Analyzing Business Health...' : 'نحلّل عملك…'}</h2>
      </IonContent>
    );
  }

  if (result) {
    return (
      <IonContent className="ion-padding">
        <h2 className="section-title">{lang === 'en' ? 'Assessment Results' : 'نتيجة التقييم'}</h2>
        
        <IonCard className="ion-no-margin" style={{ marginBottom: '16px', textAlign: 'center' }}>
          <IonCardContent style={{ padding: '24px' }}>
            <div style={{ fontSize: '48px', fontWeight: 'bold', color: 'var(--ion-color-success)' }}>{result.score}</div>
            <div style={{ color: 'var(--ion-color-medium)', fontSize: '13px' }}>{lang === 'en' ? 'out of 100' : 'من ١٠٠'}</div>
          </IonCardContent>
        </IonCard>

        {result.strengths?.length > 0 && (
          <IonCard className="ion-no-margin" style={{ marginBottom: '12px' }}>
            <IonCardContent>
              <div style={{ fontWeight: 700, marginBottom: '8px' }}>{lang === 'en' ? 'Strengths' : 'نقاط القوة'}</div>
              {result.strengths.map((s: string, i: number) => (
                <div key={i} style={{ display: 'flex', margin: '4px 0', fontSize: '14px' }}>
                  <span style={{ color: 'var(--ion-color-success)', marginEnd: '8px' }}>✓</span> {s}
                </div>
              ))}
            </IonCardContent>
          </IonCard>
        )}

        {result.attention?.length > 0 && (
          <IonCard className="ion-no-margin" style={{ marginBottom: '12px' }}>
            <IonCardContent>
              <div style={{ fontWeight: 700, marginBottom: '8px' }}>{lang === 'en' ? 'Needs Attention' : 'يحتاج انتباهاً'}</div>
              {result.attention.map((s: string, i: number) => (
                <div key={i} style={{ display: 'flex', margin: '4px 0', fontSize: '14px' }}>
                  <span style={{ color: 'var(--ion-color-warning)', marginEnd: '8px' }}>!</span> {s}
                </div>
              ))}
            </IonCardContent>
          </IonCard>
        )}

        {result.recommendations?.length > 0 && (
          <IonCard className="ion-no-margin" style={{ marginBottom: '16px' }}>
            <IonCardContent>
              <div style={{ fontWeight: 700, marginBottom: '8px' }}>{lang === 'en' ? 'Recommendations' : 'التوصيات'}</div>
              {result.recommendations.map((s: string, i: number) => (
                <div key={i} style={{ display: 'flex', margin: '4px 0', fontSize: '14px' }}>
                  <span style={{ color: 'var(--ion-color-primary)', marginEnd: '8px' }}>•</span> {s}
                </div>
              ))}
            </IonCardContent>
          </IonCard>
        )}

        <IonButton expand="block" fill="outline" onClick={resetQuiz}>
          {lang === 'en' ? 'Retake Assessment' : 'إعادة التقييم'}
        </IonButton>
      </IonContent>
    );
  }

  return (
    <IonContent className="ion-padding">
      <h2 className="section-title">{lang === 'en' ? 'Evaluate Your Business' : 'تقييم عملك'}</h2>
      <p className="sub-text">
        {lang === 'en' 
          ? 'Answer simple operational questions to gauge your standing alignment with current raw market trends.' 
          : 'أسئلة بسيطة. سنحوّل ما تعرفه عن عملك إلى تشخيص واضح وفرص مرتبطة بطلب السوق حولك.'}
      </p>

      <div style={{ width: '100%', height: '4px', background: 'var(--ion-color-light)', borderRadius: '2px', marginBottom: '8px' }}>
        <div style={{ width: `${((step + 1) / questions.length) * 100}%`, height: '100%', background: 'var(--ion-color-primary)' }} />
      </div>
      
      <div style={{ color: 'var(--ion-color-medium)', fontSize: '13px', marginBottom: '8px' }}>
        {lang === 'en' ? `Question ${step + 1} of ${questions.length}` : `السؤال ${step + 1} من ${questions.length}`}
      </div>

      <div style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '20px', minHeight: '48px' }}>
        {questions[step]}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {questionOptions.map(o => (
          <IonButton 
            key={o.v} 
            expand="block" 
            fill={answers[step] === o.v ? 'solid' : 'outline'} 
            color="primary"
            onClick={() => pickOption(o.v)}
            style={{ textAlign: 'start' }}
          >
            {lang === 'en' ? o.l_en : o.l_ar}
          </IonButton>
        ))}
      </div>

      {step > 0 && (
        <IonButton fill="clear" size="small" onClick={() => setStep(step - 1)} style={{ marginTop: '16px' }}>
          {lang === 'en' ? 'Previous Question' : 'السؤال السابق'}
        </IonButton>
      )}
    </IonContent>
  );
};