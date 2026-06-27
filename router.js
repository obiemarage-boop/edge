// Minimal client-side router. Routes map to plain paths so URLs are
// real, shareable, and survive a hard refresh once the host rewrites
// unknown paths back to index.html (see public/_redirects, vercel.json).
//
//   /                 -> dashboard
//   /dashboard        -> dashboard
//   /match/:id        -> match deep-dive for fixture :id
//   /team/:code       -> team analysis for team :code

import { base } from './data.js';

const DEFAULT_MATCH = base[0].id;
const DEFAULT_TEAM = 'ars';

export function parseLocation(pathname = window.location.pathname) {
  const matchM = pathname.match(/^\/match\/([^/]+)\/?$/i);
  if (matchM) {
    const id = matchM[1].toLowerCase();
    return base.some(b => b.id === id)
      ? { screen: 'match', matchId: id }
      : { screen: 'match', matchId: DEFAULT_MATCH, redirect: pathFor('match', { matchId: DEFAULT_MATCH }) };
  }

  const teamM = pathname.match(/^\/team\/([^/]+)\/?$/i);
  if (teamM) return { screen: 'team', team: teamM[1].toUpperCase() };

  if (pathname === '/match') return { screen: 'match', matchId: DEFAULT_MATCH, redirect: pathFor('match', { matchId: DEFAULT_MATCH }) };
  if (pathname === '/team') return { screen: 'team', team: DEFAULT_TEAM.toUpperCase(), redirect: pathFor('team', { team: DEFAULT_TEAM }) };

  if (pathname === '/' || pathname === '/dashboard') return { screen: 'dashboard' };

  // unknown path: fall back to dashboard but fix the URL
  return { screen: 'dashboard', redirect: '/dashboard' };
}

export function pathFor(screen, params = {}) {
  if (screen === 'match') return `/match/${params.matchId}`;
  if (screen === 'team') return `/team/${String(params.team).toLowerCase()}`;
  return '/dashboard';
}

const listeners = new Set();

export function onRouteChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function emit() {
  const route = parseLocation();
  if (route.redirect) {
    history.replaceState({}, '', route.redirect);
  }
  listeners.forEach(fn => fn(route));
}

export function navigate(path, { replace = false } = {}) {
  if (replace) history.replaceState({}, '', path);
  else history.pushState({}, '', path);
  emit();
}

export function initRouter() {
  window.addEventListener('popstate', emit);

  // Intercept same-origin left-clicks on internal links so we get real
  // URLs (right-click / open-in-new-tab / ctrl+click still work normally).
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, window.location.href);
    if (url.origin !== window.location.origin) return;
    e.preventDefault();
    navigate(url.pathname);
  });

  emit();
}
