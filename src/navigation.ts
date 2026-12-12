import type { Course, Route, View } from './types';

const views: View[] = [
  'home', 'unit', 'learn', 'test', 'notes', 'wrong', 'flags', 'exam', 'examIntro',
  'examPractice', 'result', 'source', 'analysis', 'labs', 'review', 'practice',
  'duo', 'map', 'settings', 'feynman', 'parsons', 'flowlab', 'mathlab', 'pylab',
];
const unitViews = new Set<View>(['unit', 'learn', 'test', 'notes']);
const home: Route = { view: 'home', unit: 0, index: 0, dir: 1 };

export function readLocation(search: string, courses: Course[]) {
  const params = new URLSearchParams(search);
  const course = courses.find(item => item.id === params.get('ders')) ?? courses[0];
  const view = views.find(value => value === params.get('ekran'));
  const unit = Number(params.get('unite'));
  const index = Number(params.get('sayfa'));
  if (!view || (unitViews.has(view) && (!Number.isInteger(unit) || unit < 1 || (course.units ? !course.units.some(item => item.n === unit) : unit > 8)))) {
    return { course: course.id, route: home };
  }
  return {
    course: course.id,
    route: {
      view,
      ...(params.get('konu') ? { module: params.get('konu')! } : {}),
      unit: unitViews.has(view) ? unit : 0,
      index: Number.isSafeInteger(index) && index >= 0 ? index : 0,
      dir: 1,
    },
  };
}

export function studyLocation(course: string, route: Route) {
  if (course === 'python' && route.view === 'home') return '/';
  const params = new URLSearchParams({ ders: course });
  if (route.view !== 'home') params.set('ekran', route.view);
  if (route.unit) params.set('unite', String(route.unit));
  if (route.module) params.set('konu', route.module);
  if (route.index) params.set('sayfa', String(route.index));
  return '/?' + params;
}
