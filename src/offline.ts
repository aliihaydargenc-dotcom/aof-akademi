export type OfflineCourse = { id: string; bytes: number; at: number; version: string };
export type OfflineStatus = { courses: OfflineCourse[]; labs: boolean; version: string };

export function offlineRequest<T>(type: string, fields: Record<string, unknown> = {}) {
  return new Promise<T>((resolve, reject) => {
    const worker = navigator.serviceWorker?.controller;
    if (!worker) { reject(new Error('Çevrimdışı bileşen henüz hazır değil.')); return; }
    const channel = new MessageChannel();
    const done = () => { clearTimeout(timeout); channel.port1.close(); };
    const timeout = window.setTimeout(() => { done(); reject(new Error('İndirme zaman aşımına uğradı.')); }, 30_000);
    channel.port1.onmessage = event => {
      done();
      if (event.data.error) reject(new Error(event.data.error));
      else resolve(event.data.value as T);
    };
    worker.postMessage({ type, ...fields }, [channel.port2]);
  });
}
