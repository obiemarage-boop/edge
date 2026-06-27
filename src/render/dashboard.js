import { A, G, B, GR, base, teams, compute, market1x2, hSeries, aSeries, toPts } from '../data.js';
import { esc, monoBadge } from '../shared.js';
import { pathFor } from '../router.js';

const COMP_LABEL = { PL: 'Premier League', LL: 'La Liga', SA: 'Serie A', BL: 'Bundesliga', L1: 'Ligue 1', UCL: 'Champions League' };
function compLabel(c) { return COMP_LABEL[c] || c; }

function buildMatches(fixtures) {
  return fixtures.map(m => {
    const h = teams[m.h], a = teams[m.a], c = compute(m), mk = market1x2(c, m.vi);
    const vName = ['Home', 'Draw', 'Away'][m.vi];
    return { m, h, a, c, mk, vName };
  });
}

export function renderDashboard(lastMatchId, fixtures = base, isLive = false) {
  const matches = buildMatches(fixtures);
  const avgConf = Math.round(matches.reduce((s, x) => s + x.c.conf, 0) / matches.length);
  const valueRows = matches.filter(x => x.mk.edge[x.m.vi] >= 3);
  const avgGoals = (fixtures.reduce((s, m) => s + m.xgH + m.xgA, 0) / fixtures.length).toFixed(1);

  const kpis = [
    { label: 'Avg model confidence', value: avgConf + '%', delta: '+3.1', deltaColor: G, sub: 'ensemble agreement' },
    { label: 'Value bets found', value: String(valueRows.length), delta: 'edge ≥3%', deltaColor: A, sub: 'model vs implied' },
    { label: 'Predicted goals / match', value: avgGoals, delta: 'xG sum', deltaColor: '#8b93a1', sub: 'expected total' },
    { label: 'Calibration · Brier', value: '0.182', delta: '-0.004', deltaColor: G, sub: 'lower is better' },
  ];

  const valuePicks = valueRows
    .map(x => ({ short: x.h.short, h: x.h, fixture: `${x.h.name} v ${x.a.name}`, market: x.vName + ' Win', odds: x.mk.odds[x.m.vi], edge: x.mk.edge[x.m.vi] }))
    .sort((p, q) => q.edge - p.edge)
    .slice(0, 4);

  const sel = base.find(b => b.id === lastMatchId) || base[0];
  const selH = teams[sel.h], selA = teams[sel.a];
  const allO = [...hSeries, ...aSeries], omin = Math.min(...allO) - 0.3, omax = Math.max(...allO) + 0.3;

  const kpiHtml = kpis.map(k => `
    <div class="card">
      <div style="font-size:11.5px;color:#8b93a1;font-weight:600;margin-bottom:10px">${esc(k.label)}</div>
      <div style="display:flex;align-items:baseline;gap:9px">
        <div style="font-size:27px;font-weight:800;font-family:'JetBrains Mono',monospace;letter-spacing:-0.02em">${esc(k.value)}</div>
        <div style="font-size:11px;font-weight:700;color:${k.deltaColor}">${esc(k.delta)}</div>
      </div>
      <div style="font-size:11px;color:#5d6675;margin-top:6px">${esc(k.sub)}</div>
    </div>`).join('');

  const matchHtml = matches.map(({ m, h, a, c, mk, vName }) => {
    const labels = [{ k: '1', v: c.H }, { k: 'X', v: c.D }, { k: '2', v: c.A }].map((l, i) => `
      <div style="flex:1;display:flex;align-items:center;gap:7px">
        <span style="font-size:11px;font-weight:700;color:#5d6675;width:11px">${l.k}</span>
        <span style="font-size:14px;font-weight:800;font-family:'JetBrains Mono',monospace;color:${i === c.mi ? A : '#8b93a1'}">${l.v}%</span>
      </div>`).join('');
    const isValue = mk.edge[m.vi] >= 3;
    const valueText = `${vName} ${mk.odds[m.vi]} (+${mk.edge[m.vi]}%)`;
    const inPlay = m.live && (m.status === 'IN_PLAY' || m.status === 'PAUSED');
    const finished = m.live && m.status === 'FINISHED';
    return `
    <a class="match-card" href="${pathFor('match', { matchId: m.id })}">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px">
        ${inPlay
          ? `<span style="display:flex;align-items:center;gap:5px;font-size:11px;font-weight:800;color:#f6465d"><span style="width:6px;height:6px;border-radius:50%;background:#f6465d;animation:pulse 1.4s infinite"></span>LIVE</span>
             <span style="font-size:13px;font-weight:800;font-family:'JetBrains Mono',monospace">${m.scoreHome ?? 0}-${m.scoreAway ?? 0}</span>`
          : finished
            ? `<span style="font-size:11px;font-weight:700;color:#5d6675">FT</span><span style="font-size:13px;font-weight:800;font-family:'JetBrains Mono',monospace">${m.scoreHome ?? 0}-${m.scoreAway ?? 0}</span>`
            : `<span style="font-size:11.5px;font-weight:700;color:#f5a524;font-family:'JetBrains Mono',monospace">${m.time}</span>`}
        <span style="font-size:11px;color:#5d6675">${compLabel(m.comp)}</span>
        ${isValue ? `<span style="margin-left:auto;display:flex;align-items:center;gap:6px;background:rgba(25,195,125,0.13);color:#19c37d;font-size:11px;font-weight:800;padding:4px 9px;border-radius:7px">VALUE · ${esc(valueText)}</span>` : ''}
      </div>
      <div style="display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:14px;margin-bottom:16px">
        <div style="display:flex;align-items:center;gap:11px">
          ${monoBadge(h, 34)}
          <span style="font-size:16px;font-weight:700">${esc(h.name)}</span>
        </div>
        <div style="font-size:12px;font-weight:700;color:#5d6675;font-family:'JetBrains Mono',monospace">vs</div>
        <div style="display:flex;align-items:center;gap:11px;justify-content:flex-end">
          <span style="font-size:16px;font-weight:700">${esc(a.name)}</span>
          ${monoBadge(a, 34)}
        </div>
      </div>
      <div style="display:flex;height:8px;border-radius:5px;overflow:hidden;margin-bottom:10px;background:#0a0d13">
        <div style="width:${c.H}%;background:${A}"></div>
        <div style="width:${c.D}%;background:${GR}"></div>
        <div style="width:${c.A}%;background:${B}"></div>
      </div>
      <div style="display:flex;gap:10px;margin-bottom:14px">${labels}</div>
      <div style="display:flex;gap:18px;border-top:1px solid rgba(255,255,255,0.05);padding-top:13px">
        <div style="display:flex;flex-direction:column;gap:2px"><span style="font-size:10.5px;color:#5d6675;font-weight:600">xG</span><span style="font-size:13px;font-weight:700;font-family:'JetBrains Mono',monospace">${m.xgH.toFixed(1)} – ${m.xgA.toFixed(1)}</span></div>
        <div style="display:flex;flex-direction:column;gap:2px"><span style="font-size:10.5px;color:#5d6675;font-weight:600">BTTS</span><span style="font-size:13px;font-weight:700;font-family:'JetBrains Mono',monospace">${c.btts}%</span></div>
        <div style="display:flex;flex-direction:column;gap:2px"><span style="font-size:10.5px;color:#5d6675;font-weight:600">Over 2.5</span><span style="font-size:13px;font-weight:700;font-family:'JetBrains Mono',monospace">${c.o25}%</span></div>
        <div style="margin-left:auto;display:flex;flex-direction:column;gap:3px;align-items:flex-end">
          <span style="font-size:10.5px;color:#5d6675;font-weight:600">Confidence</span>
          <div style="display:flex;align-items:center;gap:8px"><div style="width:54px;height:5px;border-radius:3px;background:#0a0d13;overflow:hidden"><div style="width:${c.conf}%;height:100%;background:${A}"></div></div><span style="font-size:12px;font-weight:800;font-family:'JetBrains Mono',monospace;color:#f5a524">${c.conf}%</span></div>
        </div>
      </div>
    </a>`;
  }).join('');

  const valuePicksHtml = valuePicks.map(p => `
    <div style="display:flex;align-items:center;gap:11px">
      ${monoBadge(p.h, 30)}
      <div style="min-width:0;flex:1">
        <div style="font-size:12.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(p.fixture)}</div>
        <div style="font-size:11px;color:#8b93a1;margin-top:1px">${esc(p.market)} · ${p.odds}</div>
      </div>
      <div style="text-align:right;flex-shrink:0">
        <div style="font-size:13px;font-weight:800;color:#19c37d;font-family:'JetBrains Mono',monospace">+${p.edge}%</div>
        <div style="font-size:10px;color:#5d6675">edge</div>
      </div>
    </div>`).join('');

  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return `
  <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:22px;flex-wrap:wrap;gap:14px">
    <div>
      <div style="font-size:25px;font-weight:800;letter-spacing:-0.02em">Today's Matches</div>
      <div style="font-size:13px;color:#8b93a1;margin-top:4px">${today} · ${fixtures.length} fixture${fixtures.length === 1 ? '' : 's'} ${isLive ? 'live' : 'modelled'} · ${isLive ? 'football-data.org' : 'ensemble confidence weighted'}</div>
    </div>
    <div style="display:flex;gap:10px">
      <div class="btn-ghost">Export report</div>
      <div class="btn-amber">Retrain models</div>
    </div>
  </div>

  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:20px">${kpiHtml}</div>

  <div style="display:grid;grid-template-columns:1fr 340px;gap:18px;align-items:start">
    <div style="display:flex;flex-direction:column;gap:14px">${matchHtml}</div>

    <div style="display:flex;flex-direction:column;gap:18px;position:sticky;top:84px">
      <div class="card">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:15px">
          <span style="width:6px;height:6px;border-radius:50%;background:#19c37d"></span>
          <span style="font-size:13.5px;font-weight:800">Top Value Picks</span>
          <span style="margin-left:auto;font-size:11px;color:#5d6675">model vs market</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:11px">${valuePicksHtml}</div>
      </div>

      <div class="card">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
          <span style="font-size:13.5px;font-weight:800">Odds Movement</span>
          <span style="margin-left:auto;font-size:11px;color:#5d6675">${selH.short} v ${selA.short}</span>
        </div>
        <div style="font-size:11px;color:#8b93a1;margin-bottom:12px">Home drifting in · 7-day market</div>
        <svg viewBox="0 0 240 72" style="width:100%;height:86px;overflow:visible">
          <line x1="8" y1="62" x2="232" y2="62" stroke="rgba(255,255,255,0.07)" stroke-width="1"/>
          <line x1="8" y1="35" x2="232" y2="35" stroke="rgba(255,255,255,0.05)" stroke-width="1" stroke-dasharray="3 4"/>
          <polyline points="${toPts(hSeries, omin, omax)}" fill="none" stroke="#f5a524" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline points="${toPts(aSeries, omin, omax)}" fill="none" stroke="#5b8def" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>
        </svg>
        <div style="display:flex;gap:16px;margin-top:10px">
          <div style="display:flex;align-items:center;gap:6px"><span style="width:9px;height:3px;border-radius:2px;background:#f5a524"></span><span style="font-size:11px;color:#9aa3b2">Home ${hSeries[hSeries.length - 1].toFixed(2)}</span></div>
          <div style="display:flex;align-items:center;gap:6px"><span style="width:9px;height:3px;border-radius:2px;background:#5b8def"></span><span style="font-size:11px;color:#9aa3b2">Away ${aSeries[aSeries.length - 1].toFixed(2)}</span></div>
        </div>
      </div>

      <div class="card">
        <div style="font-size:13.5px;font-weight:800;margin-bottom:14px">Model Diagnostics</div>
        <div style="display:flex;flex-direction:column;gap:13px">
          <div style="display:flex;align-items:center;justify-content:space-between"><span style="font-size:12px;color:#9aa3b2">Brier score</span><span style="font-size:12.5px;font-weight:800;font-family:'JetBrains Mono',monospace">0.182</span></div>
          <div style="display:flex;align-items:center;justify-content:space-between"><span style="font-size:12px;color:#9aa3b2">Log loss</span><span style="font-size:12.5px;font-weight:800;font-family:'JetBrains Mono',monospace">0.541</span></div>
          <div style="display:flex;align-items:center;justify-content:space-between"><span style="font-size:12px;color:#9aa3b2">1X2 accuracy (2024/25)</span><span style="font-size:12.5px;font-weight:800;font-family:'JetBrains Mono',monospace;color:#19c37d">54.3%</span></div>
          <div style="display:flex;align-items:center;justify-content:space-between"><span style="font-size:12px;color:#9aa3b2">ROI sim · flat 1u</span><span style="font-size:12.5px;font-weight:800;font-family:'JetBrains Mono',monospace;color:#19c37d">+6.8%</span></div>
        </div>
      </div>
    </div>
  </div>
  <div class="disclaimer">For research and informational analysis only. Estimates are model probabilities, not guarantees of outcome. No proprietary bookmaker data is accessed. Please gamble responsibly.</div>
  `;
}
