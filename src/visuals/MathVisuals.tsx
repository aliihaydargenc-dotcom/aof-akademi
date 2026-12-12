'use client';
import React, { useState } from 'react';
import { SimControls } from './SimControls';

export function computeRiemannSum(n: number): { approx: number; exact: number; error: number } {
  // Integral of f(x) = x^2 on [0, 2], exact = 8/3
  const dx = 2 / n;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const mid = (i + 0.5) * dx;
    sum += mid * mid * dx;
  }
  const exact = 8 / 3;
  return { approx: sum, exact, error: Math.abs(exact - sum) };
}

export function computeGradientSteps(w0: number, lr: number, count: number): { w: number; loss: number; grad: number }[] {
  // L(w) = w^2, L'(w) = 2w
  const rows: { w: number; loss: number; grad: number }[] = [];
  let w = w0;
  for (let i = 0; i < count; i++) {
    rows.push({ w, loss: w * w, grad: 2 * w });
    w = w - lr * (2 * w);
  }
  return rows;
}

export function MathFunctionVisual() {
  const [mode, setMode] = useState<'linear' | 'exp-log' | 'composite'>('linear');
  const [slope, setSlope] = useState(1.5);
  const [intercept, setIntercept] = useState(1);
  const [xVal, setXVal] = useState(2);

  const toX = (x: number) => 170 + x * 32;
  const toY = (y: number) => 110 - y * 16;

  if (mode === 'composite') {
    const gx = xVal - 3;
    const fgx = 2 * gx + 1;
    return (
      <section className="guide-visual-card" aria-label="Bileşke ve ters fonksiyon görseli">
        <div className="guide-visual-head">
          <h2>Etkileşimli Fonksiyonlar: Bileşke &amp; Ters</h2>
          <div className="visual-choices">
            <button type="button" aria-pressed={false} onClick={() => setMode('linear')}>Doğrusal</button>
            <button type="button" aria-pressed={false} onClick={() => setMode('exp-log')}>Üstel &amp; Logaritma</button>
            <button type="button" aria-pressed={true} onClick={() => setMode('composite')}>Bileşke f(g(x))</button>
          </div>
        </div>
        <div className="sim-param-bar">
          <label className="sim-slider-label">
            Girdi x = <strong>{xVal}</strong>
            <input type="range" min={0} max={8} value={xVal} onChange={e => setXVal(Number(e.target.value))} />
          </label>
        </div>
        <svg viewBox="0 0 640 135" className="guide-svg" role="img" aria-label="Bileşke fonksiyon makinesi">
          <rect x="20" y="34" width="110" height="64" rx="9" fill="var(--wash)" stroke="var(--accent)" strokeWidth="2" />
          <text x="75" y="60" textAnchor="middle" fontSize="12" fill="var(--muted)">Girdi</text>
          <text x="75" y="83" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--accent)">x = {xVal}</text>

          <line x1="130" y1="66" x2="174" y2="66" stroke="var(--accent)" strokeWidth="2" />
          <polygon points="174,61 184,66 174,71" fill="var(--accent)" />

          <rect x="186" y="24" width="160" height="84" rx="9" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2" />
          <text x="266" y="50" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">1. İç: g(x) = x − 3</text>
          <text x="266" y="76" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--ink)">g({xVal}) = {gx}</text>
          <text x="266" y="96" textAnchor="middle" fontSize="11" fill="var(--muted)">Önce içteki uygulanır</text>

          <line x1="346" y1="66" x2="390" y2="66" stroke="var(--good)" strokeWidth="2" />
          <polygon points="390,61 400,66 390,71" fill="var(--good)" />

          <rect x="402" y="24" width="218" height="84" rx="9" fill="color-mix(in srgb,var(--good) 12%,var(--paper))" stroke="var(--good)" strokeWidth="2" />
          <text x="511" y="50" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--good)">2. Dış: f(u) = 2u + 1</text>
          <text x="511" y="76" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--ink)">f({gx}) = {fgx}</text>
          <text x="511" y="96" textAnchor="middle" fontSize="11.5" fill="var(--muted)">(f ∘ g)({xVal}) = {fgx}</text>
        </svg>
      </section>
    );
  }

  if (mode === 'exp-log') {
    const expPts = [-2, -1, 0, 1, 2, 2.5].map(x => `${toX(x)},${toY(Math.pow(2, x))}`).join(' ');
    const logPts = [0.25, 0.5, 1, 2, 4].map(x => `${toX(x)},${toY(Math.log2(x))}`).join(' ');
    return (
      <section className="guide-visual-card" aria-label="Üstel ve logaritmik fonksiyon grafiği">
        <div className="guide-visual-head">
          <h2>Üstel (2ˣ) ve Logaritma (log₂x) Simetrisi</h2>
          <div className="visual-choices">
            <button type="button" aria-pressed={false} onClick={() => setMode('linear')}>Doğrusal</button>
            <button type="button" aria-pressed={true} onClick={() => setMode('exp-log')}>Üstel &amp; Logaritma</button>
            <button type="button" aria-pressed={false} onClick={() => setMode('composite')}>Bileşke f(g(x))</button>
          </div>
        </div>
        <svg viewBox="0 0 640 185" className="guide-svg" role="img" aria-label="Üstel ve logaritma grafiği">
          <line x1="40" y1="110" x2="310" y2="110" stroke="var(--muted)" strokeWidth="1.2" />
          <line x1="170" y1="16" x2="170" y2="172" stroke="var(--muted)" strokeWidth="1.2" />
          <line x1="90" y1="150" x2="270" y2="60" stroke="var(--line)" strokeWidth="1.5" strokeDasharray="4,4" />
          <polyline points={expPts} fill="none" stroke="var(--accent)" strokeWidth="2.5" />
          <polyline points={logPts} fill="none" stroke="var(--good)" strokeWidth="2.5" />
          <circle cx={toX(0)} cy={toY(1)} r="4" fill="var(--accent)" />
          <circle cx={toX(1)} cy={toY(0)} r="4" fill="var(--good)" />
          <text x="340" y="52" fontSize="14" fontWeight="700" fill="var(--accent)">y = 2ˣ (Hızlı üstel büyüme)</text>
          <text x="340" y="82" fontSize="14" fontWeight="700" fill="var(--good)">y = log₂(x) (Ters fonksiyonu)</text>
          <text x="340" y="114" fontSize="12.5" fill="var(--muted)">İki eğri y = x doğrusuna göre simetriktir.</text>
          <text x="340" y="138" fontSize="12.5" fill="var(--ink)">Örnek: 2⁵ = 32 ⟺ log₂(32) = 5</text>
        </svg>
      </section>
    );
  }

  const y1 = slope * -3 + intercept;
  const y2 = slope * 3 + intercept;
  const fx = slope * xVal + intercept;
  return (
    <section className="guide-visual-card" aria-label="Etkileşimli doğrusal fonksiyon grafiği">
      <div className="guide-visual-head">
        <h2>Etkileşimli Fonksiyon Grafiği: f(x) = ax + b</h2>
        <div className="visual-choices">
          <button type="button" aria-pressed={true} onClick={() => setMode('linear')}>Doğrusal</button>
          <button type="button" aria-pressed={false} onClick={() => setMode('exp-log')}>Üstel &amp; Logaritma</button>
          <button type="button" aria-pressed={false} onClick={() => setMode('composite')}>Bileşke f(g(x))</button>
        </div>
      </div>
      <div className="sim-param-bar">
        <label className="sim-slider-label">
          Eğim (a = <strong>{slope.toFixed(1)}</strong>)
          <input type="range" min={-2} max={2.5} step={0.5} value={slope} onChange={e => setSlope(Number(e.target.value))} />
        </label>
        <label className="sim-slider-label">
          Kesişim (b = <strong>{intercept}</strong>)
          <input type="range" min={-3} max={3} step={1} value={intercept} onChange={e => setIntercept(Number(e.target.value))} />
        </label>
        <label className="sim-slider-label">
          x = <strong>{xVal}</strong>
          <input type="range" min={-2} max={3} step={1} value={xVal} onChange={e => setXVal(Number(e.target.value))} />
        </label>
      </div>
      <svg viewBox="0 0 640 185" className="guide-svg" role="img" aria-label="Doğrusal fonksiyon grafiği">
        <line x1="40" y1="110" x2="310" y2="110" stroke="var(--muted)" strokeWidth="1.2" />
        <line x1="170" y1="16" x2="170" y2="172" stroke="var(--muted)" strokeWidth="1.2" />
        <line x1={toX(-3)} y1={toY(y1)} x2={toX(3)} y2={toY(y2)} stroke="var(--accent)" strokeWidth="2.8" />
        <circle cx={toX(xVal)} cy={toY(fx)} r="6" fill="var(--good)" />
        <text x="340" y="54" fontSize="14.5" fontWeight="700" fill="var(--ink)">
          f(x) = {slope}x {intercept >= 0 ? `+ ${intercept}` : `− ${Math.abs(intercept)}`}
        </text>
        <text x="340" y="86" fontSize="14" fontWeight="700" fill="var(--good)">
          f({xVal}) = {fx.toFixed(1)}
        </text>
        <text x="340" y="116" fontSize="12.5" fill="var(--muted)">
          {slope > 0 ? 'Eğim pozitif (a > 0): Fonksiyon artıyor.' : slope < 0 ? 'Eğim negatif (a < 0): Fonksiyon azalıyor.' : 'Eğim 0: Sabit fonksiyon.'}
        </text>
        <text x="340" y="142" fontSize="12.5" fill="var(--muted)">y-ekseni kesişim noktası: (0, {intercept})</text>
      </svg>
    </section>
  );
}

export function MathLogicVisual() {
  const [p, setP] = useState(true);
  const [q, setQ] = useState(false);

  const rows = [
    { p: true, q: true },
    { p: true, q: false },
    { p: false, q: true },
    { p: false, q: false },
  ];

  const fmt = (b: boolean) => (b ? 'D (1)' : 'Y (0)');

  return (
    <section className="guide-visual-card" aria-label="Mantık ve doğruluk tablosu etkileşimli görsel">
      <div className="guide-visual-head">
        <h2>Etkileşimli Mantık &amp; Doğruluk Tablosu</h2>
        <div className="visual-choices">
          <button type="button" aria-pressed={p} onClick={() => setP(v => !v)}>p = {p ? 'Doğru (1)' : 'Yanlış (0)'}</button>
          <button type="button" aria-pressed={q} onClick={() => setQ(v => !v)}>q = {q ? 'Doğru (1)' : 'Yanlış (0)'}</button>
        </div>
      </div>
      <div className="sim-table-wrap">
        <table className="sim-table">
          <thead>
            <tr>
              <th>p</th>
              <th>q</th>
              <th>p ∧ q (Ve)</th>
              <th>p ∨ q (Veya)</th>
              <th>p ⇒ q (İse)</th>
              <th>¬p</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => {
              const active = r.p === p && r.q === q;
              const imp = !r.p || r.q;
              return (
                <tr key={i} className={active ? 'active' : ''}>
                  <td>{fmt(r.p)}</td>
                  <td>{fmt(r.q)}</td>
                  <td>{fmt(r.p && r.q)}</td>
                  <td>{fmt(r.p || r.q)}</td>
                  <td className={!imp ? 'bad' : ''}>{fmt(imp)}</td>
                  <td>{fmt(!r.p)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="visual-mobile-summary">
        <strong>Sınav ipucu:</strong> Koşullu önerme (<code>p ⇒ q</code>) yalnızca <strong>p = 1, q = 0</strong> iken yanlış (0) olur; diğer tüm durumlarda doğrudur.
      </p>
    </section>
  );
}

export function MathVectorVisual() {
  const [ux, setUx] = useState(4);
  const [uy, setUy] = useState(3);
  const [vx, setVx] = useState(1);
  const [vy, setVy] = useState(2);

  const dx = ux - vx;
  const dy = uy - vy;
  const dist = Math.hypot(dx, dy);
  const dot = ux * vx + uy * vy;
  const toX = (x: number) => 55 + x * 40;
  const toY = (y: number) => 155 - y * 24;

  return (
    <section className="guide-visual-card" aria-label="Vektörler ve Öklid uzaklığı görseli">
      <div className="guide-visual-head">
        <h2>Etkileşimli Vektörler, İç Çarpım ve Öklid Uzaklığı</h2>
      </div>
      <div className="sim-param-bar">
        <label className="sim-slider-label">
          u = ({ux}, {uy}) — uₓ
          <input type="range" min={1} max={6} value={ux} onChange={e => setUx(Number(e.target.value))} />
        </label>
        <label className="sim-slider-label">
          uᵧ
          <input type="range" min={1} max={5} value={uy} onChange={e => setUy(Number(e.target.value))} />
        </label>
        <label className="sim-slider-label">
          v = ({vx}, {vy}) — vₓ
          <input type="range" min={0} max={5} value={vx} onChange={e => setVx(Number(e.target.value))} />
        </label>
      </div>
      <svg viewBox="0 0 640 180" className="guide-svg" role="img" aria-label="2B vektör koordinat düzlemi">
        <line x1="55" y1="155" x2="310" y2="155" stroke="var(--muted)" strokeWidth="1.4" />
        <line x1="55" y1="155" x2="55" y2="18" stroke="var(--muted)" strokeWidth="1.4" />
        <line x1={toX(0)} y1={toY(0)} x2={toX(ux)} y2={toY(uy)} stroke="var(--accent)" strokeWidth="2.8" />
        <line x1={toX(0)} y1={toY(0)} x2={toX(vx)} y2={toY(vy)} stroke="var(--good)" strokeWidth="2.8" />
        <line x1={toX(vx)} y1={toY(vy)} x2={toX(ux)} y2={toY(uy)} stroke="var(--bad)" strokeWidth="2" strokeDasharray="5,4" />
        <circle cx={toX(ux)} cy={toY(uy)} r="5.5" fill="var(--accent)" />
        <circle cx={toX(vx)} cy={toY(vy)} r="5.5" fill="var(--good)" />
        <text x={toX(ux) + 8} y={toY(uy) - 4} fontSize="12" fontWeight="700" fill="var(--accent)">u({ux},{uy})</text>
        <text x={toX(vx) + 8} y={toY(vy) + 14} fontSize="12" fontWeight="700" fill="var(--good)">v({vx},{vy})</text>

        <text x="345" y="45" fontSize="13.5" fontWeight="700" fill="var(--ink)">u · v (İç Çarpım) = {ux}·{vx} + {uy}·{vy} = {dot}</text>
        <text x="345" y="76" fontSize="13.5" fontWeight="700" fill="var(--bad)">Öklid Uzaklığı: ‖u − v‖ = √({dx}² + {dy}²) = {dist.toFixed(2)}</text>
        <text x="345" y="106" fontSize="12.5" fill="var(--accent)">Norm ‖u‖ = √({ux}² + {uy}²) = {Math.hypot(ux, uy).toFixed(2)}</text>
        <text x="345" y="134" fontSize="12" fill="var(--muted)">Yapay zekâda iki veri noktasının benzerliği vektör uzaklığıyla ölçülür.</text>
      </svg>
    </section>
  );
}

export function MathGradientVisual() {
  const [lr, setLr] = useState(0.15);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(1);

  const rows = computeGradientSteps(4, lr, 7);
  const k = Math.min(step, rows.length - 1);
  const cur = rows[k];

  const toX = (w: number) => 185 + w * 26;
  const toY = (l: number) => 145 - Math.min(l, 18) * 6.5;
  const curve = Array.from({ length: 25 }, (_, i) => {
    const w = -4 + i * (8 / 24);
    return `${toX(w)},${toY(w * w)}`;
  }).join(' ');

  return (
    <section className="guide-visual-card" aria-label="Gradyan inişi ve türev simülasyonu">
      <div className="guide-visual-head">
        <h2>Etkileşimli Türev &amp; Gradyan İnişi: L(w) = w²</h2>
      </div>
      <div className="sim-param-bar">
        <label className="sim-slider-label">
          Öğrenme oranı (η = <strong>{lr.toFixed(2)}</strong>)
          <input
            type="range"
            min={0.05}
            max={0.45}
            step={0.05}
            value={lr}
            onChange={e => { setPlaying(false); setStep(0); setLr(Number(e.target.value)); }}
          />
        </label>
        <span className="sim-pill">w = {cur.w.toFixed(2)} · L(w) = {cur.loss.toFixed(2)}</span>
      </div>
      <svg viewBox="0 0 640 175" className="guide-svg" role="img" aria-label="Gradyan inişi parabol grafiği">
        <line x1="45" y1="145" x2="325" y2="145" stroke="var(--muted)" strokeWidth="1.2" />
        <line x1="185" y1="20" x2="185" y2="155" stroke="var(--muted)" strokeWidth="1.2" />
        <polyline points={curve} fill="none" stroke="var(--accent)" strokeWidth="2.5" />
        <circle cx={toX(0)} cy={toY(0)} r="5" fill="var(--good)" />
        <circle cx={toX(cur.w)} cy={toY(cur.loss)} r="7" fill="var(--bad)" />
        <text x="185" y="166" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--good)">Minimum (w = 0)</text>

        <text x="350" y="48" fontSize="14" fontWeight="700" fill="var(--ink)">w_yeni = w − η · L′(w)</text>
        <text x="350" y="78" fontSize="13" fill="var(--bad)">Eğim: L′({cur.w.toFixed(2)}) = 2w = {cur.grad.toFixed(2)}</text>
        <text x="350" y="106" fontSize="13" fill="var(--accent)">Adım: {lr.toFixed(2)} × {cur.grad.toFixed(2)} = {(lr * cur.grad).toFixed(2)}</text>
        <text x="350" y="134" fontSize="12.5" fill="var(--good)">Kayıp: L(w) = {cur.loss.toFixed(3)}</text>
      </svg>
      <p className="visual-explanation" aria-live="polite">
        {k === 0
          ? 'Başlangıçta w = 4 noktasındayız (kayıp = 16). Eğimin ters yönünde inerek minimuma yaklaşalım.'
          : `Adım ${k}: Ağırlık w = ${cur.w.toFixed(2)} oldu, kayıp ${cur.loss.toFixed(2)} değerine düştü.`}
      </p>
      <SimControls
        step={k}
        total={rows.length}
        playing={playing}
        speedIdx={speedIdx}
        onStep={setStep}
        onTogglePlay={() => setPlaying(p => !p)}
        onReset={() => { setPlaying(false); setStep(0); }}
        onSpeedChange={setSpeedIdx}
      />
    </section>
  );
}

export function MathIntegralVisual() {
  const [rects, setRects] = useState(4);
  const { approx, exact, error } = computeRiemannSum(rects);
  const x0 = 60;
  const wPx = 220;
  const y0 = 148;
  const scaleY = 28; // f(2) = 4 -> 112px

  const curvePts = Array.from({ length: 21 }, (_, i) => {
    const x = (i / 20) * 2;
    return `${x0 + (x / 2) * wPx},${y0 - x * x * scaleY}`;
  }).join(' ');

  return (
    <section className="guide-visual-card" aria-label="Belirli integral ve Riemann toplamı simülasyonu">
      <div className="guide-visual-head">
        <h2>Etkileşimli İntegral: Riemann Toplamı (f(x) = x², [0, 2])</h2>
      </div>
      <div className="sim-param-bar">
        <label className="sim-slider-label">
          Dikdörtgen sayısı (n = <strong>{rects}</strong>)
          <input type="range" min={2} max={24} step={2} value={rects} onChange={e => setRects(Number(e.target.value))} />
        </label>
        <span className="sim-pill">Yaklaşım: {approx.toFixed(3)} · Gerçek: {exact.toFixed(3)}</span>
      </div>
      <svg viewBox="0 0 640 175" className="guide-svg" role="img" aria-label="Riemann dikdörtgenleri ve eğri altı alan">
        <line x1="45" y1={y0} x2="310" y2={y0} stroke="var(--muted)" strokeWidth="1.4" />
        <line x1={x0} y1={y0} x2={x0} y2="20" stroke="var(--muted)" strokeWidth="1.4" />
        {Array.from({ length: rects }, (_, i) => {
          const dx = 2 / rects;
          const mid = (i + 0.5) * dx;
          const h = mid * mid * scaleY;
          const rw = wPx / rects;
          return (
            <rect
              key={i}
              x={x0 + i * rw}
              y={y0 - h}
              width={Math.max(2, rw - 1)}
              height={h}
              fill="color-mix(in srgb,var(--accent) 20%,var(--paper))"
              stroke="var(--accent)"
              strokeWidth="1"
            />
          );
        })}
        <polyline points={curvePts} fill="none" stroke="var(--good)" strokeWidth="2.6" />
        <text x="345" y="48" fontSize="14" fontWeight="700" fill="var(--ink)">∫₀² x² dx = [x³/3]₀² = 8/3 ≈ 2,667</text>
        <text x="345" y="80" fontSize="13.5" fontWeight="700" fill="var(--accent)">Riemann Toplamı (n={rects}): {approx.toFixed(4)}</text>
        <text x="345" y="108" fontSize="13" fill="var(--good)">Mutlak Hata: {error.toFixed(4)}</text>
        <text x="345" y="136" fontSize="12" fill="var(--muted)">Dikdörtgen sayısı arttıkça hata sıfıra yaklaşır.</text>
      </svg>
    </section>
  );
}

export function MathProbabilityVisual() {
  const [pAandB, setPAandB] = useState(0.12);
  const [pB, setPB] = useState(0.4);
  const clampedInter = Math.min(pAandB, pB);
  const cond = pB > 0 ? clampedInter / pB : 0;

  return (
    <section className="guide-visual-card" aria-label="Koşullu olasılık etkileşimli görseli">
      <div className="guide-visual-head">
        <h2>Etkileşimli Koşullu Olasılık: P(A | B)</h2>
      </div>
      <div className="sim-param-bar">
        <label className="sim-slider-label">
          P(A ∩ B) = <strong>{clampedInter.toFixed(2)}</strong>
          <input type="range" min={0.04} max={0.4} step={0.02} value={clampedInter} onChange={e => setPAandB(Number(e.target.value))} />
        </label>
        <label className="sim-slider-label">
          P(B) = <strong>{pB.toFixed(2)}</strong>
          <input type="range" min={0.15} max={0.8} step={0.05} value={pB} onChange={e => setPB(Number(e.target.value))} />
        </label>
      </div>
      <svg viewBox="0 0 640 165" className="guide-svg" role="img" aria-label="Venn şeması ve koşullu olasılık">
        <circle cx="135" cy="82" r="52" fill="color-mix(in srgb,var(--accent) 16%,var(--paper))" stroke="var(--accent)" strokeWidth="2" />
        <circle cx="205" cy="82" r="52" fill="color-mix(in srgb,var(--good) 16%,var(--paper))" stroke="var(--good)" strokeWidth="2" />
        <text x="108" y="86" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--accent)">A</text>
        <text x="170" y="86" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink)">{clampedInter.toFixed(2)}</text>
        <text x="232" y="86" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--good)">B</text>

        <text x="310" y="54" fontSize="14" fontWeight="700" fill="var(--ink)">P(A | B) = P(A ∩ B) / P(B)</text>
        <text x="310" y="86" fontSize="15" fontWeight="700" fill="var(--accent)">
          = {clampedInter.toFixed(2)} / {pB.toFixed(2)} = {(cond * 100).toFixed(1)}%
        </text>
        <text x="310" y="116" fontSize="12.5" fill="var(--muted)">Koşul B gerçekleştiğinde örnek uzay B kümesine daralır.</text>
      </svg>
    </section>
  );
}
