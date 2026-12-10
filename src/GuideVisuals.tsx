'use client';
import React, { useState } from 'react';
import type { VisualKind } from './data/lesson-guides';
import {
  PythonCallStackVisual,
  PythonCopyVisual,
  PythonDataVisual,
  PythonFlowVisual,
  PythonIoFlowVisual,
  PythonLoopVisual,
  PythonOopVisual,
} from './visuals/PythonVisuals';
import {
  MathFunctionVisual,
  MathGradientVisual,
  MathIntegralVisual,
  MathLogicVisual,
  MathProbabilityVisual,
  MathVectorVisual,
} from './visuals/MathVisuals';
import {
  AlgoBigOVisual,
  AlgoFlowchartVisual,
  AlgoSearchVisual,
  AlgoSortVisual,
  StructHashVisual,
  StructLinearVisual,
} from './visuals/AlgoStructVisuals';
import {
  AiDikwVisual,
  AiFitVisual,
  AiLearningVisual,
  AiMetricsVisual,
  AiNeuralNetVisual,
  AiPipelineVisual,
} from './visuals/AiVisuals';

export function GuideVisual({ kind }: { kind: VisualKind }) {
  const [tab, setTab] = useState(0);

  if (kind === 'io-flow') return <PythonIoFlowVisual />;
  if (kind === 'if-loop') return <PythonLoopVisual />;
  if (kind === 'python-data') return <PythonDataVisual />;
  if (kind === 'python-copy') return <PythonCopyVisual />;
  if (kind === 'python-callstack') return <PythonCallStackVisual />;
  if (kind === 'python-flow') return <PythonFlowVisual />;
  if (kind === 'python-oop') return <PythonOopVisual />;

  if (kind === 'math-func') return <MathFunctionVisual />;
  if (kind === 'math-logic') return <MathLogicVisual />;
  if (kind === 'math-vector') return <MathVectorVisual />;
  if (kind === 'derivative') return <MathGradientVisual />;
  if (kind === 'integral') return <MathIntegralVisual />;
  if (kind === 'probability') return <MathProbabilityVisual />;

  if (kind === 'algo-sort') return <AlgoSortVisual />;
  if (kind === 'algo-search') return <AlgoSearchVisual />;
  if (kind === 'algo-bigo') return <AlgoBigOVisual />;
  if (kind === 'algo-flowchart') return <AlgoFlowchartVisual />;
  if (kind === 'struct-linear') return <StructLinearVisual />;
  if (kind === 'struct-hash') return <StructHashVisual />;

  if (kind === 'dikw') return <AiDikwVisual />;
  if (kind === 'ai-pipeline') return <AiPipelineVisual />;
  if (kind === 'ai-learning') return <AiLearningVisual />;
  if (kind === 'ai-nn') return <AiNeuralNetVisual />;
  if (kind === 'ai-metrics') return <AiMetricsVisual />;
  if (kind === 'ai-fit') return <AiFitVisual />;

  if (kind === 'matrix') {
    const tabs = ['Boyut (m × n)', 'Transpoz (Aᵀ)', 'Birim Matris (I)', 'Çarpım (Satır·Sütun)'];
    return (
      <section className="guide-visual-card" aria-label="Görsel matris anlatımı">
        <div className="guide-visual-head">
          <h2>Etkileşimli Matris Yapısı ve İşlemleri</h2>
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
        ) : tab === 3 ? (
          <svg viewBox="0 0 640 165" className="guide-svg" role="img" aria-label="Matris çarpımı satır sütun eşlemesi">
            <rect x="40" y="42" width="110" height="36" rx="6" fill="var(--wash)" stroke="var(--accent)" strokeWidth="2" />
            <text x="95" y="65" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--accent)">[ 2 , 3 ]</text>
            <text x="95" y="106" textAnchor="middle" fontSize="12" fill="var(--muted)">A'nın 1. satırı</text>
            <text x="180" y="66" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--ink)">×</text>
            <rect x="210" y="24" width="58" height="82" rx="6" fill="color-mix(in srgb,var(--good) 14%,var(--paper))" stroke="var(--good)" strokeWidth="2" />
            <text x="239" y="54" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--good)">4</text>
            <text x="239" y="88" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--good)">5</text>
            <text x="239" y="126" textAnchor="middle" fontSize="12" fill="var(--muted)">B'nin 1. sütunu</text>
            <text x="305" y="66" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--ink)">=</text>
            <rect x="340" y="34" width="265" height="62" rx="9" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.8" />
            <text x="472" y="60" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--ink)">2·4 + 3·5 = 8 + 15 = 23</text>
            <text x="472" y="84" textAnchor="middle" fontSize="12" fill="var(--muted)">Çarpım için iç boyutlar eşit olmalıdır: (m×k)·(k×n)</text>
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
        <p className="visual-mobile-summary">
          <strong>Formül:</strong> det(A) = ad − bc.{' '}
          {tab === 0 ? 'det(A) ≠ 0 olduğu için matrisin tersi (A⁻¹) vardır.' : 'det(A) = 0 ise matris tekildir, tersi yoktur.'}
        </p>
      </section>
    );
  }

  // algo-tree and struct-graph interactive traversal toggle
  const isTree = kind === 'algo-tree';
  const orders = isTree
    ? [
        { label: 'Inorder (Sol-Kök-Sağ)', seq: '1 → 3 → 5 → 8 → 12', note: 'BST’de küçükten büyüğe sıralı çıktı verir.' },
        { label: 'Preorder (Kök-Sol-Sağ)', seq: '8 → 3 → 1 → 5 → 12', note: 'Ağacın yapısını kopyalamak için kullanılır.' },
        { label: 'Postorder (Sol-Sağ-Kök)', seq: '1 → 5 → 3 → 12 → 8', note: 'Önce alt düğümleri işleyip silerken kullanılır.' },
      ]
    : [
        { label: 'BFS (Kuyruk · FIFO)', seq: '8 → 3 → 12 → 1 → 5', note: 'Katman katman genişler; ağırlıksız grafta en kısa yolu bulur.' },
        { label: 'DFS (Yığın · LIFO)', seq: '8 → 3 → 1 → 5 → 12', note: 'Bir dalın en derinine inip geri döner.' },
      ];
  const activeOrder = orders[tab % orders.length];

  return (
    <section className="guide-visual-card" aria-label={isTree ? 'İkili arama ağacı görseli' : 'Graf dolaşımı görseli'}>
      <div className="guide-visual-head">
        <h2>{isTree ? 'İkili Arama Ağacı (BST) ve Gezinme Sırası' : 'Graf Dolaşımı: BFS vs DFS'}</h2>
        <div className="visual-choices">
          {orders.map((o, i) => (
            <button key={o.label} type="button" aria-pressed={(tab % orders.length) === i} onClick={() => setTab(i)}>{o.label}</button>
          ))}
        </div>
      </div>
      <svg viewBox="0 0 640 165" className="guide-svg" role="img" aria-label="Ağaç ve graf düğüm şeması">
        <line x1="160" y1="38" x2="95" y2="90" stroke="var(--line)" strokeWidth="2" />
        <line x1="160" y1="38" x2="225" y2="90" stroke="var(--line)" strokeWidth="2" />
        <line x1="95" y1="90" x2="60" y2="138" stroke="var(--line)" strokeWidth="2" />
        <line x1="95" y1="90" x2="130" y2="138" stroke="var(--line)" strokeWidth="2" />
        {!isTree && <line x1="130" y1="138" x2="225" y2="90" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4,3" />}
        {[[160, 38, '8'], [95, 90, '3'], [225, 90, '12'], [60, 138, '1'], [130, 138, '5']].map(([x, y, v]) => (
          <g key={String(v)}>
            <circle cx={Number(x)} cy={Number(y)} r="17" fill="var(--wash)" stroke="var(--accent)" strokeWidth="2" />
            <text x={Number(x)} y={Number(y) + 5} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink)">{v}</text>
          </g>
        ))}
        <text x="305" y="54" fontSize="14" fontWeight="700" fill="var(--ink)">{activeOrder.label}</text>
        <text x="305" y="84" fontSize="14" fontWeight="700" fill="var(--accent)">Sıra: {activeOrder.seq}</text>
        <text x="305" y="114" fontSize="12.5" fill="var(--muted)">{activeOrder.note}</text>
      </svg>
    </section>
  );
}
