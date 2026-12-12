'use client';

import { useMemo, useState } from 'react';
import {
  Background,
  Controls,
  MarkerType,
  ReactFlow,
  type Edge,
  type Node,
} from '@xyflow/react';
import { CheckCircle2, GitBranch, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

type ScenarioStep = {
  prompt: string;
  options: string[];
  correctIndex: number;
  activeNodeId: string;
  visitedIds: string[];
  explanation: string;
};

type FlowScenario = {
  id: 'bst' | 'linked-list' | 'bfs-dfs';
  title: string;
  unit: string;
  description: string;
  baseNodes: Array<{ id: string; label: string; x: number; y: number }>;
  baseEdges: Array<{ id: string; source: string; target: string; label?: string }>;
  steps: ScenarioStep[];
};

const SCENARIOS: FlowScenario[] = [
  {
    id: 'bst',
    title: 'İkili Arama Ağacı (BST) — 42 Değerini Arama',
    unit: 'Ünite 7',
    description: 'Kökten başlayarak aranan değer (42) düğüm değerinden küçükse sola, büyükse sağa gidilir.',
    baseNodes: [
      { id: '50', label: '50 (Kök)', x: 220, y: 15 },
      { id: '30', label: '30', x: 100, y: 110 },
      { id: '70', label: '70', x: 340, y: 110 },
      { id: '20', label: '20', x: 30, y: 210 },
      { id: '42', label: '42 (Hedef)', x: 170, y: 210 },
      { id: '65', label: '65', x: 290, y: 210 },
    ],
    baseEdges: [
      { id: 'e1', source: '50', target: '30', label: '<' },
      { id: 'e2', source: '50', target: '70', label: '>' },
      { id: 'e3', source: '30', target: '20', label: '<' },
      { id: 'e4', source: '30', target: '42', label: '>' },
      { id: 'e5', source: '70', target: '65', label: '<' },
    ],
    steps: [
      {
        prompt: 'Adım 1: Kök düğüm 50’deyiz. 42 değerini ararken hangi alt ağaca geçilir?',
        options: ['Sol çocuk (30)', 'Sağ çocuk (70)', 'Arama sonlanır'],
        correctIndex: 0,
        activeNodeId: '30',
        visitedIds: ['50', '30'],
        explanation: '42 < 50 olduğu için BST kuralı gereği sol alt ağaca (30) ilerlenir.',
      },
      {
        prompt: 'Adım 2: Şu an 30 düğümündeyiz. 42 için sıradaki düğüm hangisi olur?',
        options: ['Sol çocuk (20)', 'Sağ çocuk (42)', 'Kök (50)'],
        correctIndex: 1,
        activeNodeId: '42',
        visitedIds: ['50', '30', '42'],
        explanation: '42 > 30 olduğundan sağ çocuğa geçilir ve 42 düğümü O(h) sürede bulunur.',
      },
    ],
  },
  {
    id: 'linked-list',
    title: 'Tek Yönlü Bağlı Liste — Araya Düğüm Ekleme',
    unit: 'Ünite 6',
    description: '[10] → [20] → [40] listesinde 20 ile 40 arasına [30] düğümünü eklerken işaretçi sırası kritiktir.',
    baseNodes: [
      { id: '10', label: 'Head: 10', x: 20, y: 90 },
      { id: '20', label: '20 (prev)', x: 165, y: 90 },
      { id: '30', label: '30 (yeni)', x: 280, y: 15 },
      { id: '40', label: '40 (next)', x: 350, y: 90 },
    ],
    baseEdges: [
      { id: 'l1', source: '10', target: '20', label: 'next' },
      { id: 'l2', source: '20', target: '40', label: 'eski next' },
      { id: 'l3', source: '30', target: '40', label: '1. bağ' },
      { id: 'l4', source: '20', target: '30', label: '2. bağ' },
    ],
    steps: [
      {
        prompt: 'Adım 1: Listenin geri kalanını (40) kaybetmemek için ilk önce hangi işaretçi atanmalıdır?',
        options: ['yeni.next = prev.next (30 → 40)', 'prev.next = yeni (20 → 30)', 'head = yeni'],
        correctIndex: 0,
        activeNodeId: '30',
        visitedIds: ['10', '20', '30'],
        explanation: 'Önce 30.next = 40 bağlanır; aksi hâlde 20.next ezilir ve 40 düğümüne referans kaybolur.',
      },
      {
        prompt: 'Adım 2: 30 → 40 bağı kuruldu. Ekleme işlemini tamamlamak için sıradaki işlem nedir?',
        options: ['40.next = 20', 'prev.next = yeni (20 → 30)', 'head.next = 40'],
        correctIndex: 1,
        activeNodeId: '40',
        visitedIds: ['10', '20', '30', '40'],
        explanation: '20.next = 30 yapıldığında liste [10] → [20] → [30] → [40] biçiminde O(1) sürede güncellenir.',
      },
    ],
  },
  {
    id: 'bfs-dfs',
    title: 'Graf Gezinme — BFS (Genişlik Öncelikli) Kuyruk Sırası',
    unit: 'Ünite 8',
    description: 'A düğümünden başlayan BFS (FIFO Kuyruk) önce doğrudan komşuları (B, C), ardından onların komşularını (D, E) ziyaret eder.',
    baseNodes: [
      { id: 'A', label: 'A (Başlangıç)', x: 200, y: 15 },
      { id: 'B', label: 'B', x: 90, y: 115 },
      { id: 'C', label: 'C', x: 310, y: 115 },
      { id: 'D', label: 'D', x: 40, y: 220 },
      { id: 'E', label: 'E', x: 165, y: 220 },
    ],
    baseEdges: [
      { id: 'g1', source: 'A', target: 'B' },
      { id: 'g2', source: 'A', target: 'C' },
      { id: 'g3', source: 'B', target: 'D' },
      { id: 'g4', source: 'B', target: 'E' },
    ],
    steps: [
      {
        prompt: 'Adım 1: A ziyaret edildi ve komşuları B, C kuyruğa [B, C] eklendi. BFS’de B’den sonra hangi düğüm ziyaret edilir?',
        options: ['D (derine in)', 'C (aynı seviyedeki diğer komşu)', 'E'],
        correctIndex: 1,
        activeNodeId: 'C',
        visitedIds: ['A', 'B', 'C'],
        explanation: 'BFS kuyruk (FIFO) kullandığı için B’nin çocukları (D, E) kuyruğun sonuna eklenir; sırada C vardır.',
      },
      {
        prompt: 'Adım 2: A, B ve C ziyaret edildi. Kuyruğun başındaki sıradaki düğüm hangisidir?',
        options: ['D', 'A', 'E'],
        correctIndex: 0,
        activeNodeId: 'D',
        visitedIds: ['A', 'B', 'C', 'D'],
        explanation: 'B işlenirken kuyruğa önce D, sonra E eklendiği için sıradaki düğüm D olur.',
      },
    ],
  },
];

export function DataStructureFlowLab() {
  const [scenarioId, setScenarioId] = useState<FlowScenario['id']>('bst');
  const scenario = SCENARIOS.find(s => s.id === scenarioId) ?? SCENARIOS[0];
  const [stepIndex, setStepIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  const step = scenario.steps[stepIndex];
  const revealed = picked !== null;
  const isCorrect = picked === step.correctIndex;

  const nodes: Node[] = useMemo(() => {
    const visitedSet = new Set(revealed ? step.visitedIds : [scenario.baseNodes[0].id]);
    const activeId = revealed ? step.activeNodeId : scenario.baseNodes[0].id;
    return scenario.baseNodes.map(item => {
      const isActive = item.id === activeId;
      const isVisited = visitedSet.has(item.id);
      return {
        id: item.id,
        position: { x: item.x, y: item.y },
        data: { label: item.label },
        style: {
          borderRadius: 10,
          padding: '8px 12px',
          fontWeight: 600,
          fontSize: 13,
          border: isActive
            ? '2px solid #0F766E'
            : isVisited
              ? '2px solid #B45309'
              : '1px solid #CBD5E1',
          background: isActive ? '#CCFBF1' : isVisited ? '#FEF3C7' : '#FFFFFF',
          color: '#0F172A',
        },
      };
    });
  }, [scenario, step, revealed]);

  const edges: Edge[] = useMemo(
    () =>
      scenario.baseEdges.map(edge => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        label: edge.label,
        animated: revealed && edge.target === step.activeNodeId,
        markerEnd: { type: MarkerType.ArrowClosed, color: '#0F766E' },
        style: { stroke: '#64748B', strokeWidth: 2 },
      })),
    [scenario, step, revealed],
  );

  function switchScenario(next: FlowScenario['id']) {
    setScenarioId(next);
    setStepIndex(0);
    setPicked(null);
  }

  return (
    <section className="space-y-4" aria-label="BİL207U Tahmin-Kapılı Veri Yapısı Görselleştirici">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="eyebrow">BİL207U · Tahmin-Kapılı React Flow Laboratuvarı</p>
          <h2 className="section-heading m-0 flex items-center gap-2">
            <GitBranch className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            Veri Yapıları Görselleştirici
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {SCENARIOS.map(item => (
            <Button
              key={item.id}
              type="button"
              variant={item.id === scenario.id ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => switchScenario(item.id)}
            >
              {item.id === 'bst' ? 'BST Arama' : item.id === 'linked-list' ? 'Bağlı Liste' : 'BFS Graf'}
            </Button>
          ))}
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle>{scenario.title}</CardTitle>
            <Badge variant="amber">{scenario.unit} · Adım {stepIndex + 1}/{scenario.steps.length}</Badge>
          </div>
          <CardDescription>{scenario.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="h-[300px] w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--paper)]">
            <ReactFlow
              nodes={nodes}
              edges={edges}
              fitView
              proOptions={{ hideAttribution: true }}
              nodesDraggable={false}
              nodesConnectable={false}
            >
              <Background gap={18} size={1} />
              <Controls showInteractive={false} />
            </ReactFlow>
          </div>

          <div className="rounded-xl border border-[var(--line)] bg-[var(--paper)] p-4">
            <p className="mb-3 flex items-center gap-2 font-semibold text-[var(--ink)]">
              <HelpCircle className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              {step.prompt}
            </p>
            <div className="grid gap-2 sm:grid-cols-3">
              {step.options.map((opt, idx) => {
                const variant = !revealed
                  ? 'secondary'
                  : idx === step.correctIndex
                    ? 'success'
                    : idx === picked
                      ? 'danger'
                      : 'secondary';
                return (
                  <Button
                    key={opt}
                    type="button"
                    variant={variant}
                    disabled={revealed}
                    onClick={() => setPicked(idx)}
                  >
                    {opt}
                  </Button>
                );
              })}
            </div>

            {revealed && (
              <div
                role="status"
                className={`mt-3.5 flex items-start gap-2.5 rounded-lg border p-3 text-sm ${
                  isCorrect
                    ? 'border-[var(--good)] bg-[color-mix(in_srgb,var(--good)_10%,var(--surface))] text-[var(--good)]'
                    : 'border-[var(--bad)] bg-[color-mix(in_srgb,var(--bad)_10%,var(--surface))] text-[var(--bad)]'
                }`}
              >
                {isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                ) : (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                )}
                <div>
                  <strong className="block">{isCorrect ? 'Doğru tahmin!' : 'Farklı bir adım bekleniyordu:'}</strong>
                  <span className="text-[var(--ink)]">{step.explanation}</span>
                </div>
              </div>
            )}

            <div className="mt-3.5 flex flex-wrap gap-2">
              {revealed && stepIndex < scenario.steps.length - 1 && (
                <Button
                  type="button"
                  variant="primary"
                  onClick={() => {
                    setStepIndex(i => i + 1);
                    setPicked(null);
                  }}
                >
                  Sonraki Adıma Geç
                </Button>
              )}
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setStepIndex(0);
                  setPicked(null);
                }}
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Senaryoyu Sıfırla
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
