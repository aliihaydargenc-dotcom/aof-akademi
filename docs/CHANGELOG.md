# Değişiklik Günlüğü (`CHANGELOG.md`)

## v2.2 (2026-12-10)

### Yeni İçerik ve Veri
- **`src/data/final-questions-2026.json`:** 5 dersin Ünite 5–8 konularını kapsayan **600 yeni özgün 5 şıklı soru** eklendi (`5 ders × 4 ünite × 30 soru`; 187 `temel`, 261 `orta`, 152 `ileri`). Python soruları Python 3.11.2'de çalıştırıldı, Matematik soruları SymPy 1.13.3 ile doğrulandı.
- **`docs/SOURCE_REGISTRY.json` & `src/data/source-registry.ts`:** Doğrulanmış kaynak sayısı **44 kaynağa** genişletildi ve tüm URL'lerin HTTP 200 döndüğü teyit edildi.
- **`scripts/verify-final-bank.py`:** 600 soruluk yeni havuzu ve baseline bütünlüğünü doğrulayan bağımsız Python doğrulama betiği eklendi.

### Sınav Motoru ve Entegrasyon
- **`src/data/final-exams.ts`:**
  - `NEW_FINAL_QUESTIONS` içindeki 8 yanlış `module` eşlemesi düzeltildi (`fin-py-1`, `fin-str-2..5`, `fin-math-2`, `fin-ai-2..3`).
  - 25 final denemesinin tamamı (`5 ders × 5 deneme`) yalnızca 5 şıklı çoktan seçmeli sorularla (0 etkileşimli egzersiz), ders başına **100/100 benzersiz soruyla**, tüm 8 üniteyi kapsayacak şekilde ve her denemede **6 `temel` / 9 `orta` / 5 `ileri`** zorluk dağılımıyla yeniden kuruldu.
  - Deterministik şık karıştırma sırasında `opts`, `correct`, `wrongReasons` ve `originalOptions` alanları kilitli biçimde senkronize edildi.
  - Resmi ünite ağırlıkları giriş arkasında olduğu için `Final Denemesi 2` ve genel kapsam açıklamalarına açık geçici kapsam etiketi eklendi.
- **`src/data/courses.ts`:** 600 yeni soru ve 25 `fin-*` sorusu `units[i].bank` içine entegre edildi; her ders **429 soruluk** (405 `unit.bank` + 24 `examPractice`) birleşik havuza ulaştı.
- **`src/Academy.tsx`, `src/types.ts`, `src/review.ts`, `src/exams.ts`:** 3 TypeScript/JSX derleme hatası düzeltildi; çok satırlı kod soruları için `<Code>` render genelleştirildi; `hintFor` özel soru ipucunu (`q.hint`) destekledi; `createExam` şık karıştırmasına `wrongReasons` eşlemesi eklendi.

### Testler ve Dokümantasyon
- **`tests/final-presets.test.js`:** 25 final denemesi, tekillik, zorluk dengesi, şık/wrongReasons kilidi ve yedekleme uyumluluğu testleri eklendi.
- **`docs/`:** Tüm 10 zorunlu v2.2 raporu ve `docs/rea-analysis.json` güncellendi.

## v2.3 — 10.12.2026

Şık gösterimi düzeltmesi, mini kontrol düzeltmesi ve bağımsız kısmi denetim. Ayrıntılar: [V23_QUALITY_REPORT.md](V23_QUALITY_REPORT.md). Yayın yapılmadı.
