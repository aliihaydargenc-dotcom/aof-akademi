'use client';

import { useState } from 'react';
import { BookOpenCheck, CheckCircle2, Lightbulb, MessageSquareQuote, Sparkles } from 'lucide-react';
import type { Course } from '../types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const SOCRATIC_PROMPTS: Record<string, string[]> = {
  python: [
    'Bu yapı veya veri tipi olmasaydı aynı problemi nasıl çözmek zorunda kalırdın?',
    'Boş liste, sıfır veya beklenmeyen tip gibi uç bir girdide kod nasıl davranır?',
  ],
  algorithms: [
    'Girdi boyutu 10 katına çıktığında işlem sayısı neden bu oranda artıyor?',
    'En iyi durum ile en kötü durum arasındaki farkı yaratan kritik koşul nedir?',
  ],
  structures: [
    'Bu veri yapısında ekleme/silme maliyeti ile arama maliyeti arasında nasıl bir takas var?',
    'İşaretçi veya indeks sırası bozulursa hangi veri kaybı ortaya çıkar?',
  ],
  math: [
    'Bu formüldeki her bir terimin gerçek dünya veya yapay zekâ modelindeki sezgisel karşılığı nedir?',
    'Parametrelerden biri sıfıra veya sonsuza giderse sonuç nasıl değişir?',
  ],
  ai: [
    'Bu yaklaşımın başarılı olduğu ve yanıldığı birer gerçek hayat senaryosu nedir?',
    'Veri kalitesi veya yanlılığı bu yöntemin çıktısını nasıl etkiler?',
  ],
};

export function FeynmanStudio({
  course,
  onAddToFsrs,
}: {
  course: Course;
  onAddToFsrs: (moduleId: string, front: string, back: string) => void;
}) {
  const modules = (course.units ?? []).flatMap(u => u.modules);
  const [moduleId, setModuleId] = useState(modules[0]?.n ?? '');
  const activeModule = modules.find(m => m.n === moduleId) ?? modules[0];

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [simpleExplain, setSimpleExplain] = useState('');
  const [socraticAnswers, setSocraticAnswers] = useState(['', '']);
  const [gaps, setGaps] = useState<string[]>([]);
  const [gapNote, setGapNote] = useState('');
  const [savedNotice, setSavedNotice] = useState('');

  const prompts = SOCRATIC_PROMPTS[course.id] ?? SOCRATIC_PROMPTS.python;
  const gapOptions = [
    'Temel tanımı kendi cümlemle kurmakta zorlandım',
    'Örnek / kod / formül uygulamasında takıldım',
    'Benzer kavramlarla farkını netleştirmem gerekiyor',
    'Sınav tuzaklarını tekrar etmeliyim',
  ];

  function toggleGap(label: string) {
    setGaps(prev => (prev.includes(label) ? prev.filter(g => g !== label) : [...prev, label]));
  }

  function handleSaveCard() {
    if (!activeModule) return;
    const front = `[Feynman] ${activeModule.n} · ${activeModule.title}`;
    const backParts = [
      simpleExplain.trim() ? `Sade anlatım: ${simpleExplain.trim()}` : `Özet: ${activeModule.note}`,
      socraticAnswers[0].trim() ? `Sokratik 1: ${socraticAnswers[0].trim()}` : '',
      socraticAnswers[1].trim() ? `Sokratik 2: ${socraticAnswers[1].trim()}` : '',
      gaps.length || gapNote.trim()
        ? `Bilgi boşlukları: ${[...gaps, gapNote.trim()].filter(Boolean).join('; ')}`
        : '',
    ].filter(Boolean);
    onAddToFsrs(activeModule.n, front.slice(0, 160), backParts.join('\n').slice(0, 2000));
    setSavedNotice('Özet kartı oluşturuldu ve FSRS aralıklı tekrar kuyruğuna eklendi.');
  }

  return (
    <section className="space-y-4" aria-label="Feynman ve Sokratik Çalışma Stüdyosu">
      <div>
        <p className="eyebrow">{course.code ? `${course.code} · ` : ''}{course.title}</p>
        <h1 className="m-0 flex items-center gap-2.5">
          <Lightbulb className="h-8 w-8 text-[var(--amber)]" aria-hidden="true" />
          Feynman &amp; Sokratik Çalışma Akışı
        </h1>
      </div>

      <label className="field max-w-xl">
        <span>Çalışılacak konu</span>
        <select
          value={activeModule?.n ?? ''}
          onChange={e => {
            setModuleId(e.target.value);
            setSavedNotice('');
          }}
        >
          {modules.map(m => (
            <option key={m.n} value={m.n}>
              {m.n} · {m.title}
            </option>
          ))}
        </select>
      </label>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Feynman adımları">
        {[
          { id: 1 as const, label: '1. Sadeleştir' },
          { id: 2 as const, label: '2. Sokratik Sorular' },
          { id: 3 as const, label: '3. Bilgi Boşlukları' },
          { id: 4 as const, label: '4. FSRS Kartı' },
        ].map(item => (
          <Button
            key={item.id}
            type="button"
            variant={step === item.id ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setStep(item.id)}
          >
            {item.label}
          </Button>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle>{activeModule?.n} · {activeModule?.title}</CardTitle>
            <Badge variant="default">Adım {step} / 4</Badge>
          </div>
          <CardDescription>
            {step === 1 && 'Konuyu jargon kullanmadan 12 yaşındaki birine anlatır gibi kendi cümlelerinle özetle.'}
            {step === 2 && 'Sokratik derinleştirme sorularıyla neden-sonuç ilişkilerini test et.'}
            {step === 3 && 'Anlatırken duraksadığın noktaları dürüstçe işaretle.'}
            {step === 4 && 'Kendi özet kartını tek tıkla FSRS tekrar kuyruğuna aktar.'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {step === 1 && (
            <>
              {activeModule?.everyday && (
                <div className="rounded-lg border border-[var(--line)] bg-[var(--paper)] p-3.5 text-sm">
                  <strong className="block text-[var(--accent)]">Günlük hayat ipucu</strong>
                  <p className="m-0 mt-1 text-[var(--ink)]">{activeModule.everyday}</p>
                </div>
              )}
              <label className="field m-0 max-w-none">
                <span>Kendi sade anlatımın</span>
                <textarea
                  rows={5}
                  placeholder="Örn. Bu kavram aslında günlük hayattaki ... gibidir çünkü ..."
                  value={simpleExplain}
                  onChange={e => setSimpleExplain(e.target.value)}
                />
              </label>
              <Button type="button" variant="primary" onClick={() => setStep(2)}>
                2. Adıma Geç (Sokratik Sorular)
              </Button>
            </>
          )}

          {step === 2 && (
            <>
              {prompts.map((prompt, idx) => (
                <label key={prompt} className="field m-0 max-w-none">
                  <span className="flex items-center gap-1.5">
                    <MessageSquareQuote className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    {prompt}
                  </span>
                  <textarea
                    rows={3}
                    value={socraticAnswers[idx]}
                    onChange={e =>
                      setSocraticAnswers(prev => prev.map((v, i) => (i === idx ? e.target.value : v)))
                    }
                  />
                </label>
              ))}
              <div className="flex flex-wrap gap-2">
                <Button type="button" variant="secondary" onClick={() => setStep(1)}>Geri</Button>
                <Button type="button" variant="primary" onClick={() => setStep(3)}>
                  3. Adıma Geç (Bilgi Boşlukları)
                </Button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div className="grid gap-2">
                {gapOptions.map(option => (
                  <label
                    key={option}
                    className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-lg border border-[var(--line)] bg-[var(--paper)] px-3.5 py-2 text-sm"
                  >
                    <input
                      type="checkbox"
                      checked={gaps.includes(option)}
                      onChange={() => toggleGap(option)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
              <label className="field m-0 max-w-none">
                <span>Ek bilgi boşluğu notu</span>
                <input
                  type="text"
                  placeholder="Örn. Zaman karmaşıklığı kanıtını tekrar etmeliyim"
                  value={gapNote}
                  onChange={e => setGapNote(e.target.value)}
                />
              </label>
              <div className="flex flex-wrap gap-2">
                <Button type="button" variant="secondary" onClick={() => setStep(2)}>Geri</Button>
                <Button type="button" variant="primary" onClick={() => setStep(4)}>
                  4. Adıma Geç (Özet Kartı)
                </Button>
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <div className="rounded-xl border border-[var(--line)] bg-[var(--paper)] p-4 text-sm space-y-2">
                <div className="flex items-center gap-2 font-bold text-[var(--accent)]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Özet Kartı Önizlemesi
                </div>
                <p className="m-0 font-semibold">[Feynman] {activeModule?.n} · {activeModule?.title}</p>
                <p className="m-0 text-[var(--muted)]">
                  {simpleExplain.trim() || activeModule?.note}
                </p>
                {(gaps.length > 0 || gapNote.trim()) && (
                  <p className="m-0 text-xs text-[var(--amber)]">
                    Odak boşlukları: {[...gaps, gapNote.trim()].filter(Boolean).join(' · ')}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                <Button type="button" variant="secondary" onClick={() => setStep(3)}>Geri</Button>
                <Button type="button" variant="success" onClick={handleSaveCard}>
                  <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                  FSRS Tekrar Kuyruğuna Ekle
                </Button>
              </div>

              {savedNotice && (
                <p role="status" className="flex items-center gap-2 text-sm font-semibold text-[var(--good)]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  {savedNotice}
                </p>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
