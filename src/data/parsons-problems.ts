export type ParsonsLine = {
  id: string;
  code: string;
  expectedIndent: number; // 0..3
  distractor?: boolean;
  hint?: string;
};

export type ParsonsProblem = {
  id: string;
  courseId: 'python' | 'algorithms';
  courseCode: 'YZE105U' | 'BİL113U';
  unit: number;
  title: string;
  prompt: string;
  solutionOrder: string[]; // ordered non-distractor line IDs
  lines: ParsonsLine[];
};

export type PlacedParsonsLine = {
  id: string;
  indent: number;
};

export type ParsonsValidationResult = {
  passed: boolean;
  hasDistractor: boolean;
  missingCount: number;
  lineResults: Array<{
    id: string;
    orderOk: boolean;
    indentOk: boolean;
    isDistractor: boolean;
  }>;
  feedback: string;
};

export function validateParsons2D(
  problem: ParsonsProblem,
  placed: PlacedParsonsLine[],
): ParsonsValidationResult {
  const lineMap = new Map(problem.lines.map(line => [line.id, line]));
  const lineResults = placed.map((entry, index) => {
    const def = lineMap.get(entry.id);
    const isDistractor = Boolean(def?.distractor);
    const orderOk = !isDistractor && problem.solutionOrder[index] === entry.id;
    const indentOk = !isDistractor && def !== undefined && def.expectedIndent === entry.indent;
    return { id: entry.id, orderOk, indentOk, isDistractor };
  });

  const hasDistractor = lineResults.some(item => item.isDistractor);
  const placedIds = new Set(placed.map(p => p.id));
  const missingCount = problem.solutionOrder.filter(id => !placedIds.has(id)).length;
  const allCorrect =
    !hasDistractor &&
    missingCount === 0 &&
    placed.length === problem.solutionOrder.length &&
    lineResults.every(item => item.orderOk && item.indentOk);

  let feedback = 'Tebrikler! Hem satır sırası hem girinti seviyeleri eksiksiz doğru.';
  if (!allCorrect) {
    if (hasDistractor) {
      feedback = 'Çözüm alanında dikkat dağıtıcı (hatalı) satır bulunuyor. Kırmızı işaretli satırı havuza geri al.';
    } else if (missingCount > 0) {
      feedback = `Çözüm eksik: ${missingCount} gerekli satır hâlâ havuzda bekliyor.`;
    } else if (lineResults.some(item => !item.orderOk)) {
      feedback = 'Satır sırası henüz doğru değil. Mantıksal akışı yukarı/aşağı butonlarıyla düzenle.';
    } else {
      feedback = 'Satır sırası doğru ancak girinti (indent) seviyelerinde hata var. Blok içi satırları sağa/sola kaydır.';
    }
  }

  return {
    passed: allCorrect,
    hasDistractor,
    missingCount,
    lineResults,
    feedback,
  };
}

export const PARSONS_PROBLEMS: ParsonsProblem[] = [
  {
    id: 'py-even-sum',
    courseId: 'python',
    courseCode: 'YZE105U',
    unit: 3,
    title: 'Çift Sayıların Toplamını Hesaplayan Fonksiyon',
    prompt: 'Verilen listedeki yalnızca çift sayıların toplamını döndüren Python fonksiyonunu doğru sıra ve girintiyle kur. Dikkat dağıtıcı satırı kullanma.',
    solutionOrder: ['l1', 'l2', 'l3', 'l4', 'l5', 'l6'],
    lines: [
      { id: 'l1', code: 'def cift_toplam(sayilar):', expectedIndent: 0 },
      { id: 'l2', code: 'toplam = 0', expectedIndent: 1 },
      { id: 'l3', code: 'for s in sayilar:', expectedIndent: 1 },
      { id: 'l4', code: 'if s % 2 == 0:', expectedIndent: 2 },
      { id: 'l5', code: 'toplam += s', expectedIndent: 3 },
      { id: 'l6', code: 'return toplam', expectedIndent: 1 },
      { id: 'd1', code: 'if s % 2 = 0:', expectedIndent: 2, distractor: true, hint: 'Python karşılaştırmada == kullanır, = atama operatörüdür.' },
    ],
  },
  {
    id: 'py-safe-div',
    courseId: 'python',
    courseCode: 'YZE105U',
    unit: 6,
    title: 'Sıfıra Bölme Hata Yönetimi (try / except)',
    prompt: 'Güvenli bölme işlemi yapan ve sıfıra bölmede None döndüren bloğu doğru girintilerle yerleştir.',
    solutionOrder: ['s1', 's2', 's3', 's4', 's5'],
    lines: [
      { id: 's1', code: 'def guvenli_bol(a, b):', expectedIndent: 0 },
      { id: 's2', code: 'try:', expectedIndent: 1 },
      { id: 's3', code: 'return a / b', expectedIndent: 2 },
      { id: 's4', code: 'except ZeroDivisionError:', expectedIndent: 1 },
      { id: 's5', code: 'return None', expectedIndent: 2 },
      { id: 'sd1', code: 'catch ZeroDivisionError:', expectedIndent: 1, distractor: true, hint: 'Python hata yakalamada catch değil except kullanır.' },
    ],
  },
  {
    id: 'alg-binary-search',
    courseId: 'algorithms',
    courseCode: 'BİL113U',
    unit: 6,
    title: 'İkili Arama (Binary Search) Sözde Kodu',
    prompt: 'Sıralı bir dizide O(log n) karmaşıklıkla hedef elemanı bulan İkili Arama algoritmasını doğru blok hiyerarşisiyle kur.',
    solutionOrder: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7'],
    lines: [
      { id: 'b1', code: 'sol ← 0; sag ← n - 1', expectedIndent: 0 },
      { id: 'b2', code: 'WHILE sol <= sag DO', expectedIndent: 0 },
      { id: 'b3', code: 'orta ← (sol + sag) // 2', expectedIndent: 1 },
      { id: 'b4', code: 'IF A[orta] == hedef THEN RETURN orta', expectedIndent: 1 },
      { id: 'b5', code: 'ELSE IF A[orta] < hedef THEN sol ← orta + 1', expectedIndent: 1 },
      { id: 'b6', code: 'ELSE sag ← orta - 1', expectedIndent: 1 },
      { id: 'b7', code: 'RETURN -1', expectedIndent: 0 },
      { id: 'bd1', code: 'ELSE sol ← orta - 1', expectedIndent: 1, distractor: true, hint: 'A[orta] > hedef ise sağ sınır küçültülmelidir.' },
    ],
  },
  {
    id: 'alg-find-max',
    courseId: 'algorithms',
    courseCode: 'BİL113U',
    unit: 4,
    title: 'Dizide En Büyük Elemanı Bulma (O(n))',
    prompt: 'Döngü ve karar yapısını kullanarak dizideki en büyük değeri bulan algoritmayı doğru sıra ve girintiyle oluştur.',
    solutionOrder: ['m1', 'm2', 'm3', 'm4', 'm5'],
    lines: [
      { id: 'm1', code: 'en_buyuk ← A[0]', expectedIndent: 0 },
      { id: 'm2', code: 'FOR i ← 1 TO n - 1 DO', expectedIndent: 0 },
      { id: 'm3', code: 'IF A[i] > en_buyuk THEN', expectedIndent: 1 },
      { id: 'm4', code: 'en_buyuk ← A[i]', expectedIndent: 2 },
      { id: 'm5', code: 'RETURN en_buyuk', expectedIndent: 0 },
      { id: 'md1', code: 'en_buyuk ← 0', expectedIndent: 0, distractor: true, hint: 'Negatif sayılardan oluşan dizide 0 başlangıcı hatalı sonuç verir.' },
    ],
  },
];
