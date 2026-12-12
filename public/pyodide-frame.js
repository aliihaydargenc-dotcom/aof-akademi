// Loaded in an opaque-origin iframe. Its blob Worker cannot access Academy storage.
(() => {
  function pythonWorker() {
    let ready;
    const base = 'https://cdn.jsdelivr.net/pyodide/v0.27.2/full/';
    self.onmessage = async ({ data }) => {
      try {
        if (!ready) {
          self.postMessage({ type: 'status', message: 'Python çalışma zamanı hazırlanıyor…' });
          importScripts(base + 'pyodide.js');
          ready = self.loadPyodide({ indexURL: base });
        }
        const py = await ready;
        self.postMessage({ type: 'ready', id: data.id });
        const stdout = [];
        const stderr = [];
        py.setStdout({ batched: s => { if (stdout.length < 300) stdout.push(s.slice(0, 2000)); } });
        py.setStderr({ batched: s => { if (stderr.length < 300) stderr.push(s.slice(0, 2000)); } });
        const result = await py.runPythonAsync(data.code);
        const repr = result == null ? '' : String(result).slice(0, 2000);
        result?.destroy?.();
        self.postMessage({ type: 'result', id: data.id, stdout: stdout.join('\n'), stderr: stderr.join('\n'), repr });
      } catch (error) {
        self.postMessage({ type: 'error', id: data.id, stderr: String(error).slice(0, 3000) });
      }
    };
  }

  function connect(event) {
    if (event.source !== parent || event.data !== 'aof-python:connect' || event.ports.length !== 1) return;
    window.removeEventListener('message', connect);
    const port = event.ports[0];
    const workerUrl = URL.createObjectURL(new Blob(['(' + pythonWorker.toString() + ')()'], { type: 'text/javascript' }));
    const worker = new Worker(workerUrl);
    URL.revokeObjectURL(workerUrl);
    worker.onmessage = ({ data }) => port.postMessage(data);
    worker.onerror = () => port.postMessage({ type: 'startup-error' });
    port.onmessage = ({ data }) => worker.postMessage(data);
  }
  window.addEventListener('message', connect);
})();
