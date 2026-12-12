'use client';
import React, { useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';

export const SPEEDS = [
  { label: '0.75×', ms: 1600 },
  { label: '1×', ms: 1100 },
  { label: '1.5×', ms: 650 },
] as const;

export function SimControls({
  step,
  total,
  playing,
  speedIdx,
  onStep,
  onTogglePlay,
  onReset,
  onSpeedChange,
}: {
  step: number;
  total: number;
  playing: boolean;
  speedIdx: number;
  onStep: (next: number) => void;
  onTogglePlay: () => void;
  onReset: () => void;
  onSpeedChange: (idx: number) => void;
}) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!playing) return;
    if (step >= total - 1) {
      onTogglePlay();
      return;
    }
    const delay = reduce ? 1600 : SPEEDS[speedIdx]?.ms ?? 1100;
    const timer = window.setTimeout(() => {
      onStep(Math.min(total - 1, step + 1));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [playing, step, total, speedIdx, reduce, onStep, onTogglePlay]);

  return (
    <div className="sim-controls" role="group" aria-label="Simülasyon kontrolleri">
      <div className="sim-controls-main">
        <button
          type="button"
          className="secondary sim-btn"
          onClick={() => {
            if (playing) onTogglePlay();
            onStep(Math.max(0, step - 1));
          }}
          disabled={step <= 0}
          aria-label="Önceki adım"
        >
          ‹ Önceki
        </button>
        <button
          type="button"
          className="primary sim-btn"
          onClick={() => {
            if (step >= total - 1) {
              onStep(0);
              if (!playing) onTogglePlay();
            } else {
              onTogglePlay();
            }
          }}
          aria-pressed={playing}
        >
          {playing ? 'Duraklat' : step >= total - 1 ? 'Tekrar Oynat' : 'Başlat'}
        </button>
        <button
          type="button"
          className="secondary sim-btn"
          onClick={() => {
            if (playing) onTogglePlay();
            onStep(Math.min(total - 1, step + 1));
          }}
          disabled={step >= total - 1}
          aria-label="Sonraki adım"
        >
          Sonraki ›
        </button>
        <button
          type="button"
          className="text-action sim-btn"
          onClick={onReset}
          disabled={step === 0 && !playing}
        >
          Sıfırla
        </button>
      </div>
      <div className="sim-controls-meta">
        <span className="sim-step-badge" aria-live="polite">
          Adım {step + 1} / {total}
        </span>
        <div className="sim-speed" role="group" aria-label="Animasyon hızı">
          {SPEEDS.map((sp, idx) => (
            <button
              key={sp.label}
              type="button"
              className="sim-speed-btn"
              aria-pressed={speedIdx === idx}
              onClick={() => onSpeedChange(idx)}
            >
              {sp.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
