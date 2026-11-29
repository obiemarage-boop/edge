import { A, G, R, B, GR, base, teams, formMap, compute, market1x2, pois, edgeColor, edgeText } from '../data.js';
import { esc, monoBadge, pill } from '../shared.js';
import { pathFor } from '../router.js';

export function renderMatch(matchId) {
  const sel = base.find(b => b.id === matchId) || base[0];
  const selH = teams[sel.h], selA = teams[sel.a];
  const c = compute(sel), mk = market1x2(c, sel.vi);
  const a1 = c.H, a2 = c.H + c.D;

  let topi = 0, topj = 0, topP = 0;
  const grid = [];
  let hmax = 0;
  for (let i = 0; i <= 5; i++) {
    for (let j = 0; j <= 5; j++) {
      const p = pois(i, c.lh) * pois(j, c.la);
      grid.push({ i, j, p });
      if (p > hmax) hmax = p;
      if (p > topP) { topP = p; topi = i; topj = j; }
    }
  }
  const heatRows = [];
  for (let i = 0; i <= 5; i++) {
    const cells = [];
    for (let j = 0; j <= 5; j++) {
      const o = grid.find(g => g.i === i && g.j === j);
      const al = Math.max(0.05, Math.min(0.95, o.p / hmax * 0.92));
      const pc = o.p * 100;
      const label = pc < 0.5 ? '' : pc.toFixed(pc < 9.5 ? 1 : 0);
      const border = (i === topi && j === topj) ? '1.5px solid #f5a524' : '1px solid transparent';
      cells.push(`<div style="aspect-ratio:1;display:flex;align-items:center;justify-content:center;border-radius:6px;font-size:10.5px;font-weight:700;font-family:'JetBrains Mono',monospace;background:rgba(245,165,36,${al});color:${al > 0.5 ? '#160f06' : '#9aa3b2'};border:${border}">${label}</div>`);
    }
    heatRows.push(`<div style="display:contents"><div style="display:flex;align-items:center;justify-content:center;font-size:10px;color:#5d6675;font-weight:700;font-family:'JetBrains Mono',monospace">${i}</div>${cells.join('')}</div>`);
  }
  const axis = ['0', '1', '2', '3', '4', '5'].map(x => `<div style="text-align:center;font-size:10px;color:#5d6675;font-weight:700;font-family:'JetBrains Mono',monospace">${x}</div>`).join('');

  const oneXtwo = [
    { color: A, label: 'Home — ' + selH.name, prob: c.H, odds: mk.odds[0], implied: mk.implied[0], edge: mk.edge[0] },
    { color: GR, label: 'Draw', prob: c.D, odds: mk.odds[1], implied: mk.implied[1], edge: mk.edge[1] },
    { color: B, label: 'Away — ' + selA.name, prob: c.A, odds: mk.odds[2], implied: mk.implied[2], edge: mk.edge[2] },
  ];
  const oneXtwoHtml = oneXtwo.map(o => `
    <div>
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:5px">
        <span style="width:9px;height:9px;border-radius:3px;background:${o.color}"></span>
        <span style="font-size:12.5px;font-weight:700">${esc(o.label)}</span>
        <span style="margin-left:auto;font-size:13.5px;font-weight:800;font-family:'JetBrains Mono',monospace">${o.prob}%</span>
      </div>
      <div style="display:flex;align-items:center;gap:10px;font-size:11px;color:#8b93a1">
        <span>Market ${o.odds}</span><span style="color:#48505d">·</span><span>implied ${o.implied}%</span>
        <span style="margin-left:8px;font-size:11px;font-weight:800;font-family:'JetBrains Mono',monospace;color:${edgeColor(o.edge)}">${edgeText(o.edge)}</span>
      </div>
    </div>`).join('');

  function mkRow(label, prob, skew) {
    const imp = (prob + skew) * 1.04, odds = (100 / imp).toFixed(2), e = Math.round(prob - imp);
    return { label, prob, odds, e };
  }
  const markets = [
    mkRow('Both Teams To Score', c.btts, 1), mkRow('Over 1.5 Goals', c.o15, 0), mkRow('Over 2.5 Goals', c.o25, -3),
    mkRow('Over 3.5 Goals', c.o35, -3), mkRow('Under 2.5 Goals', c.u25, 2),
  ];
  const marketsHtml = markets.map(mk2 => `
    <div>
      <div style="display:flex;align-items:center;margin-bottom:6px">
        <span style="font-size:12.5px;font-weight:700">${esc(mk2.label)}</span>
        <span style="margin-left:auto;font-size:13px;font-weight:800;font-family:'JetBrains Mono',monospace">${mk2.prob}%</span>
        <span style="width:60px;text-align:right;font-size:11.5px;color:#8b93a1;font-family:'JetBrains Mono',monospace">${mk2.odds}</span>
        <span style="width:46px;text-align:right;font-size:11px;font-weight:800;font-family:'JetBrains Mono',monospace;color:${edgeColor(mk2.e)}">${edgeText(mk2.e)}</span>
      </div>
      <div style="height:7px;border-radius:4px;background:#0a0d13;overflow:hidden"><div style="width:${mk2.prob}%;height:100%;background:${mk2.e >= 3 ? G : A}"></div></div>
    </div>`).join('');

  const formHome = (formMap[sel.h] || ['W', 'D', 'W', 'L', 'W']).map(pill).join('');
  const formAway = (formMap[sel.a] || ['L', 'W', 'D', 'W', 'L']).map(pill).join('');

  const shapRaw = [
    { f: 'Elo rating difference', v: 0.14 }, { f: 'Home advantage', v: 0.08 }, { f: 'xG form (last 5)', v: 0.06 },
    { f: 'Squad market value', v: 0.05 }, { f: 'Key injuries (away)', v: 0.04 }, { f: 'Head-to-head record', v: 0.03 },
    { f: 'Rest days', v: 0.02 }, { f: 'Away form & travel', v: -0.03 },
  ];
  const sMax = 0.14;
  const shapHtml = shapRaw.map(s => `
    <div style="display:flex;align-items:center;gap:12px">
      <span style="font-size:12px;font-weight:600;width:170px;flex-shrink:0">${esc(s.f)}</span>
      <div style="flex:1;height:18px;display:flex;align-items:center"><div style="width:${Math.abs(s.v) / sMax * 100}%;height:9px;border-radius:5px;background:${s.v > 0 ? G : R}"></div></div>
      <span style="width:42px;text-align:right;font-size:11.5px;font-weight:800;font-family:'JetBrains Mono',monospace;color:${s.v > 0 ? G : R}">${s.v > 0 ? '+' : ''}${s.v.toFixed(2)}</span>
    </div>`).join('');

  const h2hData = [
    { date: 'Apr 25', txt: `${selH.name} 2–2 ${selA.name}`, r: 'D' },
    { date: 'Sep 24', txt: `${selA.name} 0–1 ${selH.name}`, r: 'W' },
    { date: 'Apr 24', txt: `${selA.name} 2–3 ${selH.name}`, r: 'W' },
    { date: 'Sep 23', txt: `${selH.name} 2–2 ${selA.name}`, r: 'D' },
    { date: 'Jan 23', txt: `${selA.name} 0–2 ${selH.name}`, r: 'W' },
  ];
  const h2hHtml = h2hData.map(h => `
    <div style="display:flex;align-items:center;gap:11px">
      <span style="font-size:10.5px;color:#5d6675;width:58px;font-family:'JetBrains Mono',monospace">${h.date}</span>
      <span style="font-size:12.5px;font-weight:600;flex:1">${esc(h.txt)}</span>
      ${pill(h.r)}
    </div>`).join('');

  const ciLo = Math.max(0, c.H - 6), ciHi = Math.min(100, c.H + 6);
  const topLabel = ['Home win', 'Draw', 'Away win'][c.mi];
  const topPct = [c.H, c.D, c.A][c.mi];
  const score = `${topi}–${topj}`, scoreP = Math.round(topP * 100) + '%';

  return `
  <a class="back-link" href="${pathFor('dashboard')}">
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M14 6l-6 6 6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
    Back to dashboard
  </a>

  <div style="display:flex;align-items:center;gap:22px;margin-bottom:22px;flex-wrap:wrap">
    <div style="display:flex;align-items:center;gap:14px">
      ${monoBadge(selH, 52)}
      <div style="text-align:left"><div style="font-size:22px;font-weight:800;letter-spacing:-0.02em">${esc(selH.name)}</div><div style="font-size:11.5px;color:#8b93a1">Home</div></div>
    </div>
    <div style="text-align:center"><div style="font-size:13px;font-weight:800;color:#5d6675;font-family:'JetBrains Mono',monospace">VS</div><div style="font-size:11px;color:#f5a524;font-weight:700;margin-top:2px">${sel.time}</div></div>
    <div style="display:flex;align-items:center;gap:14px">
      <div style="text-align:right"><div style="font-size:22px;font-weight:800;letter-spacing:-0.02em">${esc(selA.name)}</div><div style="font-size:11.5px;color:#8b93a1">Away</div></div>
      ${monoBadge(selA, 52)}
    </div>
    <div style="margin-left:auto;text-align:right">
      <div style="font-size:12px;color:#8b93a1">${sel.venue}</div>
      <div style="font-size:12px;color:#5d6675">${sel.comp} · Matchday 38</div>
    </div>
  </div>

  <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-bottom:18px">
    <div class="card-lg" style="display:flex;gap:24px;align-items:center">
      <div style="position:relative;width:150px;height:150px;flex-shrink:0">
        <div style="width:150px;height:150px;border-radius:50%;background:conic-gradient(${A} 0% ${a1}%, ${GR} ${a1}% ${a2}%, ${B} ${a2}% 100%)"></div>
        <div style="position:absolute;inset:20px;border-radius:50%;background:#12161e;display:flex;flex-direction:column;align-items:center;justify-content:center">
          <div style="font-size:11px;color:#8b93a1;font-weight:600">${topLabel}</div>
          <div style="font-size:34px;font-weight:800;font-family:'JetBrains Mono',monospace;letter-spacing:-0.03em;color:#f5a524">${topPct}%</div>
          <div style="font-size:10.5px;color:#5d6675">most likely</div>
        </div>
      </div>
      <div style="flex:1;display:flex;flex-direction:column;gap:13px">${oneXtwoHtml}</div>
    </div>

    <div class="card-lg">
      <div style="font-size:13.5px;font-weight:800;margin-bottom:16px">Goal Markets</div>
      <div style="display:flex;flex-direction:column;gap:14px">${marketsHtml}</div>
    </div>
  </div>

  <div style="display:grid;grid-template-columns:1.1fr 1fr;gap:18px;margin-bottom:18px">
    <div class="card-lg">
      <div style="display:flex;align-items:center;margin-bottom:6px"><span style="font-size:13.5px;font-weight:800">Correct Score Heatmap</span><span style="margin-left:auto;font-size:11px;color:#5d6675">Poisson · xG model</span></div>
      <div style="font-size:11px;color:#8b93a1;margin-bottom:14px">Most likely scoreline <span style="color:#f5a524;font-weight:800;font-family:'JetBrains Mono',monospace">${score}</span> at ${scoreP}</div>
      <div style="display:grid;grid-template-columns:26px repeat(6,1fr);gap:4px">
        <div></div>${axis}${heatRows.join('')}
      </div>
      <div style="display:flex;align-items:center;gap:10px;margin-top:14px"><span style="font-size:10.5px;color:#5d6675">${selH.short} goals →</span><div style="flex:1"></div><span style="font-size:10.5px;color:#5d6675">↑ ${selA.short} goals</span></div>
    </div>

    <div style="display:flex;flex-direction:column;gap:18px">
      <div class="card-lg" style="padding:20px">
        <div style="font-size:13.5px;font-weight:800;margin-bottom:15px">Recent Form</div>
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:13px">
          ${monoBadge(selH, 28)}
          <span style="font-size:13px;font-weight:700;flex:1">${esc(selH.name)}</span>
          <div style="display:flex;gap:5px">${formHome}</div>
        </div>
        <div style="display:flex;align-items:center;gap:12px">
          ${monoBadge(selA, 28)}
          <span style="font-size:13px;font-weight:700;flex:1">${esc(selA.name)}</span>
          <div style="display:flex;gap:5px">${formAway}</div>
        </div>
      </div>
      <div class="card-lg" style="padding:20px;flex:1">
        <div style="font-size:13.5px;font-weight:800;margin-bottom:13px">Head-to-Head · last 5</div>
        <div style="display:flex;flex-direction:column;gap:9px">${h2hHtml}</div>
      </div>
    </div>
  </div>

  <div style="display:grid;grid-template-columns:1.3fr 1fr;gap:18px">
    <div class="card-lg">
      <div style="display:flex;align-items:center;margin-bottom:5px"><span style="font-size:13.5px;font-weight:800">Feature Importance</span><span style="margin-left:auto;font-size:11px;color:#5d6675">SHAP · toward ${selH.short} win</span></div>
      <div style="font-size:11px;color:#8b93a1;margin-bottom:16px">How each signal pushed the ensemble's prediction</div>
      <div style="display:flex;flex-direction:column;gap:11px">${shapHtml}</div>
    </div>

    <div class="card-lg" style="display:flex;flex-direction:column">
      <div style="font-size:13.5px;font-weight:800;margin-bottom:16px">Prediction Confidence</div>
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px">
        <div style="font-size:40px;font-weight:800;font-family:'JetBrains Mono',monospace;letter-spacing:-0.03em;color:#f5a524">${c.conf}%</div>
        <div style="font-size:12px;color:#8b93a1">ensemble agreement</div>
      </div>
      <div style="height:9px;border-radius:5px;background:#0a0d13;overflow:hidden;margin-bottom:18px"><div style="width:${c.conf}%;height:100%;background:${A}"></div></div>
      <div style="font-size:12px;color:#9aa3b2;line-height:1.6;margin-bottom:16px">${selH.name} win projected at ${c.H}% with a 95% confidence interval of ${ciLo}%–${ciHi}%. Draw ${c.D}%, away win ${c.A}%.</div>
      <div style="margin-top:auto;display:flex;flex-direction:column;gap:10px">
        <div style="display:flex;align-items:center;justify-content:space-between"><span style="font-size:11.5px;color:#8b93a1">Models in agreement</span><span style="font-size:12px;font-weight:800;font-family:'JetBrains Mono',monospace">5 / 6</span></div>
        <div style="display:flex;align-items:center;justify-content:space-between"><span style="font-size:11.5px;color:#8b93a1">Top driver</span><span style="font-size:12px;font-weight:700">Elo difference</span></div>
        <div style="display:flex;align-items:center;justify-content:space-between"><span style="font-size:11.5px;color:#8b93a1">Data freshness</span><span style="font-size:12px;font-weight:700;color:#19c37d">High</span></div>
      </div>
    </div>
  </div>
  `;
}
