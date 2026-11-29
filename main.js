import './style.css';
import { initRouter, onRouteChange, pathFor } from './router.js';
import { base } from './data.js';
import { renderDashboard } from './render/dashboard.js';
import { renderMatch } from './render/match.js';
import { renderTeam } from './render/team.js';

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
  if (route.screen === 'match') lastMatchId = route.matchId;
  if (route.screen === 'team') lastTeam = route.team.toLowerCase();

  Object.entries(screens).forEach(([name, el]) => {
    el.style.display = name === route.screen ? 'block' : 'none';
  });

  if (route.screen === 'dashboard') screens.dashboard.innerHTML = renderDashboard(lastMatchId);
  if (route.screen === 'match') screens.match.innerHTML = renderMatch(route.matchId);
  if (route.screen === 'team') screens.team.innerHTML = renderTeam(route.team);

  renderSidebar(route);
  window.scrollTo(0, 0);
}

onRouteChange(render);
initRouter();
