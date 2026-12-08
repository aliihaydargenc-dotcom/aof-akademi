import { useEffect, useState } from 'react';

export function PastExam() {
  const [pdf, setPdf] = useState<File>();
  const [url, setUrl] = useState('');
  useEffect(() => {
    if (!pdf) { setUrl(''); return; }
    const objectUrl = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }));
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [pdf]);

  return <section>
    <h2 className="section-heading">Çıkmış sınav soruları</h2>
    <p className="reading">2026–2027 güz ara sınavının kitapçığı ve cevap anahtarı dersin eKampüs sayfasında yer alır.</p>
    <p><a href="https://ekampus.anadolu.edu.tr/">Anadolu Üniversitesi eKampüs</a></p>
    <p className="source-note">Seçtiğin PDF yalnızca cihazında açılır, sunucuya yüklenmez.</p>
    <label className="field">Cihazındaki sınav PDF’sini seç
      <input type="file" accept="application/pdf,.pdf" onChange={event => {
        const file = event.target.files?.[0];
        setPdf(file && file.name.toLowerCase().endsWith('.pdf') ? file : undefined);
      }}/>
    </label>
    {url && pdf && <p><a href={url} target="_blank" rel="noreferrer">Seçilen kitapçığı aç (yeni sekme)</a></p>}
  </section>;
}
