'use client';
import { useMemo, useState } from 'react';
import { conceptEdges, conceptNodes, type Relation } from './concepts';
import { conceptStatus } from './review';
import type { Course, StudyState } from './types';

const relationText: Record<Relation, string> = {
  prerequisite: 'Ön koşul',
  related: 'İlişkili',
  applied_in: 'Kullanıldığı konu',
  part_of: 'Parçası',
};

function statusColor(st: string) {
  if (st === 'Öğrenildi') return 'var(--good)';
  if (st === 'Tekrar gerekli') return 'var(--bad)';
  if (st === 'Çalışılıyor') return 'var(--warm, #d97706)';
  return 'var(--muted)';
}

function shortLabel(text: string, max = 22) {
  return text.length > max ? text.slice(0, max - 1) + '…' : text;
}

export function ConceptMap({
  courses,
  course,
  states,
  open,
}: {
  courses: Course[];
  course: string;
  states: Record<string, StudyState>;
  open: (course: string, module: string, view: 'learn' | 'test' | 'labs') => void;
}) {
  const nodes = useMemo(() => conceptNodes(courses), [courses]);
  const byId = useMemo(() => new Map(nodes.map(node => [node.id, node])), [nodes]);
  const [selectedCourse, setSelectedCourse] = useState(course);
  const [unit, setUnit] = useState(0);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('');
  const [focus, setFocus] = useState('');
  const [zoom, setZoom] = useState(1);
  const [list, setList] = useState(false);
  const [now] = useState(Date.now);

  const progress = useMemo(() => {
    const values = new Map<string, NonNullable<StudyState['events']>>();
    for (const state of Object.values(states)) {
      for (const event of state.events ?? []) {
        const past = values.get(event.concept) ?? [];
        past.push(event);
        values.set(event.concept, past);
      }
    }
    return new Map([...values].map(([id, events]) => [id, conceptStatus(events, now)]));
  }, [states, now]);

  const activeCourse = courses.find(item => item.id === selectedCourse);
  const visible = nodes.filter(
    node =>
      (!selectedCourse || node.course === selectedCourse) &&
      (!unit || node.unit === unit) &&
      (!query || node.module.title.toLocaleLowerCase('tr').includes(query.trim().toLocaleLowerCase('tr'))) &&
      (!status || (progress.get(node.id) ?? 'Başlanmadı') === status),
  );

  const active =
    byId.get(focus) ??
    visible.find(node => conceptEdges.some(edge => edge.from === node.id || edge.to === node.id)) ??
    visible[0];

  const neighbors = active
    ? conceptEdges
        .filter(edge => edge.from === active.id || edge.to === active.id)
        .map(edge => ({
          edge,
          incoming: edge.to === active.id,
          peer: byId.get(edge.from === active.id ? edge.to : edge.from)!,
        }))
        .filter(item => !!item.peer)
    : [];

  const resetFocus = () => setFocus('');
  const cx = 360;
  const cy = 205;
  const rx = 245;
  const ry = 148;

  return (
    <>
      <h1>Kavram haritası</h1>
      <div className="input-grid">
        <label className="field">
          Ders
          <select
            value={selectedCourse}
            onChange={event => {
              setSelectedCourse(event.target.value);
              setUnit(0);
              resetFocus();
            }}
          >
            <option value="">Tüm dersler</option>
            {courses.map(item => (
              <option key={item.id} value={item.id}>{item.title}</option>
            ))}
          </select>
        </label>
        <label className="field">
          Ünite
          <select
            value={unit}
            onChange={event => {
              setUnit(Number(event.target.value));
              resetFocus();
            }}
          >
            <option value={0}>Tümü</option>
            {activeCourse?.units?.map(item => (
              <option key={item.n} value={item.n}>{item.n}. {item.title}</option>
            ))}
          </select>
        </label>
        <label className="field">
          Kavram ara
          <input
            type="search"
            placeholder="Örn: Matris, BFS, Döngü..."
            value={query}
            onChange={event => {
              setQuery(event.target.value);
              resetFocus();
            }}
          />
        </label>
        <label className="field">
          Çalışma durumu
          <select
            value={status}
            onChange={event => {
              setStatus(event.target.value);
              resetFocus();
            }}
          >
            {['', 'Başlanmadı', 'Çalışılıyor', 'Tekrar gerekli', 'Öğrenildi'].map(value => (
              <option key={value} value={value}>{value || 'Tümü'}</option>
            ))}
          </select>
        </label>
      </div>

      {visible.length ? (
        <label className="field">
          Odak kavram ({visible.length} konu)
          <select
            value={visible.some(node => node.id === active?.id) ? active?.id : ''}
            onChange={event => setFocus(event.target.value)}
          >
            {!visible.some(node => node.id === active?.id) && <option value="">Bir kavram seç</option>}
            {visible.map(node => (
              <option value={node.id} key={node.id}>
                {node.module.n} · {node.module.title}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <p role="status">Filtreye uyan kavram bulunamadı.</p>
      )}

      {active && (
        <section className="experiment" aria-label="Seçili kavram ve bağlantılar">
          <p className="eyebrow">
            {active.courseTitle} · Ünite {active.unit} · {progress.get(active.id) ?? 'Başlanmadı'}
          </p>
          <h2 className="section-heading">{active.module.title}</h2>
          <p className="reading">{active.module.note}</p>
          <p className="source-note">Ünite hedefi: {active.objective}</p>

          <div className="unit-actions">
            <button className="primary" onClick={() => open(active.course, active.module.n, 'learn')}>
              Konuyu / Örneği aç
            </button>
            <button className="secondary" onClick={() => open(active.course, active.module.n, 'test')}>
              Soruyu aç
            </button>
            <button className="text-action" onClick={() => open(active.course, active.module.n, 'labs')}>
              Dersin laboratuvarları
            </button>
          </div>

          <div className="concept-toolbar">
            <div className="unit-actions">
              <button className="secondary" aria-pressed={list} onClick={() => setList(!list)}>
                {list ? 'Görsel ağ görünümü' : 'Liste görünümü'}
              </button>
              {!list && (
                <>
                  <button className="secondary" disabled={zoom <= 0.85} onClick={() => setZoom(z => Math.max(0.85, Number((z - 0.15).toFixed(2))))}>
                    Uzaklaştır
                  </button>
                  <button className="secondary" disabled={zoom >= 1.45} onClick={() => setZoom(z => Math.min(1.45, Number((z + 0.15).toFixed(2))))}>
                    Yakınlaştır
                  </button>
                </>
              )}
            </div>
            <div className="concept-legend" aria-label="Durum renkleri">
              <span><i style={{ background: 'var(--good)' }} /> Öğrenildi</span>
              <span><i style={{ background: 'var(--warm, #d97706)' }} /> Çalışılıyor</span>
              <span><i style={{ background: 'var(--bad)' }} /> Tekrar gerekli</span>
              <span><i style={{ background: 'var(--muted)' }} /> Başlanmadı</span>
            </div>
          </div>

          {!list ? (
            <div className="concept-svg-scroll">
              <svg
                viewBox="0 0 720 410"
                className="concept-svg-graph"
                style={{ width: `${Math.round(zoom * 100)}%`, minWidth: 520 }}
                role="img"
                aria-label={`${active.module.title} etkileşimli kavram ağı`}
              >
                <defs>
                  <marker id="cm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                  </marker>
                </defs>

                {neighbors.map(({ edge, peer, incoming }, idx) => {
                  const angle = (idx / Math.max(1, neighbors.length)) * Math.PI * 2 - Math.PI / 2;
                  const nx = cx + Math.cos(angle) * rx;
                  const ny = cy + Math.sin(angle) * ry;
                  const mx = (cx + nx) / 2;
                  const my = (cy + ny) / 2;
                  const peerStatus = progress.get(peer.id) ?? 'Başlanmadı';
                  const crossCourse = peer.course !== active.course;
                  return (
                    <g key={edge.from + edge.to + edge.type}>
                      <line
                        x1={incoming ? nx : cx}
                        y1={incoming ? ny : cy}
                        x2={incoming ? cx : nx}
                        y2={incoming ? cy : ny}
                        stroke={crossCourse ? 'var(--warm, #d97706)' : 'var(--accent)'}
                        strokeWidth={crossCourse ? 2.2 : 1.7}
                        strokeDasharray={crossCourse ? '5,4' : undefined}
                        markerEnd="url(#cm-arrow)"
                        opacity="0.72"
                      />
                      <rect x={mx - 42} y={my - 10} width="84" height="19" rx="9" fill="var(--paper)" stroke="var(--line)" />
                      <text x={mx} y={my + 3} textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--muted)">
                        {relationText[edge.type]}
                      </text>
                      <g
                        role="button"
                        tabIndex={0}
                        aria-label={`${peer.module.title} (${peerStatus}) odakla`}
                        style={{ cursor: 'pointer' }}
                        onClick={() => setFocus(peer.id)}
                        onKeyDown={e => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setFocus(peer.id);
                          }
                        }}
                      >
                        <rect
                          x={nx - 84}
                          y={ny - 26}
                          width="168"
                          height="52"
                          rx="10"
                          fill="var(--surface)"
                          stroke={statusColor(peerStatus)}
                          strokeWidth="2.2"
                        />
                        <text x={nx} y={ny - 6} textAnchor="middle" fontSize="10" fontWeight="650" fill={statusColor(peerStatus)}>
                          {crossCourse ? `${peer.courseTitle.split(' ')[0]} · ` : ''}{peer.module.n} · {peerStatus}
                        </text>
                        <text x={nx} y={ny + 13} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink)">
                          {shortLabel(peer.module.title, 22)}
                        </text>
                      </g>
                    </g>
                  );
                })}

                <g>
                  <rect
                    x={cx - 96}
                    y={cy - 34}
                    width="192"
                    height="68"
                    rx="14"
                    fill="var(--wash)"
                    stroke={statusColor(progress.get(active.id) ?? 'Başlanmadı')}
                    strokeWidth="3"
                  />
                  <text x={cx} y={cy - 10} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
                    ODAK · {active.module.n}
                  </text>
                  <text x={cx} y={cy + 10} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink)">
                    {shortLabel(active.module.title, 24)}
                  </text>
                  <text x={cx} y={cy + 25} textAnchor="middle" fontSize="10" fill="var(--muted)">
                    {progress.get(active.id) ?? 'Başlanmadı'}
                  </text>
                </g>
              </svg>
            </div>
          ) : (
            <ul className="concept-list">
              {neighbors.map(({ edge, peer, incoming }) => (
                <li key={edge.from + edge.to + edge.type}>
                  <span className="source-note">
                    {relationText[edge.type]}
                    {edge.type === 'prerequisite' && (incoming ? ' · önce' : ' · sonra')}
                    {peer.course !== active.course ? ` · Dersler arası (${peer.courseTitle})` : ''}
                  </span>
                  <button className="secondary" onClick={() => setFocus(peer.id)}>
                    {peer.module.n} · {peer.module.title}
                  </button>
                  <p>{edge.reason}</p>
                </li>
              ))}
            </ul>
          )}

          {!neighbors.length && (
            <p className="source-note">Bu kavram için ayrı bir konu bağlantısı tanımlanmadı.</p>
          )}
          {active.source && (
            <details className="reveal">
              <summary>Konu kaynağı</summary>
              <p className="explanation">{active.source}</p>
            </details>
          )}
        </section>
      )}
    </>
  );
}
