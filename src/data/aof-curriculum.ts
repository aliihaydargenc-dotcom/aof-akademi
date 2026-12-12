export type CourseMeta = {
  id: string;
  code: string;
  title: string;
  semester: 1 | 2;
  ects: number;
  midtermUnits: number[];
  finalUnits: number[];
  shortFocus: string;
};

export type ContinuationCourse = {
  code: string;
  title: string;
  semesterLabel: '2. Yarıyıl Devamı';
  ects: number;
  prerequisiteCode: string;
  summary: string;
  plannedUnits: string[];
};

export const AOF_COURSE_META: Record<string, CourseMeta> = {
  python: {
    id: 'python',
    code: 'YZE105U',
    title: 'Python ile Programlama',
    semester: 1,
    ects: 6,
    midtermUnits: [1, 2, 3, 4],
    finalUnits: [1, 2, 3, 4, 5, 6, 7, 8],
    shortFocus: 'Değişkenler, kontrol akışı, fonksiyonlar, koleksiyonlar, dosya/hata yönetimi ve OOP',
  },
  algorithms: {
    id: 'algorithms',
    code: 'BİL113U',
    title: 'Algoritmalar',
    semester: 1,
    ects: 6,
    midtermUnits: [1, 2, 3, 4],
    finalUnits: [1, 2, 3, 4, 5, 6, 7, 8],
    shortFocus: 'Akış şemaları, yineleme, karmaşıklık analizi, sıralama/arama ve temel ağaç-liste algoritmaları',
  },
  structures: {
    id: 'structures',
    code: 'BİL207U',
    title: 'Veri Yapıları',
    semester: 1,
    ects: 6,
    midtermUnits: [1, 2, 3, 4],
    finalUnits: [1, 2, 3, 4, 5, 6, 7, 8],
    shortFocus: 'Diziler, yığın/kuyruk, sıralama-arama, bağlı listeler, ikili arama ağaçları ve graflar',
  },
  math: {
    id: 'math',
    code: 'YZE103U',
    title: 'Yapay Zekâ için Matematik',
    semester: 1,
    ects: 6,
    midtermUnits: [1, 2, 3, 4],
    finalUnits: [1, 2, 3, 4, 5, 6, 7, 8],
    shortFocus: 'Mantık, kümeler, fonksiyonlar, vektörler, matrisler, olasılık, limit-türev ve integral',
  },
  ai: {
    id: 'ai',
    code: 'YZE101U',
    title: 'Yapay Zekâya Giriş',
    semester: 1,
    ects: 6,
    midtermUnits: [1, 2, 3, 4],
    finalUnits: [1, 2, 3, 4, 5, 6, 7, 8],
    shortFocus: 'Yapay zekâ temelleri, tarihsel gelişim, veri ekosistemi, yetenek haritası ve etik-iş birliği',
  },
};

export const SECOND_SEMESTER_ROADMAP: ContinuationCourse[] = [
  {
    code: 'YZE106U',
    title: 'Nesne Yönelimli Programlama',
    semesterLabel: '2. Yarıyıl Devamı',
    ects: 6,
    prerequisiteCode: 'YZE105U',
    summary: 'Sınıflar, kalıtım, çok biçimlilik, soyutlama ve tasarım örüntüleriyle modüler yazılım geliştirme.',
    plannedUnits: ['Sınıf ve Nesne Mimarisi', 'Kapsülleme ve Kalıtım', 'Polimorfizm ve Arayüzler', 'Hata Yönetimi ve Test'],
  },
  {
    code: 'BİL114U',
    title: 'Veri Tabanı Yönetim Sistemleri',
    semesterLabel: '2. Yarıyıl Devamı',
    ects: 6,
    prerequisiteCode: 'BİL207U',
    summary: 'İlişkisel model, ER diyagramları, normalizasyon, SQL sorgulama ve işlem (transaction) bütünlüğü.',
    plannedUnits: ['İlişkisel Model ve ER', 'Normalizasyon (1NF–BCNF)', 'SQL Sorgu ve Birleştirme', 'İndeksleme ve ACID'],
  },
  {
    code: 'YZE104U',
    title: 'Makine Öğrenmesine Giriş',
    semesterLabel: '2. Yarıyıl Devamı',
    ects: 6,
    prerequisiteCode: 'YZE103U',
    summary: 'Gözetimli ve gözetimsiz öğrenme, regresyon, sınıflandırma, model doğrulama ve aşırı öğrenme önleme.',
    plannedUnits: ['Doğrusal ve Lojistik Regresyon', 'Karar Ağaçları ve Topluluklar', 'Kümeleme ve Boyut İndirgeme', 'Çapraz Doğrulama ve Metrikler'],
  },
  {
    code: 'BİL116U',
    title: 'Web Programlama ve Arayüz Tasarımı',
    semesterLabel: '2. Yarıyıl Devamı',
    ects: 5,
    prerequisiteCode: 'BİL113U',
    summary: 'Semantik HTML5, modern CSS düzen sistemleri, TypeScript/JavaScript ve istemci-sunucu etkileşimi.',
    plannedUnits: ['HTML5 ve Erişilebilirlik', 'CSS Grid/Flexbox Sistemleri', 'DOM ve Asenkron JS', 'REST API Entegrasyonu'],
  },
  {
    code: 'YZE102U',
    title: 'Veri Bilimi ve İstatistiksel Analiz',
    semesterLabel: '2. Yarıyıl Devamı',
    ects: 5,
    prerequisiteCode: 'YZE101U',
    summary: 'Keşifsel veri analizi, hipotez testleri, veri temizleme ve görselleştirme iş akışları.',
    plannedUnits: ['Veri Temizleme ve Dönüşüm', 'Olasılık Dağılımları', 'Hipotez Testleri', 'Görsel Veri Hikâyeciliği'],
  },
];

export function courseMetaFor(courseId: string): CourseMeta | undefined {
  return AOF_COURSE_META[courseId];
}
