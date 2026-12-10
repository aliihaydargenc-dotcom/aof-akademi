'use client';
import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SimControls } from './visuals/SimControls';

type Frame = { cells: string[]; text: string; active?: number[] };
type Demo = { title: string; frames: Frame[] };

const demos: Record<string, Demo> = {
  'algorithms:6.5': {
    title: 'İkili arama · hedef 11',
    frames: [
      { cells: ['2', '5', '8', '11', '14'], active: [0, 1, 2, 3, 4], text: 'Sıralı dizinin tamamı arama aralığıdır.' },
      { cells: ['2', '5', '8', '11', '14'], active: [2], text: 'Orta indeks 2, değer 8. 11 daha büyük, sol yarıyı ele.' },
      { cells: ['—', '—', '—', '11', '14'], active: [3, 4], text: 'Yeni aralık 3–4.' },
      { cells: ['—', '—', '—', '11', '14'], active: [3], text: 'Orta indeks 3: 11 bulundu.' },
    ],
  },
  'algorithms:1.5': {
    title: 'Dinamik programlama · Fibonacci',
    frames: [
      { cells: ['0', '1', '?', '?', '?', '?'], active: [0, 1], text: 'Başlangıç sonuçları F(0)=0, F(1)=1.' },
      { cells: ['0', '1', '1', '?', '?', '?'], active: [2], text: 'F(2)=F(0)+F(1)=1.' },
      { cells: ['0', '1', '1', '2', '?', '?'], active: [3], text: 'F(3)=1+1=2.' },
      { cells: ['0', '1', '1', '2', '3', '?'], active: [4], text: 'F(4)=1+2=3.' },
      { cells: ['0', '1', '1', '2', '3', '5'], active: [5], text: 'F(5)=2+3=5. Önceki sonuçlar yeniden hesaplanmadı.' },
    ],
  },
  'ai:3.2': {
    title: 'Veriden bilgeliğe · DIKW',
    frames: [
      { cells: ['Veri'], text: 'Ham kayıt: günlük satış adetleri.' },
      { cells: ['Veri', 'Enformasyon'], active: [1], text: 'Tarihe ve ürüne göre düzenlenen günlük toplamlar.' },
      { cells: ['Veri', 'Enformasyon', 'Bilgi'], active: [2], text: 'Haftalar karşılaştırılır: belirli günlerde talep yükseliyor.' },
      { cells: ['Veri', 'Enformasyon', 'Bilgi', 'Bilgelik'], active: [3], text: 'Örüntü, bütçe ve hedefler birlikte değerlendirilerek uygun stok kararı verilir.' },
    ],
  },
  'ai:5.1': {
    title: 'Denetimli öğrenme süreci',
    frames: [
      { cells: ['Veri', 'Etiket'], text: 'Geçmiş örnekler özellikleri ve beklenen çıktıları taşır.' },
      { cells: ['Veri', 'Etiket', 'Eğitim'], active: [2], text: 'Model parametreleri tahmin hatasını azaltacak biçimde ayarlanır.' },
      { cells: ['Model', 'Bağımsız test'], active: [1], text: 'Eğitimde görülmeyen örneklerle genelleme performansı ölçülür.' },
      { cells: ['Yeni girdi', 'Tahmin', 'Kontrol'], active: [1, 2], text: 'Yeni girdi için tahmin üretilir; kullanım bağlamı ve hata riski kontrol edilir.' },
    ],
  },
  'ai:5.5': {
    title: 'Ajanın görev akışı',
    frames: [
      { cells: ['Hedef'], text: 'Kullanıcı, bir raporu özetleme hedefi verir.' },
      { cells: ['Hedef', 'Plan'], active: [1], text: 'Ajan erişilebilir kaynakları ve işlem adımlarını belirler.' },
      { cells: ['Plan', 'Araç', 'Sonuç'], active: [1], text: 'İzinli okuma aracı kullanılır; gelen kayıtlar incelenir.' },
      { cells: ['Sonuç', 'Doğrulama'], active: [1], text: 'Rapor kanıtlarla kontrol edilir. Gerekirse plan güncellenir.' },
    ],
  },
  'ai:4.3': {
    title: 'Temsiliyet ve değerlendirme',
    frames: [
      { cells: ['Yaz', 'Yaz', 'Yaz', 'Yaz'], text: 'Eğitim örneklerinin tamamı yaz sezonundan.' },
      { cells: ['Yaz', 'Kış'], active: [1], text: 'Kış örneklerinin temsil edilmediği fark edildi.' },
      { cells: ['Yaz', 'Kış', 'İlkbahar', 'Sonbahar'], text: 'Farklı sezonlar uygun örnekleme ile temsil edilmeye çalışılır.' },
      { cells: ['Grup A', 'Grup B', 'Hata ölçümü'], active: [2], text: 'Tek genel başarı değeri yerine grupların performansı ayrıca incelenir.' },
    ],
  },
  'math:3.2': {
    title: 'Bileşke fonksiyon · f(g(5))',
    frames: [
      { cells: ['x = 5', 'g(x)=x−3', 'f(x)=2x+1'], active: [0], text: 'Bileşkede içteki fonksiyon önce uygulanır.' },
      { cells: ['5', 'g(5)=2', '?'], active: [1], text: 'g(5)=5−3=2.' },
      { cells: ['5', '2', 'f(2)=5'], active: [2], text: 'f(2)=2×2+1=5. (f∘g)(5)=5.' },
    ],
  },
  'math:3.4': {
    title: 'Logaritma · log₂32',
    frames: [
      { cells: ['2', '?', '32'], active: [1], text: 'Hangi üs 2 tabanını 32 yapar?' },
      { cells: ['2¹=2', '2²=4', '2³=8'], text: 'Her aşamada önceki sonuç 2 ile çarpılır.' },
      { cells: ['2⁴=16', '2⁵=32'], active: [1], text: '32 = 2⁵; aranan kuvvet 5.' },
      { cells: ['log₂32 = 5'], active: [0], text: 'Logaritma üs değerini verir, 32 sonucunu değil.' },
    ],
  },
  'math:4.4': {
    title: 'Öklid uzaklığı',
    frames: [
      { cells: ['u=(1,2)', 'v=(4,6)'], text: 'İki noktanın koordinatları.' },
      { cells: ['1−4=−3', '2−6=−4'], active: [0, 1], text: 'Bileşen farklarını bul.' },
      { cells: ['9', '16', '25'], active: [2], text: 'Farkların karelerini topla: 9+16=25.' },
      { cells: ['√25 = 5'], active: [0], text: 'Uzaklık 5; karekök adımını unutma.' },
    ],
  },
  'math:5.2': {
    title: 'Matris çarpımı · tek çıktı hücresi',
    frames: [
      { cells: ['Satır: 2, 3', 'Sütun: 4, 5'], text: 'İlk matristen satır, ikinci matristen sütun seç.' },
      { cells: ['2×4=8', '3×5=15'], active: [0, 1], text: 'Karşılıklı öğeleri çarp.' },
      { cells: ['8 + 15 = 23'], active: [0], text: 'Çarpımları topla; çıktı hücresi 23.' },
    ],
  },
  'math:6.5': {
    title: 'Koşullu olasılık',
    frames: [
      { cells: ['P(A∩B)=0,12', 'P(B)=0,4'], text: 'Ortak olayın ve verilen koşulun olasılığı biliniyor.' },
      { cells: ['P(A|B)=0,12 / 0,4'], active: [0], text: 'Ortak olasılığı koşulun olasılığına böl.' },
      { cells: ['P(A|B)=0,3'], active: [0], text: 'B gerçekleştiği bilindiğinde A olasılığı %30.' },
    ],
  },
  'math:7.5': {
    title: 'Gradyan inişi · L(w)=w²',
    frames: [
      { cells: ['w=4', 'L=16'], text: 'Başlangıç parametresi 4; öğrenme oranı 0,1.' },
      { cells: ["L'(4)=8", '0,1×8=0,8'], active: [0, 1], text: 'Türev ve adım büyüklüğünü hesapla.' },
      { cells: ['w=3,2', 'L=10,24'], active: [0], text: '4−0,8=3,2. Kayıp azaldı.' },
      { cells: ['w=2,56', 'L=6,5536'], active: [0], text: 'Bir sonraki güncelleme: 3,2−0,1×6,4=2,56.' },
    ],
  },
  'math:8.3': {
    title: 'Belirli integral · 0–2 arası x',
    frames: [
      { cells: ['f(x)=x', '[0,2]'], text: 'İntegralin alt ve üst sınırları.' },
      { cells: ['F(x)=x²/2'], active: [0], text: 'İlkel fonksiyonu bul.' },
      { cells: ['F(2)=2', 'F(0)=0'], active: [0, 1], text: 'Üst ve alt sınırı ayrı hesapla.' },
      { cells: ['2−0=2'], active: [0], text: 'Net birikim 2.' },
    ],
  },
  'python:3.2': {
    title: 'Birikimli toplam · for döngüsü',
    frames: [
      { cells: ['i = —', 'toplam = 0'], text: 'Toplam değişkeni döngü öncesi sıfırlanır.' },
      { cells: ['i = 1', 'toplam = 1'], active: [1], text: '0+1=1.' },
      { cells: ['i = 2', 'toplam = 3'], active: [1], text: '1+2=3.' },
      { cells: ['i = 3', 'toplam = 6'], active: [1], text: '3+3=6.' },
      { cells: ['Döngü bitti', 'toplam = 6'], text: 'range(1,4), 4 değerini dahil etmez.' },
    ],
  },
  'python:5.1': {
    title: 'Sığ kopya · iç liste paylaşımı',
    frames: [
      { cells: ['a → [[1]]'], text: 'a dış listeye ve içteki liste nesnesine ulaşır.' },
      { cells: ['a → [[1]]', 'b → [[1]]'], active: [1], text: 'b=a.copy(): dış listeler ayrıdır, iç liste ortaktır.' },
      { cells: ['a → [[1,2]]', 'b → [[1,2]]'], active: [0, 1], text: 'b[0].append(2) içteki ortak nesneyi değiştirir.' },
    ],
  },
  'structures:3.1': {
    title: 'Yığın (Stack) · LIFO adımları',
    frames: [
      { cells: ['[10]'], active: [0], text: 'push(10): 10 yığının tabanına yerleşir.' },
      { cells: ['[10]', '[20]'], active: [1], text: 'push(20): 20 en üste (top) eklenir.' },
      { cells: ['[10]', '[20]', '[30]'], active: [2], text: 'push(30): Son eklenen 30 artık en üsttedir.' },
      { cells: ['[10]', '[20]', 'pop() → 30'], active: [2], text: 'pop(): En son giren 30 ilk olarak çıkar (LIFO).' },
    ],
  },
  'structures:6.1': {
    title: 'Bağlı Liste · düğüm silme',
    frames: [
      { cells: ['A →', 'B →', 'C → null'], text: 'Başlangıçta A düğümü B’ye, B düğümü C’ye bağlı.' },
      { cells: ['A →', '[B siliniyor]', 'C → null'], active: [1], text: 'B düğümünü aradan çıkarmak için A.next güncellenecek.' },
      { cells: ['A ────→', 'C → null'], active: [0, 1], text: 'A.next = C atamasıyla B listeden O(1) sürede çıkarılır.' },
    ],
  },
};

export function hasConceptVisual(course: string, moduleId: string) {
  return !!demos[course + ':' + moduleId];
}

export function ConceptVisual({ course, moduleId }: { course: string; moduleId: string }) {
  const d = demos[course + ':' + moduleId];
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(1);
  const reduce = useReducedMotion();

  if (!d) return null;
  const k = Math.min(step, d.frames.length - 1);
  const frame = d.frames[k];

  return (
    <section className="study-visual concept-visual" aria-label={d.title}>
      <h2>{d.title}</h2>
      <motion.div
        key={k}
        className="concept-cells"
        initial={reduce ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0 : 0.22 }}
      >
        {frame.cells.map((cell, i) => (
          <div key={i} className={frame.active?.includes(i) ? 'highlight' : ''}>{cell}</div>
        ))}
      </motion.div>
      <p className="visual-explanation" aria-live="polite">{frame.text}</p>
      <SimControls
        step={k}
        total={d.frames.length}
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
