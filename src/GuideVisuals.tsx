'use client';
import React, { useState } from 'react';
import type { VisualKind } from './data/lesson-guides';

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
      </section>
    );
  }

  if (kind === 'io-flow' || kind === 'if-loop') {
    const isIo = kind === 'io-flow';
    return (
      <section className="guide-visual-card" aria-label={isIo ? 'Girdi İşlem Çıktı Akışı' : 'Koşul ve Döngü Akışı'}>
        <div className="guide-visual-head">
          <h2>{isIo ? 'Görsel Akış: Girdi → İşlem → Çıktı' : 'Görsel Akış: Koşul ve Döngü'}</h2>
        </div>
        <svg viewBox="0 0 660 130" className="guide-svg" role="img" aria-label={isIo ? 'Girdi işlem çıktı diyagramı' : 'Koşul ve döngü diyagramı'}>
          {isIo ? (
            <>
              <rect x="20" y="24" width="175" height="78" rx="8" fill="var(--wash)" stroke="var(--accent)" strokeWidth="1.8" />
              <text x="107" y="50" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--accent)">1. Girdi (Oku)</text>
              <text x="107" y="74" textAnchor="middle" fontSize="12" fill="var(--ink)">Yaşı / veriyi al</text>
              <text x="107" y="92" textAnchor="middle" fontSize="11" fill="var(--muted)">input()</text>

              <path d="M 197 63 L 233 63" stroke="var(--accent)" strokeWidth="2.2" />
              <polygon points="233,58 243,63 233,68" fill="var(--accent)" />

              <rect x="245" y="24" width="175" height="78" rx="8" fill="var(--paper)" stroke="var(--accent)" strokeWidth="1.8" />
              <text x="332" y="50" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--ink)">2. İşlem (Hesapla)</text>
              <text x="332" y="74" textAnchor="middle" fontSize="12" fill="var(--ink)">Tutarı / kuralı bul</text>
              <text x="332" y="92" textAnchor="middle" fontSize="11" fill="var(--muted)">if / formül</text>

              <path d="M 422 63 L 458 63" stroke="var(--good)" strokeWidth="2.2" />
              <polygon points="458,58 468,63 458,68" fill="var(--good)" />

              <rect x="470" y="24" width="170" height="78" rx="8" fill="color-mix(in srgb,var(--good) 12%,var(--paper))" stroke="var(--good)" strokeWidth="1.8" />
              <text x="555" y="50" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--good)">3. Çıktı (Yaz)</text>
              <text x="555" y="74" textAnchor="middle" fontSize="12" fill="var(--ink)">Sonucu göster</text>
              <text x="555" y="92" textAnchor="middle" fontSize="11" fill="var(--muted)">print()</text>
            </>
          ) : (
            <>
              <rect x="20" y="30" width="150" height="66" rx="8" fill="var(--wash)" stroke="var(--accent)" strokeWidth="1.5" />
              <text x="95" y="60" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">1. Koşul Kontrolü</text>
              <text x="95" y="80" textAnchor="middle" fontSize="11.5" fill="var(--ink)">if / elif / while</text>

              <path d="M 172 63 L 210 63" stroke="var(--accent)" strokeWidth="2" />
              <polygon points="210,58 220,63 210,68" fill="var(--accent)" />

              <rect x="222" y="30" width="195" height="66" rx="8" fill="color-mix(in srgb,var(--good) 12%,var(--paper))" stroke="var(--good)" strokeWidth="1.5" />
              <text x="319" y="60" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--good)">2. Doğruysa Çalıştır</text>
              <text x="319" y="80" textAnchor="middle" fontSize="11.5" fill="var(--ink)">İlk doğru dal seçilir</text>

              <path d="M 419 63 L 457 63" stroke="var(--muted)" strokeWidth="2" />
              <polygon points="457,58 467,63 457,68" fill="var(--muted)" />

              <rect x="469" y="30" width="170" height="66" rx="8" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.5" />
              <text x="554" y="60" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink)">3. Tekrar / Çıkış</text>
              <text x="554" y="80" textAnchor="middle" fontSize="11.5" fill="var(--muted)">break / continue</text>
            </>
          )}
        </svg>
      </section>
    );
  }

  if (kind === 'dikw') {
    return (
      <section className="guide-visual-card" aria-label="DIKW Piramidi görseli">
        <div className="guide-visual-head">
          <h2>Görsel Anlatım: DIKW Piramidi (Veriden Bilgeliğe)</h2>
        </div>
        <svg viewBox="0 0 660 140" className="guide-svg" role="img" aria-label="Veri, Enformasyon, Bilgi, Bilgelik basamakları">
          {[
            ['1. Veri (Ham)', '24, 31, 18', 'var(--paper)'],
            ['2. Enformasyon', 'Günlük toplam: 73', 'var(--wash)'],
            ['3. Bilgi (Örüntü)', 'Hafta sonu %40 artış', 'var(--wash)'],
            ['4. Bilgelik (Karar)', 'Cumaya ek stok ayır', 'color-mix(in srgb,var(--good) 14%,var(--paper))'],
          ].map(([t, sub, fill], i) => (
            <g key={t}>
              <rect x={15 + i * 162} y="24" width="146" height="86" rx="8" fill={fill} stroke={i === 3 ? 'var(--good)' : 'var(--accent)'} strokeWidth="1.6" />
              <text x={88 + i * 162} y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink)">{t}</text>
              <text x={88 + i * 162} y="82" textAnchor="middle" fontSize="11.5" fill="var(--muted)">{sub}</text>
            </g>
          ))}
        </svg>
      </section>
    );
  }

  // python-data, python-flow, python-oop, struct-linear, ai-pipeline
  return (
    <section className="guide-visual-card" aria-label="Kavramsal akış diyagramı">
      <div className="guide-visual-head">
        <h2>Görsel Akış Şeması</h2>
      </div>
      <svg viewBox="0 0 660 130" className="guide-svg" role="img" aria-label="Adım adım akış şeması">
        {kind === 'python-data' && (
          <>
            <rect x="20" y="22" width="190" height="82" rx="8" fill="var(--wash)" stroke="var(--accent)" strokeWidth="1.5" />
            <text x="115" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">Liste [10, 20, 30]</text>
            <text x="115" y="72" textAnchor="middle" fontSize="12" fill="var(--ink)">Sıralı &amp; Değişebilir</text>
            <text x="115" y="92" textAnchor="middle" fontSize="11.5" fill="var(--muted)">İndis: 0, 1, 2</text>
            <rect x="235" y="22" width="190" height="82" rx="8" fill="color-mix(in srgb,var(--good) 12%,var(--paper))" stroke="var(--good)" strokeWidth="1.5" />
            <text x="330" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--good)">Sözlük {'{"elma": 4}'}</text>
            <text x="330" y="72" textAnchor="middle" fontSize="12" fill="var(--ink)">Anahtar → Değer</text>
            <text x="330" y="92" textAnchor="middle" fontSize="11.5" fill="var(--muted)">.get("muz", 0) → 0</text>
            <rect x="450" y="22" width="190" height="82" rx="8" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.5" />
            <text x="545" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink)">Küme {'{1, 2, 3}'}</text>
            <text x="545" y="72" textAnchor="middle" fontSize="12" fill="var(--ink)">Tekrarsız (Benzersiz)</text>
            <text x="545" y="92" textAnchor="middle" fontSize="11.5" fill="var(--muted)">Birleşim: a | b</text>
          </>
        )}
        {kind === 'python-flow' && (
          <>
            {['try (Dene)', 'Hata Yok → else', 'Hata Var → except', 'Her Zaman → finally'].map((lbl, i) => (
              <g key={lbl}>
                <rect x={15 + i * 162} y="32" width="144" height="62" rx="8" fill={i === 3 ? 'var(--wash)' : 'var(--paper)'} stroke={i === 2 ? 'var(--bad)' : 'var(--accent)'} strokeWidth="1.5" />
                <text x={87 + i * 162} y="68" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink)">{lbl}</text>
              </g>
            ))}
          </>
        )}
        {kind === 'python-oop' && (
          <>
            <rect x="35" y="24" width="180" height="78" rx="8" fill="var(--wash)" stroke="var(--accent)" strokeWidth="1.8" />
            <text x="125" y="50" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">Üst Sınıf: Odeme</text>
            <text x="125" y="74" textAnchor="middle" fontSize="12" fill="var(--ink)">__init__(self, tutar)</text>
            <path d="M 215 63 L 285 63" stroke="var(--accent)" strokeWidth="2" />
            <polygon points="285,58 295,63 285,68" fill="var(--accent)" />
            <text x="255" y="52" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">super()</text>
            <rect x="298" y="24" width="180" height="78" rx="8" fill="color-mix(in srgb,var(--good) 12%,var(--paper))" stroke="var(--good)" strokeWidth="1.8" />
            <text x="388" y="50" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--good)">Alt Sınıf: KrediKarti</text>
            <text x="388" y="74" textAnchor="middle" fontSize="12" fill="var(--ink)">__str__ / @property</text>
            <rect x="505" y="24" width="135" height="78" rx="8" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.5" />
            <text x="572" y="52" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink)">Nesne (Instance)</text>
            <text x="572" y="74" textAnchor="middle" fontSize="11.5" fill="var(--muted)">k = KrediKarti(500)</text>
          </>
        )}
        {kind === 'struct-linear' && (
          <>
            <rect x="20" y="24" width="180" height="78" rx="8" fill="var(--wash)" stroke="var(--accent)" strokeWidth="1.5" />
            <text x="110" y="50" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">Yığın (Stack · LIFO)</text>
            <text x="110" y="74" textAnchor="middle" fontSize="12" fill="var(--ink)">Son giren ilk çıkar (Pop)</text>
            <rect x="225" y="24" width="195" height="78" rx="8" fill="color-mix(in srgb,var(--good) 12%,var(--paper))" stroke="var(--good)" strokeWidth="1.5" />
            <text x="322" y="50" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--good)">Kuyruk (Queue · FIFO)</text>
            <text x="322" y="74" textAnchor="middle" fontSize="12" fill="var(--ink)">İlk giren ilk çıkar (Dequeue)</text>
            <rect x="445" y="24" width="195" height="78" rx="8" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.5" />
            <text x="542" y="50" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink)">Bağlı Liste (A → B → C)</text>
            <text x="542" y="74" textAnchor="middle" fontSize="12" fill="var(--ink)">B silinirse A.next = C</text>
          </>
        )}
        {kind === 'ai-pipeline' && (
          <>
            {['1. Veri + Etiket', '2. Eğitim (Model)', '3. Bağımsız Test', '4. İnsan Denetimi'].map((lbl, i) => (
              <g key={lbl}>
                <rect x={15 + i * 162} y="30" width="144" height="66" rx="8" fill={i === 3 ? 'color-mix(in srgb,var(--good) 12%,var(--paper))' : 'var(--wash)'} stroke={i === 3 ? 'var(--good)' : 'var(--accent)'} strokeWidth="1.5" />
                <text x={87 + i * 162} y="68" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink)">{lbl}</text>
              </g>
            ))}
          </>
        )}
      </svg>
    </section>
  );
}
