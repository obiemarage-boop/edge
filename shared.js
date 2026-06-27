export function styleStr(obj) {
  if (!obj) return '';
  return Object.entries(obj)
    .map(([k, v]) => k.replace(/[A-Z]/g, m => '-' + m.toLowerCase()) + ':' + v)
    .join(';');
}

export function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

export function mono(t, sz) {
  return {
    width: sz + 'px', height: sz + 'px', borderRadius: (sz * 0.28) + 'px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: t.c, color: '#fff', fontWeight: 800, fontSize: (sz * 0.34) + 'px',
    fontFamily: "'JetBrains Mono',monospace", flexShrink: 0, letterSpacing: '0.3px',
  };
}

export function monoBadge(t, sz) {
  return `<div class="mono-badge" style="${styleStr(mono(t, sz))}">${esc(t.short)}</div>`;
}

export function pill(r) {
  const cls = r === 'W' ? 'pill-w' : r === 'L' ? 'pill-l' : 'pill-d';
  return `<span class="pill ${cls}">${r}</span>`;
}

export function pillSm(r) {
  const cls = r === 'W' ? 'pill-w' : r === 'L' ? 'pill-l' : 'pill-d';
  return `<span class="pill-sm ${cls}">${r}</span>`;
}
