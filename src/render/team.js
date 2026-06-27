import { A, B, teams, teamData } from '../data.js';
import { esc, monoBadge, pill, pillSm } from '../shared.js';
import { pathFor } from '../router.js';

const TEAM_LIST = ['ARS', 'TOT', 'MCI', 'LIV'];

export function renderTeam(teamCode) {
  const code = teamData[teamCode] ? teamCode : 'ARS';
  const tcur = teamData[code], tobj = teams[code];

  const teamListHtml = TEAM_LIST.map(s => {
    const active = code === s;
    return `<a class="team-chip ${active ? 'active' : ''}" href="${pathFor('team', { team: s })}">
      ${monoBadge(teams[s], 26)}
      <span style="font-size:12.5px;font-weight:700">${esc(teams[s].name)}</span>
    </a>`;
  }).join('');

  const xgMin = Math.min(...tcur.xg) - 0.3, xgMax = Math.max(...tcur.xg) + 0.3;
  const xgPts = tcur.xg.map((v, i) => `${(6 + i / (tcur.xg.length - 1) * 228).toFixed(1)},${(72 - (v - xgMin) / (xgMax - xgMin) * 60).toFixed(1)}`).join(' ');
  const xgArea = `6,80 ${xgPts} 234,80`;

  const formL5 = tcur.formL5.map(pill).join('');
  const formL10 = tcur.formL10.map(pillSm).join('');

  const statsHtml = tcur.stats.map(s => `
    <div>
      <div style="display:flex;align-items:baseline;margin-bottom:7px">
        <span style="font-size:12.5px;font-weight:600;color:#c4ccd8">${esc(s.label)}</span>
        <span style="margin-left:auto;font-size:15px;font-weight:800;font-family:'JetBrains Mono',monospace">${esc(s.value)}</span>
        <span style="margin-left:8px;font-size:10.5px;font-weight:800;font-family:'JetBrains Mono',monospace;color:${s.rankColor}">${esc(s.rank)}</span>
      </div>
      <div style="height:6px;border-radius:4px;background:#0a0d13;overflow:hidden"><div style="width:${s.bar}%;height:100%;background:${s.barColor}"></div></div>
    </div>`).join('');

  const homeBarPct = parseFloat(tcur.homePPG) / 3 * 100;
  const awayBarPct = parseFloat(tcur.awayPPG) / 3 * 100;

  return `
  <div style="display:flex;align-items:center;gap:10px;margin-bottom:20px;flex-wrap:wrap">
    <span style="font-size:12px;color:#5d6675;font-weight:700;margin-right:4px">TEAM</span>
    ${teamListHtml}
  </div>

  <div style="display:flex;align-items:center;gap:18px;margin-bottom:22px;flex-wrap:wrap">
    ${monoBadge(tobj, 50)}
    <div>
      <div style="font-size:24px;font-weight:800;letter-spacing:-0.02em">${esc(tobj.name)}</div>
      <div style="font-size:13px;color:#8b93a1;margin-top:2px">Premier League · 2024/25 · 38 matches played</div>
    </div>
    <div style="margin-left:auto;display:flex;gap:26px">
      <div style="text-align:center"><div style="font-size:11px;color:#8b93a1;font-weight:600">Position</div><div style="font-size:22px;font-weight:800;font-family:'JetBrains Mono',monospace">${tcur.pos}</div></div>
      <div style="text-align:center"><div style="font-size:11px;color:#8b93a1;font-weight:600">Points</div><div style="font-size:22px;font-weight:800;font-family:'JetBrains Mono',monospace">${tcur.pts}</div></div>
      <div style="text-align:center"><div style="font-size:11px;color:#8b93a1;font-weight:600">Goal diff</div><div style="font-size:22px;font-weight:800;font-family:'JetBrains Mono',monospace;color:#19c37d">${tcur.gd}</div></div>
    </div>
  </div>

  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:18px">
    <div class="card">
      <div style="font-size:11.5px;color:#8b93a1;font-weight:600;margin-bottom:11px">Form · last 5</div>
      <div style="display:flex;gap:6px">${formL5}</div>
    </div>
    <div class="card">
      <div style="font-size:11.5px;color:#8b93a1;font-weight:600;margin-bottom:11px">Form · last 10</div>
      <div style="display:flex;gap:4px;flex-wrap:wrap">${formL10}</div>
    </div>
    <div class="card">
      <div style="font-size:11.5px;color:#8b93a1;font-weight:600;margin-bottom:9px">Home record</div>
      <div style="font-size:21px;font-weight:800;font-family:'JetBrains Mono',monospace">${tcur.home}</div>
      <div style="font-size:10.5px;color:#5d6675;margin-top:4px">W · D · L</div>
    </div>
    <div class="card">
      <div style="font-size:11.5px;color:#8b93a1;font-weight:600;margin-bottom:9px">Away record</div>
      <div style="font-size:21px;font-weight:800;font-family:'JetBrains Mono',monospace">${tcur.away}</div>
      <div style="font-size:10.5px;color:#5d6675;margin-top:4px">W · D · L</div>
    </div>
  </div>

  <div style="display:grid;grid-template-columns:1fr 320px;gap:18px;align-items:start">
    <div class="card-lg">
      <div style="font-size:13.5px;font-weight:800;margin-bottom:18px">Performance Metrics</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px 28px">${statsHtml}</div>
    </div>

    <div style="display:flex;flex-direction:column;gap:18px">
      <div class="card-lg" style="padding:20px">
        <div style="font-size:13.5px;font-weight:800;margin-bottom:5px">xG Trend</div>
        <div style="font-size:11px;color:#8b93a1;margin-bottom:14px">Rolling xG difference · last 10</div>
        <svg viewBox="0 0 240 80" style="width:100%;height:90px;overflow:visible">
          <line x1="6" y1="40" x2="234" y2="40" stroke="rgba(255,255,255,0.07)" stroke-width="1" stroke-dasharray="3 4"/>
          <polyline points="${xgArea}" fill="rgba(245,165,36,0.10)" stroke="none"/>
          <polyline points="${xgPts}" fill="none" stroke="#f5a524" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <div class="card-lg" style="padding:20px">
        <div style="font-size:13.5px;font-weight:800;margin-bottom:14px">Home vs Away split</div>
        <div style="display:flex;flex-direction:column;gap:14px">
          <div>
            <div style="display:flex;justify-content:space-between;margin-bottom:6px"><span style="font-size:12px;color:#9aa3b2">Home PPG</span><span style="font-size:12.5px;font-weight:800;font-family:'JetBrains Mono',monospace">${tcur.homePPG}</span></div>
            <div style="height:7px;border-radius:4px;background:#0a0d13;overflow:hidden"><div style="width:${homeBarPct}%;height:100%;background:${A}"></div></div>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;margin-bottom:6px"><span style="font-size:12px;color:#9aa3b2">Away PPG</span><span style="font-size:12.5px;font-weight:800;font-family:'JetBrains Mono',monospace">${tcur.awayPPG}</span></div>
            <div style="height:7px;border-radius:4px;background:#0a0d13;overflow:hidden"><div style="width:${awayBarPct}%;height:100%;background:${B}"></div></div>
          </div>
        </div>
      </div>
    </div>
  </div>
  `;
}
