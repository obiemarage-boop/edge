import './style.css';
import { initRouter, onRouteChange, pathFor } from './router.js';
import { base, competitions } from './data.js';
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
let selectedComp = 'ALL';

const compChip = document.getElementById('comp-chip');
const compLabel = document.getElementById('comp-chip-label');
const compRegionLabel = document.getElementById('comp-region-label');
const compDropdown = document.getElementById('comp-dropdown');

const KIND_LABEL = { league: 'Leagues', cup: 'Cups', international: 'International' };

function buildCompDropdown() {
  const groups = {};
  competitions.forEach(c => { (groups[c.kind] ||= []).push(c); });

  const allItem = `<div class="comp-dropdown-item${selectedComp === 'ALL' ? ' active' : ''}" data-comp="ALL">All Competitions</div>`;
  const groupsHtml = Object.entries(groups).map(([kind, list]) => `
    <div class="comp-dropdown-group">${KIND_LABEL[kind] || kind}</div>
    ${list.map(c => `<div class="comp-dropdown-item${selectedComp === c.id ? ' active' : ''}" data-comp="${c.id}">${c.name}<span class="region">${c.region}</span></div>`).join('')}
  `).join('');

  compDropdown.innerHTML = allItem + groupsHtml;
}

function setSelectedComp(compId) {
  selectedComp = compId;
  const comp = competitions.find(c => c.id === compId);
  compLabel.textContent = comp ? comp.name : 'All Competitions';
  compRegionLabel.textContent = comp ? comp.region : 'All regions';
  buildCompDropdown();
  if (screens.dashboard.style.display !== 'none') {
    screens.dashboard.innerHTML = renderDashboard(lastMatchId, selectedComp);
  }
}

buildCompDropdown();

compChip.addEventListener('click', e => {
  const item = e.target.closest('.comp-dropdown-item');
  if (item) {
    setSelectedComp(item.dataset.comp);
    compChip.classList.remove('open');
    return;
  }
  compChip.classList.toggle('open');
});

document.addEventListener('click', e => {
  if (!compChip.contains(e.target)) compChip.classList.remove('open');
});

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

  if (route.screen === 'dashboard') screens.dashboard.innerHTML = renderDashboard(lastMatchId, selectedComp);
  if (route.screen === 'match') screens.match.innerHTML = renderMatch(route.matchId);
  if (route.screen === 'team') screens.team.innerHTML = renderTeam(route.team);

  renderSidebar(route);
  window.scrollTo(0, 0);
}

onRouteChange(render);
initRouter();
