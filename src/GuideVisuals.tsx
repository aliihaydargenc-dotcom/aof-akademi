'use client';
import React, { useState } from 'react';
import type { VisualKind } from './data/lesson-guides';

type FlowCard = {
  title: string;
  desc: string;
  code?: string;
  tone?: 'accent' | 'good' | 'bad' | 'neutral';
};

function FlowGrid({ title, cards }: { title: string; cards: FlowCard[] }) {
  return (
    <section className="guide-visual-card" aria-label={title}>
      <div className="guide-visual-head">
        <h2>{title}</h2>
      </div>
      <div className="visual-flow-grid">
        {cards.map((card, idx) => (
          <div key={card.title} className={`visual-flow-card tone-${card.tone ?? 'neutral'}`}>
            <div className="visual-flow-top">
              <span className="visual-flow-step">{idx + 1}</span>
              <strong>{card.title}</strong>
            </div>
            <p>{card.desc}</p>
            {card.code && <code className="visual-flow-code">{card.code}</code>}
          </div>
        ))}
      </div>
    </section>
  );
}

export function GuideVisual({ kind }: { kind: VisualKind }) {
  const [tab, setTab] = useState(0);

  if (kind === 'matrix') {
    const tabs = ['Boyut (m × n)', 'Transpoz (Aᵀ)', 'Birim Matris (I)'];
    return (
      <section className="guide-visual-card" aria-label="Görsel matris anlatımı">
        <div className="guide-visual-head">
          <h2>Görsel Anlatım: Satır × Sütun ve Matris Yapısı</h2>
          <div className="visual-choices">
            {tabs.map((label, i) => (
              <button key={label} type="button" aria-pressed={tab === i} onClick={() => setTab(i)}>{label}</button>
            ))}
          </div>
        </div>
        {tab === 2 ? (
          <svg viewBox="0 0 640 165" className="guide-svg" role="img" aria-label="3x3 Birim Matris">
            <text x="320" y="20" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">3 × 3 Birim Matris (I₃): Ana Köşegen 1, Diğerleri 0</text>
            <path d="M 225 34 L 215 34 L 215 144 L 225 144" fill="none" stroke="var(--ink)" strokeWidth="2.5" />
            <path d="M 415 34 L 425 34 L 425 144 L 415 144" fill="none" stroke="var(--ink)" strokeWidth="2.5" />
            {[0, 1, 2].map(r => (
              <rect key={r} x={244 + r * 60} y={42 + r * 34} width="32" height="26" rx="5" fill="var(--wash)" stroke="var(--accent)" strokeWidth="1.5" />
            ))}
            <g fontSize="15" fontWeight="700" textAnchor="middle" fill="var(--ink)">
              <text x="260" y="60">1</text><text x="320" y="60">0</text><text x="380" y="60">0</text>
              <text x="260" y="94">0</text><text x="320" y="94">1</text><text x="380" y="94">0</text>
              <text x="260" y="128">0</text><text x="320" y="128">0</text><text x="380" y="128">1</text>
            </g>
            <text x="320" y="160" textAnchor="middle" fontSize="12" fill="var(--muted)">A · I = A (Çarpmada etkisiz eleman)</text>
          </svg>
        ) : (
          <svg viewBox="0 0 680 175" className="guide-svg" role="img" aria-label="2x3 Matris ve Transpozu">
            <text x="145" y="20" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">A Matrisi (2 Satır × 3 Sütun = 2 × 3)</text>
            <path d="M 40 34 L 30 34 L 30 138 L 40 138" fill="none" stroke="var(--ink)" strokeWidth="2.5" />
            <path d="M 250 34 L 260 34 L 260 138 L 250 138" fill="none" stroke="var(--ink)" strokeWidth="2.5" />
            <rect x="44" y="42" width="202" height="40" rx="6" fill="var(--wash)" stroke="var(--accent)" strokeWidth="1.5" />
            <g fontSize="15" fontWeight="700" textAnchor="middle" fill="var(--ink)">
              <text x="80" y="68">4</text><text x="145" y="68">1</text><text x="210" y="68">7</text>
              <text x="80" y="116">2</text><text x="145" y="116">0</text><text x="210" y="116">5</text>
            </g>
            <text x="145" y="160" textAnchor="middle" fontSize="12" fill="var(--accent)">1. Satır = 1. Gözlemin 3 özelliği</text>
            <path d="M 285 88 L 365 88" stroke="var(--accent)" strokeWidth="2.5" />
            <polygon points="365,83 376,88 365,93" fill="var(--accent)" />
            <text x="328" y="76" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">{tab === 1 ? 'Transpoz (Aᵀ)' : 'Satır ↔ Sütun'}</text>
            <text x="530" y="20" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--good)">Aᵀ Matrisi (3 × 2)</text>
            <path d="M 455 34 L 445 34 L 445 152 L 455 152" fill="none" stroke="var(--ink)" strokeWidth="2.5" />
            <path d="M 605 34 L 615 34 L 615 152 L 605 152" fill="none" stroke="var(--ink)" strokeWidth="2.5" />
            <rect x="462" y="40" width="54" height="106" rx="6" fill="color-mix(in srgb,var(--good) 12%,var(--paper))" stroke="var(--good)" strokeWidth="1.5" />
            <g fontSize="15" fontWeight="700" textAnchor="middle" fill="var(--ink)">
              <text x="489" y="65">4</text><text x="570" y="65">2</text>
              <text x="489" y="99">1</text><text x="570" y="99">0</text>
              <text x="489" y="133">7</text><text x="570" y="133">5</text>
            </g>
            <text x="530" y="169" textAnchor="middle" fontSize="12" fill="var(--good)">Satırlar dikey sütuna dönüştü</text>
          </svg>
        )}
        <p className="visual-mobile-summary">
          <strong>Özet:</strong>{' '}
          {tab === 2
            ? 'Birim matriste (I) ana köşegen 1, diğer elemanlar 0 olur (A · I = A).'
            : 'Boyut her zaman Satır × Sütun sırasıyla yazılır; transpozda (Aᵀ) satırlar sütuna döner.'}
        </p>
      </section>
    );
  }

  if (kind === 'determinant') {
    return (
      <section className="guide-visual-card" aria-label="Determinant alan ölçeği görseli">
        <div className="guide-visual-head">
          <h2>Görsel İpucu: Determinant ve Alan Ölçeği</h2>
          <div className="visual-choices">
            <button type="button" aria-pressed={tab === 0} onClick={() => setTab(0)}>Terslenebilir (det ≠ 0)</button>
            <button type="button" aria-pressed={tab === 1} onClick={() => setTab(1)}>Tekil (det = 0)</button>
          </div>
        </div>
        <svg viewBox="0 0 640 175" className="guide-svg" role="img" aria-label="Determinant alan görseli">
          <line x1="60" y1="145" x2="310" y2="145" stroke="var(--muted)" strokeWidth="1.5" />
          <line x1="60" y1="145" x2="60" y2="18" stroke="var(--muted)" strokeWidth="1.5" />
          <rect x="60" y="110" width="35" height="35" fill="var(--wash)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="77" y="162" textAnchor="middle" fontSize="11" fill="var(--accent)">Birim Alan = 1</text>
          {tab === 0 ? (
            <>
              <polygon points="60,145 190,115 260,30 130,60" fill="color-mix(in srgb,var(--good) 14%,var(--paper))" stroke="var(--good)" strokeWidth="2" />
              <text x="160" y="92" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--good)">Yeni Alan = |det(A)| = 10</text>
              <text x="360" y="65" fontSize="14" fontWeight="700" fill="var(--ink)">A = [[4, 2], [1, 3]]</text>
              <text x="360" y="92" fontSize="13" fill="var(--good)">det(A) = 4·3 − 2·1 = 10 ≠ 0</text>
              <text x="360" y="118" fontSize="13" fill="var(--muted)">Alan sıfıra çökmedi → Ters matris A⁻¹ vardır.</text>
            </>
          ) : (
            <>
              <line x1="60" y1="145" x2="270" y2="40" stroke="var(--bad)" strokeWidth="4" />
              <text x="175" y="75" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--bad)">Alan = 0 (Çizgiye ezildi!)</text>
              <text x="360" y="65" fontSize="14" fontWeight="700" fill="var(--ink)">A = [[6, 2], [9, 3]]</text>
              <text x="360" y="92" fontSize="13" fill="var(--bad)">det(A) = 6·3 − 2·9 = 0</text>
              <text x="360" y="118" fontSize="13" fill="var(--muted)">Bilgi kayboldu → Matris tekildir, tersi yoktur.</text>
            </>
          )}
        </svg>
        <p className="visual-mobile-summary">
          <strong>Formül:</strong> det(A) = ad − bc.{' '}
          {tab === 0 ? 'det(A) ≠ 0 olduğu için matrisin tersi (A⁻¹) vardır.' : 'det(A) = 0 ise matris tekildir, tersi yoktur.'}
        </p>
      </section>
    );
  }

  if (kind === 'derivative' || kind === 'integral') {
    const isInt = kind === 'integral';
    return (
      <section className="guide-visual-card" aria-label="Türev ve integral görseli">
        <div className="guide-visual-head">
          <h2>{isInt ? 'Görsel Anlatım: Belirli İntegral ve Alan' : 'Görsel Anlatım: Eğim, Teğet ve Gradyan İnişi'}</h2>
        </div>
        <svg viewBox="0 0 640 175" className="guide-svg" role="img" aria-label={isInt ? 'İntegral alanı' : 'Türev ve gradyan inişi'}>
          <line x1="50" y1="140" x2="320" y2="140" stroke="var(--muted)" strokeWidth="1.5" />
          <line x1="50" y1="140" x2="50" y2="20" stroke="var(--muted)" strokeWidth="1.5" />
          {isInt ? (
            <>
              {[0, 1, 2, 3].map(i => (
                <rect key={i} x={85 + i * 42} y={120 - (i + 1) * 20} width="40" height={(i + 1) * 20 + 20} fill="color-mix(in srgb,var(--accent) 18%,var(--paper))" stroke="var(--accent)" strokeWidth="1.2" />
              ))}
              <path d="M 75 130 Q 175 110 265 30" fill="none" stroke="var(--good)" strokeWidth="2.5" />
              <text x="360" y="60" fontSize="14" fontWeight="700" fill="var(--ink)">∫ₐᵇ f(x) dx = F(b) − F(a)</text>
              <text x="360" y="88" fontSize="13" fill="var(--accent)">Dikdörtgenler daraldıkça gerçek alana yaklaşılır.</text>
              <text x="360" y="114" fontSize="13" fill="var(--muted)">x ekseni altındaki kısım işareti eksi, geometrik alanda artı alınır.</text>
            </>
          ) : (
            <>
              <path d="M 75 30 Q 180 165 285 30" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
              <circle cx="115" cy="82" r="6" fill="var(--bad)" />
              <line x1="85" y1="45" x2="150" y2="122" stroke="var(--bad)" strokeWidth="2" strokeDasharray="4,3" />
              <circle cx="180" cy="98" r="6" fill="var(--good)" />
              <text x="180" y="122" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--good)">Minimum: L′(w)=0</text>
              <text x="360" y="60" fontSize="14" fontWeight="700" fill="var(--ink)">w_yeni = w − η · L′(w)</text>
              <text x="360" y="88" fontSize="13" fill="var(--bad)">Teğet eğimi L′(w) dik ise büyük adım atılır.</text>
              <text x="360" y="114" fontSize="13" fill="var(--good)">Vadinin dibinde türev sıfırlanır (ekstremum).</text>
            </>
          )}
        </svg>
        <p className="visual-mobile-summary">
          <strong>Formül:</strong>{' '}
          {isInt
            ? '∫ₐᵇ f(x) dx = F(b) − F(a). Geometrik alanda x ekseni altındaki bölge pozitif toplanır.'
            : 'w_yeni = w − η · L′(w). Eğimin ters yönünde ilerleyerek hatayı sıfıra yaklaştırırız.'}
        </p>
      </section>
    );
  }

  if (kind === 'probability' || kind === 'ai-metrics') {
    const isAi = kind === 'ai-metrics';
    return (
      <section className="guide-visual-card" aria-label="Olasılık ve model metrikleri görseli">
        <div className="guide-visual-head">
          <h2>{isAi ? 'Görsel Anlatım: Hata Matrisi ve Duyarlılık' : 'Görsel Anlatım: Kesişim, Birleşim ve Koşul'}</h2>
        </div>
        <svg viewBox="0 0 640 165" className="guide-svg" role="img" aria-label={isAi ? 'Hata matrisi' : 'Venn şeması'}>
          {isAi ? (
            <>
              <rect x="60" y="30" width="110" height="52" rx="6" fill="color-mix(in srgb,var(--good) 14%,var(--paper))" stroke="var(--good)" strokeWidth="1.5" />
              <rect x="178" y="30" width="110" height="52" rx="6" fill="color-mix(in srgb,var(--bad) 12%,var(--paper))" stroke="var(--bad)" strokeWidth="1.5" />
              <rect x="60" y="90" width="110" height="52" rx="6" fill="var(--wash)" stroke="var(--line)" strokeWidth="1.5" />
              <rect x="178" y="90" width="110" height="52" rx="6" fill="var(--wash)" stroke="var(--line)" strokeWidth="1.5" />
              <text x="115" y="60" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--good)">Doğru Pozitif (TP)</text>
              <text x="233" y="60" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--bad)">Yanlış Negatif (FN)</text>
              <text x="115" y="120" textAnchor="middle" fontSize="12" fill="var(--ink)">Yanlış Pozitif (FP)</text>
              <text x="233" y="120" textAnchor="middle" fontSize="12" fill="var(--ink)">Doğru Negatif (TN)</text>
              <text x="335" y="62" fontSize="14" fontWeight="700" fill="var(--ink)">Duyarlılık (Recall) = TP / (TP + FN)</text>
              <text x="335" y="92" fontSize="13" fill="var(--muted)">Sağlık taramasında hastayı kaçırmamak (FN’yi azaltmak)</text>
              <text x="335" y="114" fontSize="13" fill="var(--muted)">için Duyarlılık metriği yükseltilir.</text>
            </>
          ) : (
            <>
              <circle cx="135" cy="82" r="52" fill="color-mix(in srgb,var(--accent) 16%,var(--paper))" stroke="var(--accent)" strokeWidth="2" />
              <circle cx="205" cy="82" r="52" fill="color-mix(in srgb,var(--good) 16%,var(--paper))" stroke="var(--good)" strokeWidth="2" />
              <text x="110" y="86" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--accent)">A</text>
              <text x="170" y="86" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink)">A∩B</text>
              <text x="230" y="86" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--good)">B</text>
              <text x="315" y="55" fontSize="13.5" fontWeight="700" fill="var(--ink)">P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</text>
              <text x="315" y="85" fontSize="13.5" fontWeight="700" fill="var(--accent)">P(A | B) = P(A ∩ B) / P(B)</text>
              <text x="315" y="115" fontSize="12.5" fill="var(--muted)">Ortak alan iki kez sayılmaz; koşul B paydaya yazılır.</text>
            </>
          )}
        </svg>
        <p className="visual-mobile-summary">
          <strong>Özet:</strong>{' '}
          {isAi
            ? 'Recall = TP / (TP + FN). Hastayı kaçırmamak kritikse Recall yükseltilir.'
            : 'P(A | B) = P(A ∩ B) / P(B). Verilen koşul B her zaman paydaya yazılır.'}
        </p>
      </section>
    );
  }

  if (kind === 'algo-bigo' || kind === 'algo-tree' || kind === 'struct-graph') {
    const isBigo = kind === 'algo-bigo';
    return (
      <section className="guide-visual-card" aria-label="Algoritma ve veri yapısı görseli">
        <div className="guide-visual-head">
          <h2>{isBigo ? 'Görsel Anlatım: Big-O Büyüme Eğrileri' : kind === 'algo-tree' ? 'Görsel Anlatım: Ağaç Yapısı ve Gezinme' : 'Görsel Anlatım: Graf Katmanları (BFS vs DFS)'}</h2>
        </div>
        <svg viewBox="0 0 640 165" className="guide-svg" role="img" aria-label="Algoritma görseli">
          {isBigo ? (
            <>
              <line x1="55" y1="140" x2="290" y2="140" stroke="var(--muted)" strokeWidth="1.5" />
              <line x1="55" y1="140" x2="55" y2="20" stroke="var(--muted)" strokeWidth="1.5" />
              <line x1="55" y1="128" x2="280" y2="128" stroke="var(--good)" strokeWidth="2.5" />
              <path d="M 55 140 Q 150 112 280 105" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
              <line x1="55" y1="140" x2="280" y2="65" stroke="#d97706" strokeWidth="2.5" />
              <path d="M 55 140 Q 170 115 245 20" fill="none" stroke="var(--bad)" strokeWidth="2.5" />
              <text x="290" y="132" fontSize="11" fontWeight="700" fill="var(--good)">O(1)</text>
              <text x="290" y="108" fontSize="11" fontWeight="700" fill="var(--accent)">O(log n)</text>
              <text x="290" y="68" fontSize="11" fontWeight="700" fill="#d97706">O(n)</text>
              <text x="252" y="26" fontSize="11" fontWeight="700" fill="var(--bad)">O(n²)</text>
              <text x="355" y="62" fontSize="13.5" fontWeight="700" fill="var(--ink)">10x Veri Artışı Etkisi:</text>
              <text x="355" y="90" fontSize="13" fill="var(--accent)">• O(n) → Süre 10 kat artar</text>
              <text x="355" y="114" fontSize="13" fill="var(--bad)">• O(n²) → Süre 100 kat artar!</text>
            </>
          ) : (
            <>
              <line x1="160" y1="42" x2="95" y2="95" stroke="var(--line)" strokeWidth="2" />
              <line x1="160" y1="42" x2="225" y2="95" stroke="var(--line)" strokeWidth="2" />
              <line x1="95" y1="95" x2="60" y2="140" stroke="var(--line)" strokeWidth="2" />
              <line x1="95" y1="95" x2="130" y2="140" stroke="var(--line)" strokeWidth="2" />
              {[[160,42,'8'],[95,95,'3'],[225,95,'12'],[60,140,'1'],[130,140,'5']].map(([x,y,v]) => (
                <g key={String(v)}>
                  <circle cx={Number(x)} cy={Number(y)} r="16" fill="var(--wash)" stroke="var(--accent)" strokeWidth="2" />
                  <text x={Number(x)} y={Number(y)+5} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink)">{v}</text>
                </g>
              ))}
              <text x="320" y="55" fontSize="13.5" fontWeight="700" fill="var(--ink)">{kind === 'algo-tree' ? 'BST: Sol < Kök < Sağ' : 'BFS (Kuyruk) vs DFS (Yığın)'}</text>
              <text x="320" y="84" fontSize="12.5" fill="var(--accent)">{kind === 'algo-tree' ? 'Inorder (Sol-Kök-Sağ): 1, 3, 5, 8, 12' : 'BFS katman katman: 8 → 3, 12 → 1, 5'}</text>
              <text x="320" y="110" fontSize="12.5" fill="var(--muted)">{kind === 'algo-tree' ? '5 düğümlü ağaçta kenar sayısı = 5 − 1 = 4' : 'DFS en derine iner: 8 → 3 → 1 → 5 → 12'}</text>
            </>
          )}
        </svg>
        <p className="visual-mobile-summary">
          <strong>Özet:</strong>{' '}
          {isBigo
            ? 'Hız sırası: O(1) < O(log n) < O(n) < O(n log n) < O(n²).'
            : kind === 'algo-tree'
              ? 'BST’de Sol < Kök < Sağ kuralı geçerlidir; Inorder küçükten büyüğe sıralar.'
              : 'BFS kuyruk (FIFO) ile katman katman, DFS yığın (LIFO) ile derinlemesine gezer.'}
        </p>
      </section>
    );
  }

  if (kind === 'io-flow') {
    return (
      <FlowGrid
        title="Görsel Akış: Girdi → İşlem → Çıktı"
        cards={[
          { title: 'Girdi (Oku)', desc: 'Yaşı veya veriyi kullanıcıdan al.', code: 'input()', tone: 'accent' },
          { title: 'İşlem (Hesapla)', desc: 'Tutarı veya koşulu kurala göre hesapla.', code: 'if / formül', tone: 'neutral' },
          { title: 'Çıktı (Yaz)', desc: 'Elde edilen sonucu ekrana yazdır.', code: 'print()', tone: 'good' },
        ]}
      />
    );
  }

  if (kind === 'if-loop') {
    return (
      <FlowGrid
        title="Görsel Akış: Koşul ve Döngü"
        cards={[
          { title: 'Koşul Kontrolü', desc: 'Şartın doğru mu yanlış mı olduğuna bakılır.', code: 'if / elif / while', tone: 'accent' },
          { title: 'Doğruysa Çalıştır', desc: 'İlk doğru dal seçilir ve blok yürütülür.', code: 'ilk eşleşme', tone: 'good' },
          { title: 'Tekrar veya Çıkış', desc: 'Döngüyü sürdür, atla veya tamamen kır.', code: 'continue / break', tone: 'neutral' },
        ]}
      />
    );
  }

  if (kind === 'dikw') {
    return (
      <FlowGrid
        title="Görsel Anlatım: DIKW Piramidi (Veriden Bilgeliğe)"
        cards={[
          { title: 'Veri (Ham)', desc: 'Tek başına anlamı olmayan ham sayılar.', code: '24, 31, 18', tone: 'neutral' },
          { title: 'Enformasyon', desc: 'Bağlam kazanmış, özetlenmiş veri.', code: 'Toplam: 73', tone: 'accent' },
          { title: 'Bilgi (Örüntü)', desc: 'Tekrarlayan ilişki ve trend keşfi.', code: 'Hafta sonu +%40', tone: 'accent' },
          { title: 'Bilgelik (Karar)', desc: 'Öğrenilen bilgiyle doğru aksiyon alma.', code: 'Cumaya ek stok ayır', tone: 'good' },
        ]}
      />
    );
  }

  if (kind === 'python-data') {
    return (
      <FlowGrid
        title="Python Veri Yapıları Karşılaştırması"
        cards={[
          { title: 'Liste (list)', desc: 'Sıralıdır, elemanları sonradan değişebilir.', code: '[10, 20, 30]', tone: 'accent' },
          { title: 'Sözlük (dict)', desc: 'Anahtar → Değer eşlemesi tutar, hızlı arar.', code: '.get("muz", 0)', tone: 'good' },
          { title: 'Küme (set)', desc: 'Tekrarlı elemanları otomatik eler (benzersiz).', code: '{1, 2, 3} · a | b', tone: 'neutral' },
        ]}
      />
    );
  }

  if (kind === 'python-flow') {
    return (
      <FlowGrid
        title="Python Hata Yönetimi Akışı"
        cards={[
          { title: 'try (Dene)', desc: 'Hata çıkarma ihtimali olan kodu dener.', code: 'try:', tone: 'accent' },
          { title: 'except (Yakala)', desc: 'Hata oluşursa program çökmeden yakalar.', code: 'except ValueError:', tone: 'bad' },
          { title: 'else (Sorunsuz)', desc: 'Hiç hata çıkmazsa bu blok çalışır.', code: 'else:', tone: 'good' },
          { title: 'finally (Her Zaman)', desc: 'Hata olsa da olmasa da en son çalışır.', code: 'finally:', tone: 'neutral' },
        ]}
      />
    );
  }

  if (kind === 'python-oop') {
    return (
      <FlowGrid
        title="Nesne Yönelimli Programlama (OOP) Akışı"
        cards={[
          { title: 'Üst Sınıf: Odeme', desc: 'Ortak özellikleri ve kurucuyu tanımlar.', code: '__init__(self, tutar)', tone: 'accent' },
          { title: 'Alt Sınıf: KrediKarti', desc: 'super() ile kalıtım alır, özelleştirir.', code: 'super().__init__()', tone: 'good' },
          { title: 'Nesne (Instance)', desc: 'Sınıftan üretilen gerçek örnek nesne.', code: 'k = KrediKarti(500)', tone: 'neutral' },
        ]}
      />
    );
  }

  if (kind === 'struct-linear') {
    return (
      <FlowGrid
        title="Doğrusal Veri Yapıları Özeti"
        cards={[
          { title: 'Yığın (Stack · LIFO)', desc: 'Üst üste tabak gibi: son giren ilk çıkar.', code: 'push / pop', tone: 'accent' },
          { title: 'Kuyruk (Queue · FIFO)', desc: 'Bilet sırası gibi: ilk giren ilk çıkar.', code: 'enqueue / dequeue', tone: 'good' },
          { title: 'Bağlı Liste', desc: 'Düğümler işaretçilerle birbirine bağlanır.', code: 'A.next = C', tone: 'neutral' },
        ]}
      />
    );
  }

  return (
    <FlowGrid
      title="Yapay Zekâ Model Yaşam Döngüsü"
      cards={[
        { title: 'Veri + Etiket', desc: 'Temiz, dengeli ve etiketli örnekler toplanır.', tone: 'neutral' },
        { title: 'Eğitim (Model)', desc: 'Model eğitim verisindeki örüntüleri öğrenir.', tone: 'accent' },
        { title: 'Bağımsız Test', desc: 'Hiç görmediği test verisiyle ölçülür.', tone: 'accent' },
        { title: 'İnsan Denetimi', desc: 'Etik, yanlılık ve güvenlik kontrolü yapılır.', tone: 'good' },
      ]}
    />
  );
}
