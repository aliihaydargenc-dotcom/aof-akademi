import { conceptId } from './progress';
import type { Course } from './types';

export type Relation = 'prerequisite' | 'related' | 'applied_in' | 'part_of';
export type Edge = { from: string; to: string; type: Relation; reason: string };

const relations: [string, string, Relation, string][] = [
  ['python:2.1', 'python:3.1', 'prerequisite', 'Koşul örneklerinde karşılaştırılan değerler değişkenlere bağlanır.'],
  ['python:3.1', 'python:3.2', 'prerequisite', 'while koşulunun nasıl değerlendirildiğini bilmek döngüyü izlemeyi sağlar.'],
  ['python:3.2', 'python:3.6', 'prerequisite', 'range ve enumerate döngüde kullanılmak üzere öğe üretir.'],
  ['python:4.1', 'python:4.2', 'prerequisite', 'Parametre ve dönüş değeri bir fonksiyon çağrısında anlam kazanır.'],
  ['python:5.1', 'python:5.5', 'prerequisite', 'Liste metotları ve kopyalama, listeyi tanıdıktan sonra çalışılır.'],
  ['python:7.1', 'python:8.1', 'prerequisite', 'Kalıtım iki sınıf arasındaki ilişkiyi tanımlar.'],
  ['python:3.2', 'algorithms:4.3', 'applied_in', 'Python döngüsündeki sayaç algoritmanın sözde kodunda izlenebilir.'],
  ['python:3.4', 'algorithms:3.5', 'related', 'İki içerik de değişkenlerin adım adım izlenmesini kullanır.'],
  ['python:5.1', 'structures:2.1', 'related', 'Programlama dilindeki liste yapısı soyut liste işlemlerini örnekler.'],
  ['algorithms:2.4', 'structures:3.1', 'related', 'Yığın soyut veri tipi C# yığın işlemlerinde somutlaşır.'],
  ['algorithms:2.4', 'structures:3.2', 'related', 'FIFO özelliği kuyruk koleksiyonu üzerinde gözlenir.'],
  ['algorithms:3.3', 'algorithms:3.4', 'related', 'Sözde kod ve akış şeması aynı algoritmanın ayrı temsilleridir.'],
  ['algorithms:4.3', 'algorithms:5.1', 'applied_in', 'İşlem modelinde döngü gövdesinin kaç kez çalıştığı sayılır.'],
  ['algorithms:5.1', 'algorithms:5.3', 'prerequisite', 'Büyüme üst sınırı iş sayısı tanımlandıktan sonra yorumlanır.'],
  ['algorithms:6.1', 'structures:4.4', 'related', 'Aynı üç sıralama algoritması veri yapıları dersinde adım adım izlenir.'],
  ['algorithms:6.5', 'structures:5.2', 'related', 'Sıralı veride bölerek arama iki derste de incelenir.'],
  ['structures:7.1', 'structures:7.2', 'prerequisite', 'İkili ağaçlar ağaçların iki çocukla sınırlı biçimidir.'],
  ['structures:7.2', 'structures:7.3', 'prerequisite', 'BST, ikili ağaç yapısına anahtar sırası kuralı ekler.'],
  ['structures:8.1', 'structures:8.2', 'prerequisite', 'BFS ve DFS düğüm ve komşuluk tanımlarını kullanır.'],
  ['structures:3.2', 'structures:8.2', 'applied_in', 'BFS bekleyen düğümleri sırayla işlemek için kuyruk kullanır.'],
  ['math:3.1', 'math:3.2', 'prerequisite', 'Bileşke ve ters tanımları fonksiyonun tanım ve görüntü kümesine dayanır.'],
  ['math:3.1', 'math:3.4', 'prerequisite', 'Logaritmada tanım kümesi hangi girdilerin hesaplanabildiğini belirler.'],
  ['math:4.1', 'math:4.4', 'prerequisite', 'İç çarpım eş boyutlu vektörlerin bileşenleriyle hesaplanır.'],
  ['math:4.4', 'ai:5.1', 'applied_in', 'Komşuluk temelli sınıflandırmada vektör uzaklığı benzerlik ölçüsü olabilir.'],
  ['math:5.2', 'ai:5.2', 'applied_in', 'Bir sinir ağı katmanı ağırlıklı toplamları matris işlemleriyle ifade edebilir.'],
  ['math:7.3', 'math:7.5', 'prerequisite', 'Gradyan kayıp fonksiyonunun türevlerinden oluşur.'],
  ['math:7.5', 'ai:5.2', 'applied_in', 'Gradyan inişi bazı sinir ağlarının ağırlık güncellemesinde kullanılır.'],
  ['ai:3.4', 'ai:4.2', 'prerequisite', 'Ön işlemede nitel ve nicel özellikler farklı biçimlerde dönüştürülür.'],
  ['ai:4.2', 'ai:5.1', 'prerequisite', 'Model değerlendirmesi eğitim ve test verisinin ayrılmasına dayanır.'],
  ['ai:4.3', 'ai:6.5', 'related', 'Temsili olmayan model çıktısına aşırı güven, hataları görünmez kılabilir.'],
];

export const conceptEdges: Edge[] = relations.map(([from, to, type, reason]) => ({ from, to, type, reason }));

export function conceptNodes(courses: Course[]) {
  return courses.flatMap(course => (course.units ?? []).flatMap(unit => unit.modules.map(module => ({
    id: conceptId(course.id, module.n), course: course.id, courseTitle: course.title,
    unit: unit.n, unitTitle: unit.title, module, objective: unit.goal, source: course.source,
  }))));
}

export function validateConcepts(courses: Course[]) {
  const ids = new Set(conceptNodes(courses).map(node => node.id));
  const seen = new Set<string>();
  const links = new Map<string, string[]>();
  for (const edge of conceptEdges) {
    const key = [edge.from, edge.to, edge.type].join('/');
    if (!ids.has(edge.from) || !ids.has(edge.to) || edge.from === edge.to || seen.has(key)) return false;
    seen.add(key);
    if (edge.type === 'prerequisite') links.set(edge.from, [...links.get(edge.from) ?? [], edge.to]);
  }
  const active = new Set<string>(), visited = new Set<string>();
  function visit(node: string): boolean {
    if (active.has(node)) return false;
    if (visited.has(node)) return true;
    active.add(node);
    if (!(links.get(node) ?? []).every(visit)) return false;
    active.delete(node);
    visited.add(node);
    return true;
  }
  return [...ids].every(visit);
}
