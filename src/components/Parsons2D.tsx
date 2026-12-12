'use client';

import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Code2,
  IndentDecrease,
  IndentIncrease,
  Plus,
  RotateCcw,
  Trash2,
  XCircle,
} from 'lucide-react';
import {
  PARSONS_PROBLEMS,
  validateParsons2D,
  type ParsonsProblem,
  type PlacedParsonsLine,
} from '../data/parsons-problems';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export function Parsons2D({ courseId }: { courseId: string }) {
  const problems = useMemo(() => {
    const filtered = PARSONS_PROBLEMS.filter(p => p.courseId === courseId);
    return filtered.length ? filtered : PARSONS_PROBLEMS;
  }, [courseId]);

  const [selectedId, setSelectedId] = useState(problems[0].id);
  const problem: ParsonsProblem = problems.find(p => p.id === selectedId) ?? problems[0];

  const [placed, setPlaced] = useState<PlacedParsonsLine[]>([]);
  const [checked, setChecked] = useState(false);

  const lineMap = useMemo(() => new Map(problem.lines.map(l => [l.id, l])), [problem]);
  const pool = problem.lines.filter(l => !placed.some(p => p.id === l.id));
  const validation = useMemo(() => (checked ? validateParsons2D(problem, placed) : null), [checked, problem, placed]);

  function resetProblem(nextId = problem.id) {
    setSelectedId(nextId);
    setPlaced([]);
    setChecked(false);
  }

  function addLine(id: string) {
    setPlaced(prev => [...prev, { id, indent: 0 }]);
    setChecked(false);
  }

  function removeLine(id: string) {
    setPlaced(prev => prev.filter(item => item.id !== id));
    setChecked(false);
  }

  function move(index: number, delta: -1 | 1) {
    const nextIdx = index + delta;
    if (nextIdx < 0 || nextIdx >= placed.length) return;
    setPlaced(prev => {
      const copy = [...prev];
      [copy[index], copy[nextIdx]] = [copy[nextIdx], copy[index]];
      return copy;
    });
    setChecked(false);
  }

  function adjustIndent(index: number, delta: -1 | 1) {
    setPlaced(prev =>
      prev.map((item, i) =>
        i === index ? { ...item, indent: Math.max(0, Math.min(3, item.indent + delta)) } : item,
      ),
    );
    setChecked(false);
  }

  return (
    <section className="space-y-4" aria-label="2D Parsons Problemleri">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="eyebrow">{problem.courseCode} · Ünite {problem.unit} · 2D Parsons</p>
          <h2 className="section-heading m-0 flex items-center gap-2">
            <Code2 className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            Satır Sırası ve Girinti (2D Parsons) Stüdyosu
          </h2>
        </div>
        <label className="field m-0 min-w-[240px]">
          <span>Problem seç</span>
          <select value={problem.id} onChange={e => resetProblem(e.target.value)}>
            {problems.map(item => (
              <option key={item.id} value={item.id}>
                [{item.courseCode}] {item.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle>{problem.title}</CardTitle>
            <Badge variant="amber">Dikey Sıra + Yatay Girinti (0–3)</Badge>
          </div>
          <CardDescription>{problem.prompt}</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-5 lg:grid-cols-2">
          <div>
            <h4 className="mb-2.5 text-sm font-bold text-[var(--muted)]">
              1. Kod Havuzu ({pool.length} satır)
            </h4>
            <div className="space-y-2">
              {pool.length === 0 ? (
                <p className="rounded-lg border border-dashed border-[var(--line)] p-4 text-sm text-[var(--muted)]">
                  Tüm satırlar çözüm alanına taşındı. Dikkat dağıtıcı satırı geri çıkarabilirsin.
                </p>
              ) : (
                pool.map(line => (
                  <button
                    key={line.id}
                    type="button"
                    onClick={() => addLine(line.id)}
                    className="flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg border border-[var(--line)] bg-[var(--paper)] px-3.5 py-2 text-left font-mono text-sm transition-colors hover:border-[var(--accent)] hover:bg-[var(--wash)]"
                  >
                    <span className="break-all">{line.code}</span>
                    <Plus className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  </button>
                ))
              )}
            </div>
          </div>

          <div>
            <h4 className="mb-2.5 text-sm font-bold text-[var(--muted)]">
              2. Çözüm Alanı ({placed.length}/{problem.solutionOrder.length} gerekli satır)
            </h4>
            <div className="space-y-2">
              {placed.length === 0 ? (
                <p className="rounded-lg border border-dashed border-[var(--line)] p-4 text-sm text-[var(--muted)]">
                  Sol taraftaki kod satırlarına dokunarak buraya ekle, sonra sırasını ve girintisini ayarla.
                </p>
              ) : (
                placed.map((entry, index) => {
                  const def = lineMap.get(entry.id);
                  const res = validation?.lineResults[index];
                  const stateClass = !res
                    ? 'border-[var(--line)] bg-[var(--surface)]'
                    : res.isDistractor || !res.orderOk || !res.indentOk
                      ? 'border-[var(--bad)] bg-[color-mix(in_srgb,var(--bad)_8%,var(--surface))]'
                      : 'border-[var(--good)] bg-[color-mix(in_srgb,var(--good)_8%,var(--surface))]';

                  return (
                    <div
                      key={entry.id}
                      className={`rounded-lg border p-2.5 transition-colors ${stateClass}`}
                    >
                      <div
                        className="mb-2 font-mono text-sm font-medium text-[var(--ink)]"
                        style={{ paddingLeft: `${entry.indent * 22}px` }}
                      >
                        <span className="mr-2 inline-block text-xs text-[var(--muted)]">
                          G{entry.indent}
                        </span>
                        {def?.code}
                      </div>
                      {res && (res.isDistractor || !res.orderOk || !res.indentOk) && (
                        <p className="mb-2 text-xs font-medium text-[var(--bad)]">
                          {res.isDistractor
                            ? def?.hint ?? 'Bu satır dikkat dağıtıcıdır; çözümden çıkar.'
                            : !res.orderOk
                              ? 'Sıra hatalı.'
                              : `Girinti seviyesi hatalı (şu an ${entry.indent}).`}
                        </p>
                      )}
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          disabled={index === 0}
                          aria-label="Yukarı taşı"
                          onClick={() => move(index, -1)}
                        >
                          <ArrowUp className="h-4 w-4" aria-hidden="true" />
                        </Button>
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          disabled={index === placed.length - 1}
                          aria-label="Aşağı taşı"
                          onClick={() => move(index, 1)}
                        >
                          <ArrowDown className="h-4 w-4" aria-hidden="true" />
                        </Button>
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          disabled={entry.indent === 0}
                          aria-label="Girintiyi azalt"
                          onClick={() => adjustIndent(index, -1)}
                        >
                          <IndentDecrease className="h-4 w-4" aria-hidden="true" />
                        </Button>
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          disabled={entry.indent === 3}
                          aria-label="Girintiyi artır"
                          onClick={() => adjustIndent(index, 1)}
                        >
                          <IndentIncrease className="h-4 w-4" aria-hidden="true" />
                        </Button>
                        <Button
                          type="button"
                          variant="danger"
                          size="sm"
                          aria-label="Çözümden çıkar"
                          onClick={() => removeLine(entry.id)}
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </Button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <Button type="button" variant="primary" onClick={() => setChecked(true)} disabled={placed.length === 0}>
                Çözümü Doğrula
              </Button>
              <Button type="button" variant="secondary" onClick={() => resetProblem(problem.id)}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Sıfırla
              </Button>
            </div>

            {validation && (
              <div
                role="status"
                className={`mt-4 flex items-start gap-2.5 rounded-lg border p-3.5 text-sm font-medium ${
                  validation.passed
                    ? 'border-[var(--good)] bg-[color-mix(in_srgb,var(--good)_10%,var(--surface))] text-[var(--good)]'
                    : 'border-[var(--bad)] bg-[color-mix(in_srgb,var(--bad)_10%,var(--surface))] text-[var(--bad)]'
                }`}
              >
                {validation.passed ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                ) : (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                )}
                <span>{validation.feedback}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
