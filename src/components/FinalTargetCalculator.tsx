'use client';

import { useState } from 'react';
import { Calculator, CheckCircle2, AlertTriangle } from 'lucide-react';
import { calculateFinalTargets } from '../assessment';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

export function FinalTargetCalculator({ defaultMidterm = 55 }: { defaultMidterm?: number }) {
  const [midterm, setMidterm] = useState(defaultMidterm);
  const rows = calculateFinalTargets(midterm);

  return (
    <Card className="my-5">
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            <CardTitle>AÖF Final Hedef Hesaplayıcı</CardTitle>
          </div>
          <Badge variant="amber">%30 Vize + %70 Final · 35 Tabanı</Badge>
        </div>
        <CardDescription>
          Anadolu Üniversitesi AÖF kuralına göre dönem sonu (final) sınavından en az 35 puan almak ve ağırlıklı ortalamada 35 puanı geçmek gerekir. 20 soruluk sınavda 4 yanlış 1 doğruyu götürür (1 net = 5 puan).
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
          <label className="field m-0 max-w-none">
            <span>Vize (Ara Sınav) Notun: <strong className="text-[var(--accent)]">{midterm}</strong> / 100</span>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={midterm}
              onChange={event => setMidterm(Number(event.target.value))}
              aria-label="Vize notu kaydırıcısı"
            />
          </label>
          <label className="field m-0 w-28">
            <span>Puan gir</span>
            <input
              type="number"
              min={0}
              max={100}
              value={midterm}
              onChange={event => {
                const v = Number(event.target.value);
                setMidterm(Number.isFinite(v) ? Math.max(0, Math.min(100, v)) : 0);
              }}
              aria-label="Vize notu sayısal giriş"
            />
          </label>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--line)] text-[var(--muted)]">
                <th className="py-2.5 pr-3 font-semibold">Hedef Not</th>
                <th className="px-3 py-2.5 font-semibold">Min. Final Puanı</th>
                <th className="px-3 py-2.5 font-semibold">Gereken Net (20 Soru)</th>
                <th className="pl-3 py-2.5 font-semibold">Durum</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(row => (
                <tr key={row.grade} className="border-b border-[var(--line)] last:border-b-0">
                  <td className="py-3 pr-3 font-semibold">
                    {row.label} ({row.targetWeighted})
                  </td>
                  <td className="px-3 py-3 font-mono font-semibold text-[var(--ink)]">
                    {row.reachable ? `${row.requiredFinalScore.toLocaleString('tr-TR')} puan` : '> 100'}
                  </td>
                  <td className="px-3 py-3 font-mono">
                    {row.reachable
                      ? `${row.requiredNet.toLocaleString('tr-TR')} net (en az ${row.requiredCorrectNoWrong} doğru)`
                      : '—'}
                  </td>
                  <td className="pl-3 py-3">
                    {!row.reachable ? (
                      <Badge variant="danger">
                        <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                        Bu vizeyle ulaşılamaz
                      </Badge>
                    ) : row.floorApplied ? (
                      <Badge variant="amber">35 final alt sınırı devrede</Badge>
                    ) : (
                      <Badge variant="success">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Ulaşılabilir
                      </Badge>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
