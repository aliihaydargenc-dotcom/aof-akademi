'use client';

import { useState } from 'react';
import { Sigma, Sparkles } from 'lucide-react';
import { MathDisplay } from './MathDisplay';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

type FormulaTemplate = {
  id: string;
  unit: string;
  title: string;
  tex: string;
  meaning: string;
  examTip: string;
};

const TEMPLATES: FormulaTemplate[] = [
  {
    id: 'matrix-mul',
    unit: 'Ünite 5',
    title: 'Matris Çarpımı',
    tex: '(AB)_{ij} = \\sum_{k=1}^{n} A_{ik} B_{kj}',
    meaning: 'A (m×n) ve B (n×p) matrislerinin çarpımında (i,j) elemanı, A’nın i. satırı ile B’nin j. sütununun iç çarpımıdır.',
    examTip: 'İç boyutlar eşit değilse çarpım tanımsızdır; ayrıca genelde AB ≠ BA.',
  },
  {
    id: 'chain-rule',
    unit: 'Ünite 7',
    title: 'Türev ve Zincir Kuralı',
    tex: '\\frac{d}{dx} f(g(x)) = f\'(g(x)) \\cdot g\'(x)',
    meaning: 'Bileşke fonksiyonların türevini adım adım çarparak bulur; yapay sinir ağlarında geri yayılımın (backpropagation) temelidir.',
    examTip: 'Önce dıştaki fonksiyonun türevini al, içini aynen koru, sonra içinin türeviyle çarp.',
  },
  {
    id: 'bayes',
    unit: 'Ünite 6',
    title: 'Bayes Teoremi',
    tex: 'P(A \\mid B) = \\frac{P(B \\mid A) \\cdot P(A)}{P(B)}',
    meaning: 'B olayı gözlemlendikten sonra A hipotezinin güncellenmiş (sonsal) olasılığını hesaplar.',
    examTip: 'Paydada toplam olasılık kuralını kullan: P(B) = P(B|A)P(A) + P(B|A\')P(A\').',
  },
  {
    id: 'gradient-descent',
    unit: 'Ünite 7',
    title: 'Gradyan İnişi (Gradient Descent)',
    tex: '\\theta_{t+1} = \\theta_t - \\eta \\nabla J(\\theta_t)',
    meaning: 'Kayıp fonksiyonu J(θ)’yı azaltmak için parametreleri gradyanın tersi yönünde öğrenme oranı η kadar günceller.',
    examTip: 'η çok büyükse algoritma salınım yapar ve ıraksar; çok küçükse yakınsama yavaşlar.',
  },
  {
    id: 'sigmoid-softmax',
    unit: 'Ünite 3 & 6',
    title: 'Sigmoid ve Softmax Aktivasyonları',
    tex: '\\sigma(z) = \\frac{1}{1 + e^{-z}}, \\quad \\text{Softmax}(z_i) = \\frac{e^{z_i}}{\\sum_{j=1}^{K} e^{z_j}}',
    meaning: 'Sigmoid skaler çıktıyı (0,1) aralığına sıkıştırır; Softmax çok sınıflı skorları toplamı 1 olan olasılık dağılımına çevirir.',
    examTip: 'z = 0 noktasında σ(0) = 0,5 olur; Softmax çıktılarının toplamı her zaman 1’dir.',
  },
];

export function MathFormulaLab() {
  const [selectedId, setSelectedId] = useState(TEMPLATES[0].id);
  const selected = TEMPLATES.find(t => t.id === selectedId) ?? TEMPLATES[0];
  const [customTex, setCustomTex] = useState(selected.tex);

  function chooseTemplate(tpl: FormulaTemplate) {
    setSelectedId(tpl.id);
    setCustomTex(tpl.tex);
  }

  return (
    <section className="space-y-4" aria-label="YZE103U KaTeX Matematik Stüdyosu">
      <div>
        <p className="eyebrow">YZE103U · KaTeX Matematik Stüdyosu</p>
        <h2 className="section-heading m-0 flex items-center gap-2">
          <Sigma className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
          Etkileşimli Formül ve LaTeX Çalışma Alanı
        </h2>
      </div>

      <div className="flex flex-wrap gap-2">
        {TEMPLATES.map(tpl => (
          <Button
            key={tpl.id}
            type="button"
            variant={tpl.id === selected.id ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => chooseTemplate(tpl)}
          >
            {tpl.title}
          </Button>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle>{selected.title}</CardTitle>
            <Badge variant="default">{selected.unit}</Badge>
          </div>
          <CardDescription>{selected.meaning}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-xl border border-[var(--line)] bg-[var(--paper)] p-5 text-center">
            <MathDisplay tex={customTex} display />
          </div>

          <label className="field m-0 max-w-none">
            <span>Canlı LaTeX / KaTeX Düzenleyici</span>
            <textarea
              rows={3}
              value={customTex}
              onChange={event => setCustomTex(event.target.value)}
              className="font-mono text-sm"
              aria-label="LaTeX formül girişi"
            />
          </label>

          <div className="rounded-lg border border-[color-mix(in_srgb,var(--amber)_35%,var(--line))] bg-[var(--amber-wash)] p-3.5 text-sm text-[var(--ink)]">
            <strong className="mb-1 flex items-center gap-1.5 text-[var(--amber)]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              AÖF Sınav İpucu
            </strong>
            <p className="m-0">{selected.examTip}</p>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
