import { useEffect, useState } from 'react';
import { archiveLimit, createArchive, mergeArchive, parseArchive, type Archive } from './backup';
import { loadLabs } from './loadLabs';
import { offlineRequest, type OfflineStatus } from './offline';
import type { Course, StudyState } from './types';

type States = Record<string, StudyState>;
type Props = { courses: Course[]; states: States; study: StudyState; update: (patch: Partial<StudyState>) => void;
  apply: (states: States) => Promise<void>; ready: boolean; waiting?: ServiceWorker; checkForUpdate: () => Promise<string>; activeExam: boolean };

export function Settings({ courses, states, study, update, apply, ready, waiting, checkForUpdate, activeExam }: Props) {
  const [archive, setArchive] = useState<Archive>();
  const [rollback, setRollback] = useState<States>();
  const [replace, setReplace] = useState(false);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState('');
  const [offline, setOffline] = useState<OfflineStatus>();
  const [online, setOnline] = useState(true);
  const [checkStatus, setCheckStatus] = useState('');
  const [checking, setChecking] = useState(false);
  useEffect(() => {
    const set = () => setOnline(navigator.onLine);
    set();
    window.addEventListener('online', set);
    window.addEventListener('offline', set);
    return () => { window.removeEventListener('online', set); window.removeEventListener('offline', set); };
  }, []);
  useEffect(() => {
    if (ready) offlineRequest<OfflineStatus>('STATUS').then(setOffline).catch(error => setMessage(error.message));
  }, [ready]);
  const preview = archive ? mergeArchive(states, archive, replace) : undefined;

  async function checkVersion() {
    setChecking(true);
    setCheckStatus('Güncelleme kontrol ediliyor…');
    try { setCheckStatus(await checkForUpdate()); }
    catch { setCheckStatus('Güncelleme kontrolü tamamlanamadı. Bağlantını kontrol edip tekrar dene.'); }
    finally { setChecking(false); }
  }

  function saveFile(current: States) {
    const url = URL.createObjectURL(new Blob([JSON.stringify(createArchive(current), null, 2)], { type: 'application/json' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'aof-akademi-yedek-' + new Date().toISOString().slice(0, 10) + '.json';
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  async function run(name: string, action: () => Promise<string>) {
    setBusy(name); setMessage('');
    try { setMessage(await action()); }
    catch (error) { setMessage(error instanceof Error ? error.message : 'İşlem tamamlanamadı.'); }
    finally { setBusy(''); }
  }

  return <>
    <h1>Ayarlar ve yedekleme</h1>
    <h2 className="section-heading">Okuma tercihleri</h2>
    <div className="input-grid">
      <label className="field">Görünüm<select value={study.theme} onChange={event => update({ theme: event.target.value === 'dark' ? 'dark' : 'light' })}>
        <option value="light">Açık</option><option value="dark">Koyu</option>
      </select></label>
      <label className="field">Yazı boyutu<select value={study.size} onChange={event => update({ size: Number(event.target.value) })}>
        {[14, 16, 18, 20, 22, 24, 26, 28].map(size => <option key={size}>{size}</option>)}
      </select></label>
      <label className="field">Sayfa animasyonu<select value={study.reduceMotion ? 'reduced' : 'system'}
        onChange={event => update({ reduceMotion: event.target.value === 'reduced' })}>
        <option value="system">Sistem tercihi</option><option value="reduced">Azalt</option>
      </select></label>
    </div>
    <section className="experiment" aria-labelledby="backup-heading">
      <h2 className="section-heading" id="backup-heading">Dosyayla aktarım</h2>
      <p className="reading">Yedek, çalışma geçmişi ve kişisel kartların gibi özel bilgiler içerebilir. Dosyayı güvendiğin yerde sakla. Otomatik eşitleme yapılandırılmadı.</p>
      <div className="unit-actions"><button className="secondary" disabled={!!busy} onClick={() => saveFile(states)}>Yedeği indir</button></div>
      <label className="field">Yedek dosyası seç
        <input type="file" accept="application/json,.json" disabled={!!busy} onChange={event => {
          const input = event.currentTarget, file = input.files?.[0];
          input.value = '';
          setArchive(undefined);
          if (!file) return;
          void run('Dosya inceleniyor…', async () => {
            if (file.size > archiveLimit) throw new Error('Yedek dosyası 25 MiB sınırını aşıyor.');
            setArchive(parseArchive(await file.text())); setReplace(false);
            return 'Yedek önizlemeye hazır.';
          });
        }} />
      </label>
      {archive && preview && <div className="backup-preview">
        <p>{Object.keys(archive.courses).length} ders kaydı · {Object.values(archive.courses).reduce((sum, item) => sum + (item.events?.length ?? 0), 0)} yanıt olayı</p>
        <label className="field">Aktarım yöntemi<select value={replace ? 'replace' : 'merge'}
          onChange={event => setReplace(event.target.value === 'replace')}>
          <option value="merge">Mevcut kayıtlarla birleştir</option><option value="replace">Yedekteki dersleri değiştir</option>
        </select></label>
        <p className="source-note">Yinelenen olay: {preview.duplicates} · Çakışma: {preview.conflicts}</p>
        <div className="unit-actions">
          <button className="primary" disabled={!!busy} onClick={() => {
            if (replace && !window.confirm('Yedekteki dersler için mevcut kayıtların yerine dosyadaki kayıtlar konulsun mu?')) return;
            void run('Kayıtlar aktarılıyor…', async () => {
              if (replace) saveFile(states);
              await apply(preview.states);
              setRollback(states); setArchive(undefined);
              return 'Aktarım tamamlandı.';
            });
          }}>Aktarımı uygula</button>
          <button className="text-action" onClick={() => setArchive(undefined)}>İptal</button>
        </div>
      </div>}
      {rollback && <button className="secondary" disabled={!!busy} onClick={() => void run('Geri alınıyor…', async () => {
        await apply(rollback); setRollback(undefined); return 'Aktarım geri alındı.';
      })}>Son aktarımı geri al</button>}
    </section>
    <section className="experiment" aria-labelledby="offline-heading">
      <h2 className="section-heading" id="offline-heading">Çevrimdışı çalışma</h2>
      <p className="reading">{online ? 'Bağlantı var.' : 'Çevrimdışısın.'} Önceden indirdiğin dersleri tarayıcıda açabilirsin.</p>
      {!ready && <p className="source-note">Çevrimdışı indirme, üretim sürümünde uygulama kabuğu hazır olduğunda kullanılabilir.</p>}
      <div className="unit-actions">
        <button className="secondary" disabled={checking || !online} onClick={() => void checkVersion()}>
          Güncellemeyi kontrol et
        </button>
      </div>
      {checkStatus && !waiting && <p className="source-note" role="status">{checkStatus}</p>}
      {waiting && <p className="source-note" role="status">{activeExam ? 'Yeni sürüm hazır. Açık deneme bittikten sonra yükleyebilirsin.' :
        'Yeni sürüm hazır.'}</p>}
      {waiting && !activeExam && <button className="primary" onClick={() => {
        navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true });
        waiting.postMessage({ type: 'ACTIVATE' });
      }}>Yeni sürümü yükle</button>}
      {ready && <ul className="download-list">{courses.map(course => {
        const saved = offline?.courses.find(item => item.id === course.id);
        return <li key={course.id}><div><strong>{course.title}</strong>
          <p className="source-note">{saved ? 'Hazır · ' + (saved.bytes / 1024).toFixed(0) + ' KiB · ' +
            new Date(saved.at).toLocaleDateString('tr-TR') : 'İndirilmedi'}</p></div>
          <button className="secondary" disabled={!!busy || (!saved && !online)}
            onClick={() => void run(saved ? 'Ders siliniyor…' : 'Ders indiriliyor…', async () => {
              await offlineRequest(saved ? 'REMOVE' : 'DOWNLOAD', { id: course.id });
              setOffline(await offlineRequest<OfflineStatus>('STATUS'));
              return saved ? 'Ders önbelleği silindi.' : 'Ders çevrimdışı kullanıma hazır.';
            })}>{saved ? 'İndirmeyi sil: ' : 'İndir: '}{course.title}</button>
        </li>;
      })}</ul>}
      {ready && <button className="secondary" disabled={!!busy || !online || offline?.labs}
        onClick={() => void run('Laboratuvarlar indiriliyor…', async () => {
          await loadLabs();
          await offlineRequest('LABS', { paths: performance.getEntriesByType('resource').map(entry => entry.name) });
          setOffline(await offlineRequest<OfflineStatus>('STATUS'));
          return 'Laboratuvar paketi hazır.';
        })}>{offline?.labs ? 'Laboratuvar paketi hazır' : 'Laboratuvar paketini indir'}</button>}
    </section>
    <p role="status" className="feedback">{busy || message}</p>
  </>;
}
