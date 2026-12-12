const ids = new Set([
  'algorithms:6.5',
  'algorithms:1.5',
  'ai:3.2',
  'ai:5.1',
  'ai:5.5',
  'ai:4.3',
  'math:3.2',
  'math:3.4',
  'math:4.4',
  'math:5.2',
  'math:6.5',
  'math:7.5',
  'math:8.3',
  'python:3.2',
  'python:5.1',
  'structures:3.1',
  'structures:6.1',
]);

export const hasConceptVisual = (course: string, module: string) =>
  ids.has(course + ':' + module);

export function studyVisualModuleFor(course: string, module: string): string | null {
  if (course === 'structures' && ['4.2', '4.4', '4.5', '7.3', '7.6', '8.2', '8.5'].includes(module)) {
    return module;
  }
  if (course === 'algorithms' && ['6.1', '6.3', '7.5'].includes(module)) {
    return module === '7.5' ? '7.3' : '4.2';
  }
  return null;
}
