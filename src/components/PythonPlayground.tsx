'use client';

import { useEffect, useRef, useState } from 'react';
import { EditorState } from '@codemirror/state';
import { EditorView } from '@codemirror/view';
import { basicSetup } from 'codemirror';
import { python } from '@codemirror/lang-python';
import { oneDark } from '@codemirror/theme-one-dark';
import { Play, RotateCcw, Square, Terminal } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

type PythonTask = {
  id: string;
  unit: string;
  title: string;
  code: string;
};

const PYTHON_TASKS: PythonTask[] = [
  {
    id: 'list-comp',
    unit: 'Ünite 5',
    title: 'Liste Üreteci ve %10 Vergi Hesabı',
    code: `# YZE105U Ünite 5: Koşullu liste üreteci
fiyatlar = [1200, 1500, 1800, 950]
secilen = [round(f * 1.10, 2) for f in fiyatlar if f >= 1500]
print("Vergili yüksek fiyatlar:", secilen)
print("Toplam:", sum(secilen))`,
  },
  {
    id: 'dict-freq',
    unit: 'Ünite 5',
    title: 'Sözlük ile Kelime Frekansı',
    code: `# YZE105U Ünite 5: Sözlük (dict) frekans sayacı
metin = "veri yapı veri algoritma veri python"
sayac = {}
for kelime in metin.split():
    sayac[kelime] = sayac.get(kelime, 0) + 1
print(sayac)`,
  },
  {
    id: 'oop-class',
    unit: 'Ünite 7',
    title: 'Nesne Yönelimli Programlama (Sınıf)',
    code: `# YZE105U Ünite 7: Sınıf ve metot tanımlama
class Ders:
    def __init__(self, kod, vize, final):
        self.kod = kod
        self.vize = vize
        self.final = final

    def ortalama(self):
        return round(self.vize * 0.30 + self.final * 0.70, 2)

d = Ders("YZE105U", 60, 75)
print(d.kod, "ortalama:", d.ortalama())`,
  },
];

const RUN_BUDGET_MS = 8_000;
const COLD_BUDGET_MS = 45_000;
type Runner = { frame: HTMLIFrameElement; port: MessagePort; ready: boolean };
function dispose(runner: Runner | null) {
  runner?.port.close();
  runner?.frame.remove();
}

export function PythonPlayground({ darkTheme = false }: { darkTheme?: boolean }) {
  const [taskId, setTaskId] = useState(PYTHON_TASKS[0].id);
  const task = PYTHON_TASKS.find(t => t.id === taskId) ?? PYTHON_TASKS[0];
  const [code, setCode] = useState(task.code);
  const [stdout, setStdout] = useState('');
  const [stderr, setStderr] = useState('');
  const [status, setStatus] = useState('Hazır (Web Worker izole)');
  const [running, setRunning] = useState(false);

  const editorHostRef = useRef<HTMLDivElement | null>(null);
  const viewRef = useRef<EditorView | null>(null);
  const runnerRef = useRef<Runner | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!editorHostRef.current) return;
    const extensions = [
      basicSetup,
      python(),
      EditorView.lineWrapping,
      EditorView.updateListener.of(update => {
        if (update.docChanged) {
          setCode(update.state.doc.toString());
        }
      }),
      EditorView.theme({
        '&': { fontSize: '14px', borderRadius: '10px', overflow: 'hidden' },
        '.cm-scroller': { fontFamily: 'var(--font-mono), ui-monospace, monospace', minHeight: '190px' },
      }),
    ];
    if (darkTheme) extensions.push(oneDark);

    const view = new EditorView({
      state: EditorState.create({ doc: code, extensions }),
      parent: editorHostRef.current,
    });
    viewRef.current = view;
    return () => {
      view.destroy();
      viewRef.current = null;
    };
    // Re-create editor only on theme or task switch
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [darkTheme, taskId]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      dispose(runnerRef.current);
    };
  }, []);

  function selectTask(next: PythonTask) {
    setTaskId(next.id);
    setCode(next.code);
    setStdout('');
    setStderr('');
  }

  function stopWorker(reason = 'Çalıştırma durduruldu ve Worker sıfırlandı.') {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    dispose(runnerRef.current);
    runnerRef.current = null;
    setRunning(false);
    setStatus(reason);
  }

  function runCode() {
    if (running) return;
    setStdout('');
    setStderr('');
    setRunning(true);
    setStatus('Çalıştırılıyor…');

    if (!runnerRef.current) {
      const frame = document.createElement('iframe');
      frame.hidden = true;
      frame.title = 'İzole Python çalışma zamanı';
      frame.sandbox.add('allow-scripts');
      const bridge = new URL('/pyodide-frame.js', window.location.origin).href;
      const cdn = 'https://cdn.jsdelivr.net/pyodide/v0.27.2/full/';
      frame.srcdoc = `<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src ${bridge} ${cdn} 'wasm-unsafe-eval'; connect-src ${cdn}; worker-src blob:; form-action 'none'; base-uri 'none'"><script src="${bridge}"></script>`;
      const ports = new MessageChannel();
      frame.addEventListener('load', () => {
        frame.contentWindow?.postMessage('aof-python:connect', '*', [ports.port2]);
      }, { once: true });
      runnerRef.current = { frame, port: ports.port1, ready: false };
      document.body.append(frame);
    }
    const runner = runnerRef.current;
    const reqId = Date.now();
    function startTimer(ms: number) {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        stopWorker('Zaman aşımı: Çalışma zamanı sıfırlandı.');
        setStderr('Python yüklemesi veya kod yürütmesi zaman aşımına uğradı.');
      }, ms);
    }

    runner.port.onmessage = (event: MessageEvent) => {
      const msg = event.data;
      if (runnerRef.current !== runner || !msg || typeof msg !== 'object') return;
      if (msg.type === 'startup-error') {
        stopWorker('Python çalışma zamanı yüklenemedi.');
        setStderr('İnternet bağlantısını kontrol edip tekrar dene.');
        return;
      }
      if (msg.type === 'status' && typeof msg.message === 'string') {
        setStatus(msg.message.slice(0, 200));
        return;
      }
      if (msg.id !== reqId) return;
      if (msg.type === 'ready') {
        runner.ready = true;
        startTimer(RUN_BUDGET_MS);
        return;
      }
      if (msg.type !== 'error' && msg.type !== 'result') return;
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = null;
      setRunning(false);
      if (msg.type === 'error' && !runner.ready) {
        dispose(runner);
        runnerRef.current = null;
      }
      const asText = (value: unknown) => typeof value === 'string' ? value.slice(0, 50_000) : '';
      if (msg.type === 'result') {
        setStdout([asText(msg.stdout), asText(msg.repr)].filter(Boolean).join('\n') || '(Çıktı üretilmedi)');
        setStderr(asText(msg.stderr));
        setStatus('Tamamlandı');
      } else {
        setStderr(asText(msg.stderr) || 'Bilinmeyen hata.');
        setStatus('Hata oluştu');
      }
    };

    startTimer(runner.ready ? RUN_BUDGET_MS : COLD_BUDGET_MS);
    runner.port.postMessage({ id: reqId, code });
  }

  return (
    <section className="space-y-4" aria-label="YZE105U Python Pyodide Çalışma Alanı">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="eyebrow">YZE105U · CodeMirror 6 + İzole Pyodide Web Worker</p>
          <h2 className="section-heading m-0 flex items-center gap-2">
            <Terminal className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            Canlı Python Çalışma Alanı
          </h2>
        </div>
        <Badge variant="default">{status}</Badge>
      </div>

      <div className="flex flex-wrap gap-2">
        {PYTHON_TASKS.map(item => (
          <Button
            key={item.id}
            type="button"
            variant={item.id === task.id ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => selectTask(item)}
          >
            {item.unit}: {item.title}
          </Button>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{task.title}</CardTitle>
          <CardDescription>
            Kod, ders kayıtlarından ayrı bir ortamda çalışır. İlk açılış internet ister; kod yürütme süresi 8 saniyeyle sınırlıdır.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3.5">
          <div
            ref={editorHostRef}
            className="overflow-hidden rounded-xl border border-[var(--line)]"
            aria-label="Python kod editörü"
          />

          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="primary" onClick={runCode} disabled={running}>
              <Play className="h-4 w-4" aria-hidden="true" />
              {running ? 'Çalışıyor…' : 'Çalıştır'}
            </Button>
            <Button type="button" variant="danger" onClick={() => stopWorker()} disabled={!running}>
              <Square className="h-4 w-4" aria-hidden="true" />
              Durdur
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                stopWorker('Sıfırlandı');
                selectTask(task);
              }}
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Kodu Sıfırla
            </Button>
          </div>

          <div className="rounded-xl border border-[var(--line)] bg-[var(--code)] p-3.5 font-mono text-sm">
            <div className="mb-1 text-xs font-bold uppercase tracking-wide text-[var(--muted)]">
              Konsol Çıktısı (stdout / stderr)
            </div>
            {stdout && <pre className="m-0 whitespace-pre-wrap border-0 bg-transparent p-0 text-[var(--ink)]">{stdout}</pre>}
            {stderr && <pre className="m-0 mt-2 whitespace-pre-wrap border-0 bg-transparent p-0 text-[var(--bad)]">{stderr}</pre>}
            {!stdout && !stderr && (
              <p className="m-0 text-xs text-[var(--muted)]">Çıktıyı görmek için &ldquo;Çalıştır&rdquo; düğmesine dokun.</p>
            )}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
