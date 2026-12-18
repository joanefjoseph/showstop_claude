/**
 * Embedded previews (iframes on another origin) often block web storage, which throws on access
 * and would crash the whole app. Fall back to in-memory storage so checkout still works.
 */
function memoryStorage(): Storage {
  const data = new Map<string, string>();
  return {
    get length() { return data.size; },
    clear: () => data.clear(),
    getItem: (k: string) => (data.has(k) ? data.get(k)! : null),
    key: (i: number) => Array.from(data.keys())[i] ?? null,
    removeItem: (k: string) => { data.delete(k); },
    setItem: (k: string, v: string) => { data.set(k, String(v)); },
  } as Storage;
}

for (const name of ["sessionStorage", "localStorage"] as const) {
  try {
    const s = window[name];
    s.setItem("__probe", "1");
    s.removeItem("__probe");
  } catch {
    Object.defineProperty(window, name, { value: memoryStorage(), configurable: true });
  }
}

// If anything still fails, show the error details instead of a blank dark screen.
function showFailure(detail: string) {
  const root = document.getElementById("root");
  if (root && !root.childElementCount) {
    root.style.cssText = "white-space:pre-wrap;padding:16px;font:13px/1.4 monospace;color:#f3f3f8";
    root.textContent = `Something went wrong:\n${detail}`;
  }
}
window.addEventListener("error", (e) => {
  const err = e.error as { stack?: string; message?: string } | undefined;
  showFailure(`${e.message}\n${e.filename}:${e.lineno}:${e.colno}\n${err?.stack ?? JSON.stringify(err) ?? ""}`);
});
window.addEventListener("unhandledrejection", (e) => {
  const r = e.reason as { stack?: string; message?: string } | undefined;
  showFailure(`Unhandled rejection: ${r?.message ?? String(e.reason)}\n${r?.stack ?? ""}`);
});
