import { useEffect, useMemo, useState } from 'react';
import { catalog } from './data/catalog';
import type { Course } from './types';

const requests = new Map<string, Promise<Course>>();
function requestCourse(id: string) {
  const existing = requests.get(id);
  if (existing) return existing;
  const next = fetch('/content/' + id).then(response => {
    if (!response.ok) throw new Error('Ders içeriği alınamadı.');
    return response.json() as Promise<Course>;
  }).catch(error => {
    requests.delete(id);
    throw error;
  });
  requests.set(id, next);
  return next;
}

export function useCourses(id: string, loadAll: boolean) {
  const [loaded, setLoaded] = useState<Record<string, Course>>({});
  const [failed, setFailed] = useState('');
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let active = true;
    const required = loadAll ? [id, ...catalog.map(item => item.id).filter(key => key !== id)] : [id];
    for (const key of required) {
      requestCourse(key).then(course => {
        if (!active) return;
        setLoaded(previous => previous[key] ? previous : { ...previous, [key]: course });
        setFailed(previous => previous === key ? '' : previous);
      }).catch(() => { if (active && key === id) setFailed(key); });
    }
    return () => { active = false; };
  }, [id, loadAll, retry]);
  const courses = useMemo(() => catalog.map(course => loaded[course.id] ?? course), [loaded]);
  return { courses, failed: failed === id, reload: () => { setFailed(''); setRetry(value => value + 1); } };
}
