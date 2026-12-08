import { useMemo, useState } from 'react';
import { conceptEdges, conceptNodes, type Relation } from './concepts';
import { conceptStatus } from './review';
import type { Course, StudyState } from './types';

const relationText: Record<Relation, string> = {
  prerequisite: 'Ön koşul', related: 'İlişkili', applied_in: 'Kullanıldığı konu', part_of: 'Parçası',
};

export function ConceptMap({ courses, course, states, open }: {
  courses: Course[]; course: string; states: Record<string, StudyState>;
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
  const visible = nodes.filter(node => (!selectedCourse || node.course === selectedCourse) && (!unit || node.unit === unit) &&
    (!query || node.module.title.toLocaleLowerCase('tr').includes(query.trim().toLocaleLowerCase('tr'))) &&
    (!status || (progress.get(node.id) ?? 'Başlanmadı') === status));
  const active = byId.get(focus) ?? visible.find(node => conceptEdges.some(edge => edge.from === node.id || edge.to === node.id)) ?? visible[0];
  const neighbors = active ? conceptEdges.filter(edge => edge.from === active.id || edge.to === active.id).map(edge => ({
    edge, incoming: edge.to === active.id, peer: byId.get(edge.from === active.id ? edge.to : edge.from)!,
  })) : [];
  const resetFocus = () => setFocus('');
  return <>
    <h1>Kavram haritası</h1>
    <div className="input-grid">
      <label className="field">Ders<select value={selectedCourse} onChange={event => {
        setSelectedCourse(event.target.value); setUnit(0); resetFocus();
      }}><option value="">Tüm dersler</option>{courses.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label>
      <label className="field">Ünite<select value={unit} onChange={event => { setUnit(Number(event.target.value)); resetFocus(); }}>
        <option value={0}>Tümü</option>{activeCourse?.units?.map(item => <option key={item.n} value={item.n}>{item.n}. {item.title}</option>)}
      </select></label>
      <label className="field">Kavram ara<input type="search" value={query} onChange={event => { setQuery(event.target.value); resetFocus(); }} /></label>
      <label className="field">Çalışma durumu<select value={status} onChange={event => { setStatus(event.target.value); resetFocus(); }}>
        {['', 'Başlanmadı', 'Çalışılıyor', 'Tekrar gerekli', 'Öğrenildi'].map(value => <option key={value} value={value}>{value || 'Tümü'}</option>)}
      </select></label>
    </div>
    {visible.length ? <label className="field">Odak kavram<select value={visible.some(node => node.id === active?.id) ? active?.id : ''}
      onChange={event => setFocus(event.target.value)}>
      {!visible.some(node => node.id === active?.id) && <option value="">Bir kavram seç</option>}
      {visible.map(node => <option value={node.id} key={node.id}>{node.module.title}</option>)}
    </select></label> : <p role="status">Filtreye uyan kavram bulunamadı.</p>}
    {active && <section className="experiment" aria-label="Seçili kavram ve bağlantılar">
      <p className="eyebrow">{active.courseTitle} · Ünite {active.unit} · {progress.get(active.id) ?? 'Başlanmadı'}</p>
      <h2 className="section-heading">{active.module.title}</h2>
      <p className="reading">{active.module.note}</p>
      <p className="source-note">Ünite hedefi: {active.objective}</p>
      <div className="unit-actions">
        <button className="primary" onClick={() => open(active.course, active.module.n, 'learn')}>Örneği aç</button>
        <button className="secondary" onClick={() => open(active.course, active.module.n, 'test')}>Soruyu aç</button>
        <button className="text-action" onClick={() => open(active.course, active.module.n, 'labs')}>Dersin laboratuvarları</button>
      </div>
      <div className="unit-actions">
        <button className="secondary" aria-pressed={list} onClick={() => setList(!list)}>{list ? 'Ağ görünümü' : 'Liste görünümü'}</button>
        {!list && <>
          <button className="secondary" disabled={zoom <= 1} onClick={() => setZoom(zoom - 0.15)}>Uzaklaştır</button>
          <button className="secondary" disabled={zoom >= 1.45} onClick={() => setZoom(zoom + 0.15)}>Yakınlaştır</button>
        </>}
      </div>
      <ul className={list ? 'concept-list' : 'concept-network'} style={list ? undefined : { fontSize: zoom + 'rem' }}>
        {neighbors.map(({ edge, peer, incoming }) => <li key={edge.from + edge.to + edge.type}>
          <span className="source-note">{relationText[edge.type]}{edge.type === 'prerequisite' && (incoming ? ' · önce' : ' · sonra')}</span>
          <button className="secondary" onClick={() => setFocus(peer.id)}>{peer.module.title}</button>
          <p>{edge.reason}</p>
        </li>)}
      </ul>
      {!neighbors.length && <p className="source-note">Bu kavram için ayrı bir konu bağlantısı tanımlanmadı.</p>}
      {active.source && <details className="reveal"><summary>Konu kaynağı</summary><p className="explanation">{active.source}</p></details>}
    </section>}
  </>;
}
