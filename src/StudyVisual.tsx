'use client';
import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SimControls } from './visuals/SimControls';
import { generateSortFrames } from './visuals/AlgoStructVisuals';

const graphNodes = ['A', 'B', 'C', 'D', 'E'];
const graphEdges = [['A', 'B'], ['A', 'C'], ['B', 'D'], ['C', 'E'], ['D', 'E']];
const treeNodes = ['8', '3', '12', '10', '14'];
const treeEdges = [['8', '3'], ['8', '12'], ['12', '10'], ['12', '14']];
const posGraph: Record<string, [number, number]> = { A: [180, 35], B: [75, 105], C: [285, 105], D: [75, 205], E: [285, 205] };
const posTree: Record<string, [number, number]> = { '8': [180, 35], '3': [75, 105], '12': [285, 105], '10': [220, 205], '14': [340, 205] };

export function StudyVisual({ moduleId }: { moduleId: string }) {
  const sort = moduleId.startsWith('4');
  const tree = moduleId.startsWith('7');
  const [mode, setMode] = useState(sort ? 'bubble' : tree ? 'inorder' : 'bfs');
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(1);
  const reduce = useReducedMotion();

  const choices = sort
    ? [['bubble', 'Bubble'], ['selection', 'Selection'], ['insertion', 'Insertion'], ['merge', 'Merge'], ['quick', 'Quick']]
    : tree
      ? [['preorder', 'Preorder'], ['inorder', 'Inorder'], ['postorder', 'Postorder']]
      : [['bfs', 'BFS'], ['dfs', 'DFS']];

  const frames = sort ? generateSortFrames(mode as 'bubble' | 'selection' | 'insertion' | 'merge' | 'quick') : [];
  const order = tree
    ? (mode === 'preorder' ? ['8', '3', '12', '10', '14'] : mode === 'postorder' ? ['3', '10', '14', '12', '8'] : ['3', '8', '10', '12', '14'])
    : mode === 'dfs' ? ['A', 'B', 'D', 'E', 'C'] : ['A', 'B', 'C', 'D', 'E'];

  const total = sort ? frames.length : order.length + 1;
  const k = Math.min(step, total - 1);
  const frame = frames[k];
  const nodes = tree ? treeNodes : graphNodes;
  const edges = tree ? treeEdges : graphEdges;
  const positions = tree ? posTree : posGraph;

  return (
    <section className="study-visual" aria-label="Adım adım görsel anlatım">
      <h2>Adım adım simülasyon</h2>
      <div className="visual-choices">
        {choices.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === mode}
            onClick={() => { setPlaying(false); setMode(id); setStep(0); }}
          >
            {label}
          </button>
        ))}
      </div>

      {sort && frame ? (
        <>
          <div className="sim-param-bar" style={{ marginTop: 12 }}>
            <span className="sim-pill">Karşılaştırma: <strong>{frame.comparisons}</strong></span>
            <span className="sim-pill">Takas: <strong>{frame.swaps}</strong></span>
          </div>
          <div className="sort-values">
            {frame.values.map((v, i) => (
              <motion.div
                layout={!reduce}
                key={`${i}-${v}`}
                className={frame.active.includes(i) ? 'highlight' : ''}
                transition={{ duration: reduce ? 0 : 0.25 }}
              >
                {v}
              </motion.div>
            ))}
          </div>
        </>
      ) : (
        <svg viewBox="0 0 380 250" role="img" aria-label={tree ? 'İkili arama ağacı' : 'Yönsüz graf'} className="graph-visual">
          {edges.map(([a, b]) => (
            <line key={a + b} x1={positions[a][0]} y1={positions[a][1]} x2={positions[b][0]} y2={positions[b][1]} stroke="var(--line)" strokeWidth="2" />
          ))}
          {nodes.map(id => {
            const visited = order.slice(0, k).includes(id);
            const active = k > 0 && order[k - 1] === id;
            return (
              <motion.g key={id} initial={false} animate={{ opacity: 1 }}>
                <circle
                  cx={positions[id][0]}
                  cy={positions[id][1]}
                  r={19}
                  fill={visited ? 'var(--wash)' : 'var(--paper)'}
                  stroke={active ? 'var(--accent)' : 'var(--line)'}
                  strokeWidth={active ? 3 : 1.5}
                />
                <text x={positions[id][0]} y={positions[id][1] + 5} textAnchor="middle" fill="var(--ink)" fontSize="15">{id}</text>
              </motion.g>
            );
          })}
        </svg>
      )}

      <p className="visual-explanation" aria-live="polite">
        {sort && frame
          ? frame.text
          : k === 0
            ? 'Başlamak için Başlat veya Sonraki adım düğmesine bas.'
            : (k === total - 1 ? 'Gezinme tamamlandı. ' : 'Ziyaret edilen: ' + order[k - 1] + '. ') + 'Sıra: ' + order.slice(0, k).join(' → ')}
      </p>
      {!sort && (
        <p className="visual-hint">
          {tree ? 'Önce/ortada/sonra kök sırasını karşılaştır.' : 'Komşular alfabetik sırada seçilir. BFS katmanları, DFS dalları izler.'}
        </p>
      )}

      <SimControls
        step={k}
        total={total}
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
