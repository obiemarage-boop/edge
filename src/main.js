import './style.css';
import { initRouter, onRouteChange, pathFor } from './router.js';
import { base, normalizeLiveFixtures } from './data.js';
import { renderDashboard } from './render/dashboard.js';
import { renderMatch } from './render/match.js';
import { renderTeam } from './render/team.js';
import { pollLiveFixtures } from './liveData.js';

const screens = {
  dashboard: document.getElementById('screen-dashboard'),
  match: document.getElementById('screen-match'),
  team: document.getElementById('screen-team'),
};

const navLinks = {
  dashboard: document.querySelector('[data-nav="dashboard"]'),
  match: document.querySelector('[data-nav="match"]'),
  team: document.querySelector('[data-nav="team"]'),
};

// Remember the last-viewed match/team so the sidebar links back into
// whatever the visitor was last looking at, not always the default.
let lastMatchId = base[0].id;
let lastTeam = 'ars';
let liveFixtures = null;
let currentRoute = { screen: 'dashboard' };

function setActiveMarker(btn, active) {
  const marker = btn.querySelector('.active-marker');
  marker.innerHTML = active
    ? '<span class="active-bg"></span><span class="active-bar"></span>'
    : '';
}

function renderSidebar(route) {
  navLinks.dashboard.href = pathFor('dashboard');
  navLinks.match.href = pathFor('match', { matchId: lastMatchId });
  navLinks.team.href = pathFor('team', { team: lastTeam });
  Object.entries(navLinks).forEach(([name, btn]) => setActiveMarker(btn, route.screen === name));
}

function render(route) {
  currentRoute = route;
  if (route.screen === 'match') lastMatchId = route.matchId;
  if (route.screen === 'team') lastTeam = route.team.toLowerCase();

  Object.entries(screens).forEach(([name, el]) => {
    el.style.display = name === route.screen ? 'block' : 'none';
  });

  if (route.screen === 'dashboard') {
    const isLive = Array.isArray(liveFixtures) && liveFixtures.length > 0;
    screens.dashboard.innerHTML = renderDashboard(lastMatchId, isLive ? liveFixtures : base, isLive);
  }
  if (route.screen === 'match') screens.match.innerHTML = renderMatch(route.matchId);
  if (route.screen === 'team') screens.team.innerHTML = renderTeam(route.team);

  renderSidebar(route);
  window.scrollTo(0, 0);
}

onRouteChange(render);
initRouter();

// Poll for live fixtures and re-render the dashboard in place when it's the
// active screen. Falls back to the static sample fixtures whenever the live
// feed is unavailable (no API key configured, network error, etc).
pollLiveFixtures(raw => {
  liveFixtures = normalizeLiveFixtures(raw);
  if (currentRoute.screen === 'dashboard') render(currentRoute);
});
