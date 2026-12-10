'use client';
import React, { useState } from 'react';

export function computeClassificationMetrics(tp: number, fp: number, fn: number, tn: number) {
  const total = tp + fp + fn + tn;
  const accuracy = total ? (tp + tn) / total : 0;
  const precision = tp + fp ? tp / (tp + fp) : 0;
  const recall = tp + fn ? tp / (tp + fn) : 0;
  const f1 = precision + recall ? (2 * precision * recall) / (precision + recall) : 0;
  return { accuracy, precision, recall, f1 };
}

export function AiDikwVisual() {
  const [tier, setTier] = useState(3);
  const tiers = [
    { name: 'Bilgelik (Karar)', desc: 'Örüntü, bütçe ve etik ilkelerle eylem kararı: "Cuma sabahı +200 adet ek stok ayır."', y: 18, w: 130 },
    { name: 'Bilgi (Örüntü)', desc: 'Haftalar arası karşılaştırma: "Hafta sonu talebi %40 artıyor."', y: 54, w: 220 },
    { name: 'Enformasyon (Bağlam)', desc: 'Tarih ve ürüne göre düzenlenmiş tablo: "Cuma günlük toplamı: 73 adet."', y: 90, w: 310 },
    { name: 'Veri (Ham)', desc: 'Tek başına bağlamsız ham kayıtlar: "24, 31, 18."', y: 126, w: 400 },
  ];
  const active = tiers[tier];

  return (
    <section className="guide-visual-card" aria-label="DIKW piramidi etkileşimli görseli">
      <div className="guide-visual-head">
        <h2>Etkileşimli DIKW Piramidi (Katmana Tıkla)</h2>
      </div>
      <svg viewBox="0 0 640 175" className="guide-svg" role="img" aria-label="DIKW piramidi">
        {tiers.map((t, idx) => {
          const isSel = idx === tier;
          const x = 220 - t.w / 2;
          return (
            <g key={t.name} style={{ cursor: 'pointer' }} onClick={() => setTier(idx)}>
              <rect
                x={x}
                y={t.y}
                width={t.w}
                height="30"
                rx="6"
                fill={isSel ? 'var(--wash)' : 'var(--surface)'}
                stroke={isSel ? 'var(--accent)' : 'var(--line)'}
                strokeWidth={isSel ? 2.4 : 1.4}
              />
              <text x="220" y={t.y + 20} textAnchor="middle" fontSize="12.5" fontWeight={isSel ? '700' : '600'} fill={isSel ? 'var(--accent)' : 'var(--ink)'}>
                {t.name}
              </text>
            </g>
          );
        })}
        <rect x="440" y="28" width="185" height="118" rx="10" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x="532" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">{active.name}</text>
        <foreignObject x="452" y="64" width="162" height="74">
          <p style={{ margin: 0, fontSize: 11.5, lineHeight: 1.45, color: 'var(--ink)' }}>{active.desc}</p>
        </foreignObject>
      </svg>
      <p className="visual-mobile-summary"><strong>{active.name}:</strong> {active.desc}</p>
    </section>
  );
}

export function AiPipelineVisual() {
  const [stage, setStage] = useState(1);
  const stages = [
    { title: '1. Veri & Etiket', detail: 'Eksik/hatalı kayıtlar temizlenir; denetimli öğrenmede etiketler eklenir.' },
    { title: '2. Eğitim (Model)', detail: 'Model yalnızca eğitim setindeki örüntüleri öğrenerek parametrelerini ayarlar.' },
    { title: '3. Bağımsız Test', detail: 'Hiç görmediği test verisiyle genelleme başarısı (F1/Accuracy) ölçülür.' },
    { title: '4. İnsan Denetimi', detail: 'Yanlılık, güvenlik ve açıklanabilirlik kontrol edilir; son karar insandadır.' },
  ];

  return (
    <section className="guide-visual-card" aria-label="Yapay zekâ model yaşam döngüsü">
      <div className="guide-visual-head">
        <h2>Yapay Zekâ Model Yaşam Döngüsü (Aşamaya Tıkla)</h2>
      </div>
      <svg viewBox="0 0 640 115" className="guide-svg" role="img" aria-label="Veri hazırlama ve model eğitimi akışı">
        {stages.map((s, idx) => {
          const x = 14 + idx * 158;
          const active = idx === stage;
          return (
            <g key={s.title} style={{ cursor: 'pointer' }} onClick={() => setStage(idx)}>
              <rect
                x={x}
                y="26"
                width="136"
                height="58"
                rx="9"
                fill={active ? 'var(--wash)' : 'var(--surface)'}
                stroke={active ? 'var(--accent)' : 'var(--line)'}
                strokeWidth={active ? 2.4 : 1.5}
              />
              <text x={x + 68} y="60" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={active ? 'var(--accent)' : 'var(--ink)'}>
                {s.title}
              </text>
              {idx < stages.length - 1 && (
                <>
                  <line x1={x + 136} y1="55" x2={x + 150} y2="55" stroke="var(--accent)" strokeWidth="2" />
                  <polygon points={`${x + 150},50 ${x + 158},55 ${x + 150},60`} fill="var(--accent)" />
                </>
              )}
            </g>
          );
        })}
      </svg>
      <p className="visual-explanation" aria-live="polite">
        <strong>{stages[stage].title}:</strong> {stages[stage].detail}
      </p>
    </section>
  );
}

export function AiLearningVisual() {
  const [mode, setMode] = useState<'class' | 'reg' | 'cluster' | 'tree'>('class');

  return (
    <section className="guide-visual-card" aria-label="Makine öğrenmesi türleri görseli">
      <div className="guide-visual-head">
        <h2>Makine Öğrenmesi Görevleri Karşılaştırması</h2>
        <div className="visual-choices">
          <button type="button" aria-pressed={mode === 'class'} onClick={() => setMode('class')}>Sınıflandırma</button>
          <button type="button" aria-pressed={mode === 'reg'} onClick={() => setMode('reg')}>Regresyon</button>
          <button type="button" aria-pressed={mode === 'cluster'} onClick={() => setMode('cluster')}>Kümeleme</button>
          <button type="button" aria-pressed={mode === 'tree'} onClick={() => setMode('tree')}>Karar Ağacı</button>
        </div>
      </div>
      <svg viewBox="0 0 640 165" className="guide-svg" role="img" aria-label="Makine öğrenmesi görseli">
        {mode === 'tree' ? (
          <>
            <rect x="120" y="16" width="130" height="34" rx="7" fill="var(--wash)" stroke="var(--accent)" strokeWidth="2" />
            <text x="185" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">Gelir &gt; 30B?</text>
            <line x1="150" y1="50" x2="100" y2="96" stroke="var(--good)" strokeWidth="2" />
            <line x1="220" y1="50" x2="270" y2="96" stroke="var(--bad)" strokeWidth="2" />
            <rect x="46" y="96" width="108" height="36" rx="7" fill="color-mix(in srgb,var(--good) 12%,var(--paper))" stroke="var(--good)" strokeWidth="1.8" />
            <text x="100" y="119" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--good)">Evet → Onay</text>
            <rect x="216" y="96" width="108" height="36" rx="7" fill="color-mix(in srgb,var(--bad) 12%,var(--paper))" stroke="var(--bad)" strokeWidth="1.8" />
            <text x="270" y="119" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--bad)">Hayır → İncele</text>
            <text x="360" y="58" fontSize="13.5" fontWeight="700" fill="var(--ink)">Karar Ağacı (Yorumlanabilir)</text>
            <text x="360" y="88" fontSize="12.5" fill="var(--muted)">Veriyi en yüksek bilgi kazancına göre</text>
            <text x="360" y="108" fontSize="12.5" fill="var(--muted)">dallara ayırarak şeffaf kurallar üretir.</text>
          </>
        ) : (
          <>
            <line x1="45" y1="142" x2="305" y2="142" stroke="var(--muted)" strokeWidth="1.4" />
            <line x1="45" y1="142" x2="45" y2="18" stroke="var(--muted)" strokeWidth="1.4" />
            {mode === 'class' && (
              <>
                <line x1="65" y1="130" x2="280" y2="30" stroke="var(--accent)" strokeWidth="2.5" strokeDasharray="5,4" />
                {[[85, 50], [110, 72], [140, 44], [155, 65]].map(([x, y], i) => <circle key={`a${i}`} cx={x} cy={y} r="6" fill="var(--good)" />)}
                {[[185, 118], [215, 98], [240, 122], [260, 88]].map(([x, y], i) => <rect key={`b${i}`} x={x - 5} y={y - 5} width="10" height="10" fill="var(--bad)" />)}
                <text x="345" y="54" fontSize="14" fontWeight="700" fill="var(--ink)">Denetimli · Sınıflandırma</text>
                <text x="345" y="82" fontSize="12.5" fill="var(--muted)">Etiketli veriyi kategorilere ayırır (Spam / Normal).</text>
              </>
            )}
            {mode === 'reg' && (
              <>
                <line x1="65" y1="125" x2="285" y2="32" stroke="var(--accent)" strokeWidth="2.6" />
                {[[80, 120], [115, 98], [150, 92], [185, 70], [220, 62], [260, 40]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5.5" fill="var(--good)" />)}
                <text x="345" y="54" fontSize="14" fontWeight="700" fill="var(--ink)">Denetimli · Regresyon</text>
                <text x="345" y="82" fontSize="12.5" fill="var(--muted)">Sürekli sayısal değer tahmin eder (Ev fiyatı, sıcaklık).</text>
              </>
            )}
            {mode === 'cluster' && (
              <>
                <circle cx="118" cy="68" r="36" fill="color-mix(in srgb,var(--accent) 12%,var(--paper))" stroke="var(--accent)" strokeDasharray="4,3" />
                <circle cx="235" cy="102" r="36" fill="color-mix(in srgb,var(--good) 12%,var(--paper))" stroke="var(--good)" strokeDasharray="4,3" />
                {[[105, 58], [126, 74], [112, 82]].map(([x, y], i) => <circle key={`c1${i}`} cx={x} cy={y} r="5" fill="var(--accent)" />)}
                {[[222, 94], [244, 110], [238, 88]].map(([x, y], i) => <circle key={`c2${i}`} cx={x} cy={y} r="5" fill="var(--good)" />)}
                <text x="345" y="54" fontSize="14" fontWeight="700" fill="var(--ink)">Denetimsiz · Kümeleme (K-Means)</text>
                <text x="345" y="82" fontSize="12.5" fill="var(--muted)">Etiket olmadan benzer örnekleri gruplar.</text>
              </>
            )}
          </>
        )}
      </svg>
    </section>
  );
}

export function AiNeuralNetVisual() {
  const [x1, setX1] = useState(0.8);
  const [x2, setX2] = useState(0.4);
  const h1 = Math.max(0, 0.7 * x1 + 0.5 * x2 - 0.1);
  const h2 = Math.max(0, 0.3 * x1 + 0.9 * x2 - 0.2);
  const z = 0.8 * h1 + 0.6 * h2;
  const out = 1 / (1 + Math.exp(-z));

  return (
    <section className="guide-visual-card" aria-label="Yapay sinir ağı ileri yayılım simülatörü">
      <div className="guide-visual-head">
        <h2>Etkileşimli Yapay Sinir Ağı (İleri Yayılım)</h2>
      </div>
      <div className="sim-param-bar">
        <label className="sim-slider-label">
          x₁ = <strong>{x1.toFixed(1)}</strong>
          <input type="range" min={0} max={1} step={0.1} value={x1} onChange={e => setX1(Number(e.target.value))} />
        </label>
        <label className="sim-slider-label">
          x₂ = <strong>{x2.toFixed(1)}</strong>
          <input type="range" min={0} max={1} step={0.1} value={x2} onChange={e => setX2(Number(e.target.value))} />
        </label>
        <span className="sim-pill">Çıktı (Sigmoid): <strong>{(out * 100).toFixed(1)}%</strong></span>
      </div>
      <svg viewBox="0 0 640 165" className="guide-svg" role="img" aria-label="Yapay sinir ağı katmanları">
        {[[85, 50], [85, 120]].map(([ix, iy], i) =>
          [[245, 50], [245, 120]].map(([hx, hy], j) => (
            <line key={`${i}-${j}`} x1={ix} y1={iy} x2={hx} y2={hy} stroke="var(--line)" strokeWidth="2" />
          )),
        )}
        {[[245, 50], [245, 120]].map(([hx, hy], j) => (
          <line key={`o${j}`} x1={hx} y1={hy} x2="400" y2="85" stroke="var(--accent)" strokeWidth="2.2" />
        ))}
        <circle cx="85" cy="50" r="22" fill="var(--wash)" stroke="var(--accent)" strokeWidth="2" />
        <text x="85" y="55" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink)">{x1.toFixed(1)}</text>
        <circle cx="85" cy="120" r="22" fill="var(--wash)" stroke="var(--accent)" strokeWidth="2" />
        <text x="85" y="125" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink)">{x2.toFixed(1)}</text>

        <circle cx="245" cy="50" r="24" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2" />
        <text x="245" y="55" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">{h1.toFixed(2)}</text>
        <circle cx="245" cy="120" r="24" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2" />
        <text x="245" y="125" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">{h2.toFixed(2)}</text>

        <circle cx="400" cy="85" r="28" fill="color-mix(in srgb,var(--good) 16%,var(--paper))" stroke="var(--good)" strokeWidth="2.4" />
        <text x="400" y="90" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--good)">{out.toFixed(2)}</text>

        <text x="85" y="156" textAnchor="middle" fontSize="11" fill="var(--muted)">Girdi Katmanı</text>
        <text x="245" y="156" textAnchor="middle" fontSize="11" fill="var(--muted)">Gizli Katman (ReLU)</text>
        <text x="400" y="156" textAnchor="middle" fontSize="11" fill="var(--muted)">Çıktı (Sigmoid)</text>
        <text x="460" y="68" fontSize="12.5" fontWeight="700" fill="var(--ink)">Ağırlıklı Toplam +</text>
        <text x="460" y="88" fontSize="12.5" fontWeight="700" fill="var(--ink)">Aktivasyon Fonksiyonu</text>
        <text x="460" y="112" fontSize="11.5" fill="var(--muted)">Girdiler değiştikçe tahmin</text>
        <text x="460" y="128" fontSize="11.5" fill="var(--muted)">olasılığı anlık güncellenir.</text>
      </svg>
    </section>
  );
}

export function AiMetricsVisual() {
  const [threshold, setThreshold] = useState(50);
  // Deterministic synthetic confusion matrix shifting with threshold (30..80)
  const shift = Math.round((threshold - 50) / 10);
  const tp = Math.max(20, 42 - shift * 4);
  const fn = Math.max(2, 8 + shift * 4);
  const fp = Math.max(2, 10 - shift * 3);
  const tn = Math.max(20, 40 + shift * 3);
  const m = computeClassificationMetrics(tp, fp, fn, tn);

  return (
    <section className="guide-visual-card" aria-label="Hata matrisi ve sınıflandırma metrikleri">
      <div className="guide-visual-head">
        <h2>Etkileşimli Hata Matrisi (Confusion Matrix) &amp; F1</h2>
      </div>
      <div className="sim-param-bar">
        <label className="sim-slider-label">
          Karar eşiği: <strong>% {threshold}</strong>
          <input type="range" min={30} max={80} step={10} value={threshold} onChange={e => setThreshold(Number(e.target.value))} />
        </label>
        <span className="sim-pill">F1: <strong>{(m.f1 * 100).toFixed(1)}%</strong></span>
      </div>
      <svg viewBox="0 0 640 165" className="guide-svg" role="img" aria-label="Hata matrisi metrikleri">
        <rect x="42" y="24" width="115" height="56" rx="7" fill="color-mix(in srgb,var(--good) 14%,var(--paper))" stroke="var(--good)" strokeWidth="1.8" />
        <rect x="165" y="24" width="115" height="56" rx="7" fill="color-mix(in srgb,var(--bad) 12%,var(--paper))" stroke="var(--bad)" strokeWidth="1.8" />
        <rect x="42" y="88" width="115" height="56" rx="7" fill="var(--wash)" stroke="var(--line)" strokeWidth="1.5" />
        <rect x="165" y="88" width="115" height="56" rx="7" fill="var(--wash)" stroke="var(--line)" strokeWidth="1.5" />
        <text x="99" y="48" textAnchor="middle" fontSize="12" fill="var(--good)">TP (Doğru Pozitif)</text>
        <text x="99" y="70" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--good)">{tp}</text>
        <text x="222" y="48" textAnchor="middle" fontSize="12" fill="var(--bad)">FN (Kaçırılan)</text>
        <text x="222" y="70" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--bad)">{fn}</text>
        <text x="99" y="112" textAnchor="middle" fontSize="12" fill="var(--muted)">FP (Yanlış Alarm)</text>
        <text x="99" y="134" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--ink)">{fp}</text>
        <text x="222" y="112" textAnchor="middle" fontSize="12" fill="var(--muted)">TN (Doğru Negatif)</text>
        <text x="222" y="134" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--ink)">{tn}</text>

        <text x="315" y="44" fontSize="13.5" fontWeight="700" fill="var(--ink)">Accuracy (Doğruluk): {(m.accuracy * 100).toFixed(1)}%</text>
        <text x="315" y="72" fontSize="13.5" fontWeight="700" fill="var(--accent)">Precision (Kesinlik): {(m.precision * 100).toFixed(1)}%</text>
        <text x="315" y="100" fontSize="13.5" fontWeight="700" fill="var(--good)">Recall (Duyarlılık): {(m.recall * 100).toFixed(1)}%</text>
        <text x="315" y="128" fontSize="13.5" fontWeight="700" fill="var(--ink)">F1 Skoru: {(m.f1 * 100).toFixed(1)}%</text>
      </svg>
    </section>
  );
}

export function AiFitVisual() {
  const [fit, setFit] = useState<'under' | 'good' | 'over'>('good');
  const info = {
    under: { title: 'Underfitting (Yetersiz Uyum)', train: '%38 hata', test: '%40 hata', desc: 'Model çok basit; hem eğitim hem test verisinde başarısız.' },
    good: { title: 'İdeal Uyum (Genelleme)', train: '%6 hata', test: '%8 hata', desc: 'Model gerçek örüntüyü yakalar, yeni veride de tutarlıdır.' },
    over: { title: 'Overfitting (Aşırı Öğrenme)', train: '%1 hata', test: '%34 hata', desc: 'Model eğitim verisini ezberler; yeni test verisinde çöker.' },
  }[fit];

  return (
    <section className="guide-visual-card" aria-label="Overfitting ve Underfitting görseli">
      <div className="guide-visual-head">
        <h2>Model Uyumu: Underfitting vs Overfitting</h2>
        <div className="visual-choices">
          <button type="button" aria-pressed={fit === 'under'} onClick={() => setFit('under')}>Underfitting</button>
          <button type="button" aria-pressed={fit === 'good'} onClick={() => setFit('good')}>İdeal Uyum</button>
          <button type="button" aria-pressed={fit === 'over'} onClick={() => setFit('over')}>Overfitting</button>
        </div>
      </div>
      <svg viewBox="0 0 640 165" className="guide-svg" role="img" aria-label="Model uyum grafiği">
        <line x1="45" y1="142" x2="305" y2="142" stroke="var(--muted)" strokeWidth="1.4" />
        <line x1="45" y1="142" x2="45" y2="18" stroke="var(--muted)" strokeWidth="1.4" />
        {[[75, 118], [115, 86], [155, 62], [195, 56], [235, 76], [275, 112]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="5" fill="var(--ink)" />
        ))}
        {fit === 'under' && <line x1="65" y1="90" x2="285" y2="82" stroke="var(--bad)" strokeWidth="2.8" />}
        {fit === 'good' && <path d="M 65 124 Q 175 18 285 118" fill="none" stroke="var(--good)" strokeWidth="2.8" />}
        {fit === 'over' && <path d="M 65 125 L 75 118 L 95 135 L 115 86 L 135 110 L 155 62 L 175 95 L 195 56 L 215 102 L 235 76 L 255 126 L 275 112" fill="none" stroke="var(--bad)" strokeWidth="2.4" />}

        <text x="340" y="46" fontSize="14" fontWeight="700" fill={fit === 'good' ? 'var(--good)' : 'var(--bad)'}>{info.title}</text>
        <text x="340" y="76" fontSize="13" fill="var(--ink)">Eğitim hatası: <strong>{info.train}</strong> · Test hatası: <strong>{info.test}</strong></text>
        <text x="340" y="108" fontSize="12.5" fill="var(--muted)">{info.desc}</text>
      </svg>
    </section>
  );
}
