type Input = [label: string, initial: number, min: number, max: number, integer?: boolean];
type Experiment = (a: number, b: number) => string[];
type Lab = {
  id: string; course: string; module: string; title: string; scenario: string;
  inputs: [Input, Input]; task: string; expected: string; run: Experiment;
};

const count = (label: string, initial: number, min = 0, max = 20): Input => [label, initial, min, max, true];
const number = (label: string, initial: number): Input => [label, initial, -1000, 1000];
const items = (n: number, fn: (n: number) => string) => Array.from({ length: n }, (_, i) => fn(i + 1));
const row = (xs: number[]) => xs.join(', ');
const lab = (course: string, module: string, title: string, scenario: string, inputs: [Input, Input],
  task: string, expected: string, run: Experiment): Lab =>
  ({ id: course + ':' + module, course, module, title, scenario, inputs, task, expected, run });

export const labs: Lab[] = [
  lab('python', '3.2', 'Döngü ve birikimli toplam', 'Kasadaki fişler sırayla toplanır.',
    [count('Son sayı', 5, 1), count('Başlangıç toplamı', 0)], 'Son sayı 3, başlangıç 0 iken toplam kaçtır?', '6',
    (n, start) => {
      let total = start;
      const steps = items(n, i => i + ' ekle → ' + (total += i));
      return [...steps, 'Toplam: ' + total];
    }),
  lab('python', '3.1', 'Koşul ve karşılaştırma', 'Bir puanın eşiği geçip geçmediğini denetle.',
    [count('Puan', 55, 0, 100), count('Eşik', 50, 0, 100)], 'Puan ve eşik 50 ise koşul doğru mu?', 'evet',
    (a, b) => [a + ' ≥ ' + b, 'Koşul: ' + (a >= b ? 'doğru' : 'yanlış'), a >= b ? 'Geçti' : 'Tekrar çalış']),
  lab('python', '2.8', 'Dilimleme', 'Bir sözcüğün istediğin bölümünü ayır.',
    [count('Başlangıç indisi', 1, 0, 6), count('Bitiş indisi', 4, 0, 6)], 'AKADEM sözcüğünün 0:3 dilimi nedir?', 'AKA',
    (a, b) => ['Metin: AKADEM', 'Bitiş indisi sonuçta yer almaz.', 'Dilim: ' + ('AKADEM'.slice(a, b) || '(boş)')]),
  lab('python', '4.2', 'Fonksiyon ve dönüş değeri', 'Fiyatı miktarla çarparak fatura tutarını bul.',
    [number('Birim fiyat', 12), count('Miktar', 3)], 'Birim fiyat 4 ve miktar 5 için dönüş değeri nedir?', '20',
    (a, b) => ['tutar(fiyat, adet)', 'Parametreler: ' + a + ', ' + b, 'Dönüş değeri: ' + a * b]),
  lab('python', '3.4', 'Hata izleme', 'Bölme işleminin girdilerini ve hata dalını incele.',
    [number('Bölünen', 8), number('Bölen', 2)], 'Bölen 0 ise Python hangi hatayı üretir?', 'ZeroDivisionError',
    (a, b) => ['Girdi: ' + a + ' / ' + b, b === 0 ? 'Hata: ZeroDivisionError' : 'Sonuç: ' + a / b]),

  lab('algorithms', '6.5', 'Doğrusal ve ikili arama', 'Numaralı kitap rafında bir kitabı iki yöntemle ara.',
    [count('Raf boyutu', 12, 1), count('Aranan numara', 8, 1, 30)], 'Raf 1–5. Hedef 4 ise orta elemanla ilk karşılaştırma kaçtır?', '3',
    (size, target) => {
      const steps = items(Math.min(size, target), i => 'Doğrusal karşılaştırma: ' + i);
      let low = 1, high = size, comparisons = 0;
      while (low <= high) {
        const middle = Math.floor((low + high) / 2);
        steps.push('İkili karşılaştırma: ' + middle);
        comparisons++;
        if (middle === target) break;
        if (middle < target) low = middle + 1;
        else high = middle - 1;
      }
      return [...steps, 'Karşılaştırma sayıları: ' + Math.min(size, target) + ' ve ' + comparisons,
        target <= size ? 'Bulundu' : 'Bulunamadı'];
    }),
  lab('algorithms', '6.1', 'Kabarcık, seçmeli ve eklemeli sıralama', 'Ters sıradaki kutuları yer değiştirerek sırala.',
    [count('Kutu sayısı', 5, 2, 12), count('Yöntem (1 kabarcık, 2 seçmeli, 3 eklemeli)', 1, 1, 3)],
    'Üç kutu küçükten büyüğe sıralandığında ilk değer nedir?', '1',
    (n, method) => {
      const values = Array.from({ length: n }, (_, i) => n - i);
      const steps = ['Başlangıç: ' + row(values)];
      let comparisons = 0;
      for (let i = 0; i < n - 1; i++) {
        if (method === 1) {
          for (let j = 0; j < n - i - 1; j++) {
            comparisons++;
            if (values[j] > values[j + 1]) [values[j], values[j + 1]] = [values[j + 1], values[j]];
          }
        } else if (method === 2) {
          let smallest = i;
          for (let j = i + 1; j < n; j++) {
            comparisons++;
            if (values[j] < values[smallest]) smallest = j;
          }
          [values[i], values[smallest]] = [values[smallest], values[i]];
        } else {
          const next = values[i + 1];
          let j = i;
          while (j >= 0) {
            comparisons++;
            if (values[j] <= next) break;
            values[j + 1] = values[j--];
          }
          values[j + 1] = next;
        }
        steps.push('Geçiş ' + (i + 1) + ': ' + row(values));
      }
      return [...steps, 'Karşılaştırma: ' + comparisons];
    }),
  lab('algorithms', '3.4', 'Akış şeması ve sözde kod', 'Stok azaldığında sipariş verilip verilmeyeceğini izle.',
    [count('Stok', 8), count('Alt sınır', 10)], 'Stok 8 ve alt sınır 10 ise hangi işlem yapılır?', 'sipariş',
    (a, b) => ['Başla → stoku oku', 'Karar: ' + a + ' < ' + b + ' → ' + (a < b ? 'evet' : 'hayır'),
      a < b ? 'İşlem: sipariş ver → bitir' : 'İşlem: bekle → bitir']),
  lab('algorithms', '5.3', 'İşlem sayısı ve büyüme', 'Bir listedeki iç içe döngülerin iş yükünü karşılaştır.',
    [count('İlk boyut', 4, 1), count('İkinci boyut', 8, 1)], 'n=8 için çift döngüde kaç gövde çalışır?', '64',
    (a, b) => ['n=' + a + ': doğrusal ' + a + ', karesel ' + a ** 2,
      'n=' + b + ': doğrusal ' + b + ', karesel ' + b ** 2, 'Büyüme sınıfları: O(n) ve O(n²)']),

  lab('structures', '3.1', 'Yığın ve kuyruk', 'Dosya yığını ile müşteri kuyruğundan bir eleman çıkar.',
    [count('Eleman sayısı', 4, 1), count('Çıkarma sayısı', 2)], 'Dört elemanlı yığından ilk hangi değer çıkar?', '4',
    (n, remove) => {
      const queue = Array.from({ length: n }, (_, i) => i + 1), stack = queue.slice();
      return ['Başlangıç: ' + row(queue), ...items(Math.min(n, remove), i =>
        i + '. çıkarma → yığın: ' + stack.pop() + ', kuyruk: ' + queue.shift()), 'Kalan yığın: ' + (row(stack) || 'boş'),
      'Kalan kuyruk: ' + (row(queue) || 'boş')];
    }),
  lab('structures', '6.1', 'Bağlantılı listeye ekleme', 'Bir istasyonu güzergâhta seçtiğin duraktan sonra ekle.',
    [count('Mevcut durak indisi', 1, 0, 3), count('Yeni değer', 9)], 'Başlangıç 10→20→30→40. Yeni değer 9, indis 1 ise önceki değer nedir?', '20',
    (i, value) => {
      const list = [10, 20, 30, 40];
      const before = list[i], after = list[i + 1];
      list.splice(i + 1, 0, value);
      return ['Bulunan düğüm: ' + before, 'Yeni düğümün sonraki değeri: ' + (after ?? 'yok'),
        'Yeni sıra: ' + list.join(' → ')];
    }),
  lab('structures', '7.3', 'İkili arama ağacı', 'Arşiv kodunu daha küçük ya da daha büyük dala yönlendir.',
    [count('Aranan kod', 5, 0, 14), count('Kök değeri', 6, 2, 12)], 'Kök 6, aranan 4: ilk yön nedir?', 'sol',
    (target, root) => {
      const steps = ['Kök: ' + root];
      if (target === root) return [...steps, 'Bulundu'];
      const child = target < root ? root - 2 : root + 2;
      return [...steps, (target < root ? 'Sol: ' : 'Sağ: ') + child, child === target ? 'Bulundu' : 'Yaprakta bulunamadı'];
    }),
  lab('structures', '8.2', 'Grafı BFS ve DFS ile dolaş', 'Bağlantılı durakları farklı sırayla ziyaret et.',
    [count('Başlangıç düğümü', 1, 1, 5), count('Yöntem (1 BFS, 2 DFS)', 1, 1, 2)],
    '1’den başlanırsa BFS’de 1’den sonra ziyaret edilen düğüm nedir?', '2',
    (start, method) => {
      const graph = [[2, 3], [1, 4], [1, 5], [2], [3]];
      const frontier = [start], visited = new Set<number>(), steps = [];
      while (frontier.length) {
        const current = (method === 1 ? frontier.shift() : frontier.pop())!;
        if (visited.has(current)) continue;
        visited.add(current);
        const neighbors = graph[current - 1].filter(n => !visited.has(n));
        frontier.push(...(method === 1 ? neighbors : neighbors.reverse()));
        steps.push('Ziyaret: ' + current + ' | Bekleyen: ' + row(frontier));
      }
      return [...steps, 'Sıra: ' + row([...visited])];
    }),

  lab('math', '3.3', 'Doğrusal fonksiyon', 'Sabit açılış ücretine kilometre başı ücret ekle.',
    [number('Eğim', 2), number('Sabit terim', 1)], 'f(x)=2x+1 için f(3) nedir?', '7',
    (a, b) => ['f(x) = ' + a + 'x + (' + b + ')', ...[-2, -1, 0, 1, 2, 3].map(x => 'x=' + x + ' → y=' + (a * x + b))]),
  lab('math', '3.2', 'Fonksiyon bileşkesi ve ters', 'Dönüşümün iki işlemini sırayla uygula ve sonucu geri çevir.',
    [number('Girdi', 4), number('Ölçek', 3)], 'Ölçek 3 iken 4’e önce ölçek, sonra 2 ekleme uygula. Sonuç kaçtır?', '14',
    (x, scale) => {
      const output = x * scale + 2;
      return ['g(x) = ' + x * scale, 'f(g(x)) = ' + output,
        scale === 0 ? 'Sabit fonksiyonun tersi yok.' : 'Ters dönüşüm: (' + output + ' − 2) / ' + scale + ' = ' + x];
    }),
  lab('math', '3.4', 'Logaritma ve tanım kümesi', 'Bir kuvvetin üssünü logaritma ile geri bul.',
    [number('Taban', 2), number('Girdi', 8)], '2 tabanında 8’in logaritması kaçtır?', '3',
    (base, x) => {
      if (base <= 0 || base === 1 || x <= 0) throw new Error('Taban pozitif ve 1’den farklı, girdi pozitif olmalı.');
      return ['log(' + x + ') / log(' + base + ')', 'Sonuç: ' + Number((Math.log(x) / Math.log(base)).toFixed(6))];
    }),
  lab('math', '4.4', 'Vektörlerin iç çarpımı', 'Bir yöndeki hareketin vektör bileşenlerini karşılaştır.',
    [number('İlk bileşen', 2), number('İkinci bileşen', 3)], '(2, 3) · (1, 2) sonucu nedir?', '8',
    (a, b) => ['A = (' + a + ', ' + b + '), B = (1, 2)', 'Bileşen çarpımları: ' + a + ' ve ' + 2 * b, 'İç çarpım: ' + (a + 2 * b)]),
  lab('math', '5.2', 'Matris ve vektör çarpımı', 'Bir dönüşümün iki koordinatı nasıl değiştirdiğini gör.',
    [number('x', 2), number('y', 3)], 'Başlangıç (2, 3). İlk çıktı koordinatı kaçtır?', '7',
    (a, b) => ['Ek çalışma · resmî üniteyle karşılaştırılmadı.', '2×2 matris: [2, 1; 0, 3]',
      'İlk satır · vektör: ' + (2 * a + b), 'İkinci satır · vektör: ' + 3 * b]),
  lab('math', '6.4', 'Tohumlu yazı tura deneyi', 'Örneklem büyüdükçe gözlenen oranı karşılaştır.',
    [count('Atış sayısı', 8, 1, 300), count('Tohum', 7, 0, 65535)], 'Yazı 3, toplam 12 ise yüzde kaçtır?', '25',
    (n, seed) => {
      let state = seed, heads = 0;
      const steps = items(n, i => {
        state = (Math.imul(1664525, state) + 1013904223) >>> 0;
        const head = state >= 2 ** 31;
        if (head) heads++;
        return i + '. atış: ' + (head ? 'yazı' : 'tura');
      });
      return ['Ek çalışma · resmî üniteyle karşılaştırılmadı.', ...steps, 'Yazı: ' + heads + '/' + n];
    }),

  lab('ai', '3.4', 'Özellik ve etiket', 'Bir meyve gözleminin ölçümünü hedef sınıftan ayır.',
    [count('Ağırlık (gram)', 170, 1, 900), count('Gözlenen sınıf (1 elma, 2 armut)', 1, 1, 2)], 'Ağırlık hangi veri türüdür?', 'nicel',
    (mass, label) => ['Özellik · nicel: ' + mass + ' g', 'Etiket · nitel: ' + (label === 1 ? 'elma' : 'armut')]),
  lab('ai', '5.1', 'k-NN sınıflandırma', 'Bir ölçümü yakın etiketli örneklere göre sınıflandır.',
    [number('Yeni ölçüm', 4), count('Komşu sayısı', 3, 1, 5)], 'Ölçüm 1 ve k=1 ise sınıf hangisidir?', 'A',
    (x, k) => {
      const points = [1, 2, 4, 7, 8].map((value, i) => ({ value, label: i < 2 ? 'A' : 'B', distance: Math.abs(x - value) }));
      const nearest = points.sort((a, b) => a.distance - b.distance).slice(0, k);
      const votes = nearest.filter(p => p.label === 'A').length;
      return [...nearest.map(p => p.value + ' (' + p.label + '), uzaklık ' + p.distance),
        'Sınıf: ' + (votes * 2 === k ? 'berabere' : votes * 2 > k ? 'A' : 'B')];
    }),
  lab('ai', '5.2', 'k-means kümeleme', 'Etiketlenmemiş ziyaret sürelerini iki gruba ayır.',
    [number('İlk merkez', 1), number('İkinci merkez', 8)], '1 ve 3 sayılarının küme merkezi kaçtır?', '2',
    (a, b) => {
      if (a === b) throw new Error('İki merkez farklı olmalı.');
      const steps: string[] = [];
      const points = [1, 3, 4, 8, 9];
      steps.push('Başlangıç merkezleri: ' + row([a, b]));
      for (let i = 0; i < 8; i++) {
        const left = points.filter(x => Math.abs(a - x) <= Math.abs(b - x));
        const right = points.filter(x => !left.includes(x));
        const update = (xs: number[], fallback: number) => xs.length ? xs.reduce((total, x) => total + x, 0) / xs.length : fallback;
        const nextA = update(left, a), nextB = update(right, b);
        steps.push('A: [' + row(left) + '], B: [' + row(right) + '] → merkezler ' + row([nextA, nextB]));
        if (a === nextA && b === nextB) break;
        a = nextA; b = nextB;
      }
      return steps;
    }),
  lab('ai', '4.2', 'Eğitim/test ayrımı ve doğruluk', 'Değerlendirme için ayrılan kayıtların doğruluğunu hesapla.',
    [count('Test kaydı', 4, 1, 10), count('Doğru tahmin', 3, 0, 10)], 'Dört test kaydında üç doğru tahmin yüzde kaçtır?', '75',
    (test, correct) => {
      if (correct > test) throw new Error('Doğru tahmin test kaydından fazla olamaz.');
      return ['Sentetik kayıt sayısı: 10', 'Eğitim: ' + (10 - test) + ', test: ' + test,
        'Hata: ' + (test - correct), 'Doğruluk: %' + Number((100 * correct / test).toFixed(2))];
    }),
];

export function simulate(lab: Lab, raw: string[]) {
  const values = lab.inputs.map(([label, , min, max, integer], index) => {
    const value = Number(raw[index].replace(',', '.'));
    if (!raw[index].trim() || !Number.isFinite(value) || value < min || value > max || (integer && !Number.isInteger(value))) {
      throw new Error(label + ': ' + min + ' ile ' + max + ' arasında ' + (integer ? 'bir tam sayı' : 'bir sayı') + ' gir.');
    }
    return value;
  });
  return lab.run(values[0], values[1]);
}
