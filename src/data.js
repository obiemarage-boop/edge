export const A = '#f5a524', G = '#19c37d', R = '#f6465d', B = '#5b8def', GR = '#3a424f';

export const teams = {
  ARS: { name: 'Arsenal', short: 'ARS', c: '#e02d3c' },
  TOT: { name: 'Tottenham', short: 'TOT', c: '#2f4a96' },
  MCI: { name: 'Man City', short: 'MCI', c: '#3b9ad6' },
  LIV: { name: 'Liverpool', short: 'LIV', c: '#d8434f' },
  NEW: { name: 'Newcastle', short: 'NEW', c: '#454d5c' },
  AVL: { name: 'Aston Villa', short: 'AVL', c: '#7c2649' },
  BHA: { name: 'Brighton', short: 'BHA', c: '#1f6fc4' },
  WHU: { name: 'West Ham', short: 'WHU', c: '#7a2a3d' },
  CHE: { name: 'Chelsea', short: 'CHE', c: '#2747b8' },
  MUN: { name: 'Man United', short: 'MUN', c: '#d33b34' },
  BOU: { name: 'Bournemouth', short: 'BOU', c: '#cc2230' },
  CRY: { name: 'Crystal Palace', short: 'CRY', c: '#2456a8' },
};

export const base = [
  { id: 'm1', time: '12:30', comp: 'Premier League', venue: 'Emirates Stadium', h: 'ARS', a: 'TOT', xgH: 1.9, xgA: 1.1, vi: 0 },
  { id: 'm2', time: '15:00', comp: 'Premier League', venue: 'Etihad Stadium', h: 'MCI', a: 'LIV', xgH: 1.7, xgA: 1.45, vi: 2 },
  { id: 'm3', time: '15:00', comp: 'Premier League', venue: "St James' Park", h: 'NEW', a: 'AVL', xgH: 1.6, xgA: 1.3, vi: 1 },
  { id: 'm4', time: '15:00', comp: 'Premier League', venue: 'Amex Stadium', h: 'BHA', a: 'WHU', xgH: 1.75, xgA: 1.15, vi: 0 },
  { id: 'm5', time: '17:30', comp: 'Premier League', venue: 'Stamford Bridge', h: 'CHE', a: 'MUN', xgH: 1.5, xgA: 1.3, vi: 1 },
  { id: 'm6', time: '20:00', comp: 'Premier League', venue: 'Vitality Stadium', h: 'BOU', a: 'CRY', xgH: 1.35, xgA: 1.45, vi: 2 },
];

export const formMap = {
  ARS: ['W', 'W', 'D', 'W', 'L'], MCI: ['W', 'D', 'W', 'W', 'W'], NEW: ['D', 'W', 'L', 'W', 'D'],
  BHA: ['W', 'L', 'W', 'D', 'W'], CHE: ['D', 'W', 'D', 'L', 'W'], BOU: ['L', 'D', 'W', 'L', 'D'],
  TOT: ['L', 'D', 'W', 'L', 'W'], LIV: ['W', 'W', 'W', 'D', 'W'], AVL: ['W', 'L', 'D', 'W', 'L'],
  WHU: ['L', 'L', 'D', 'W', 'L'], MUN: ['D', 'L', 'W', 'W', 'D'], CRY: ['D', 'W', 'L', 'D', 'W'],
};

function sd(label, value, rank, bar, good) {
  return { label, value, rank, rankColor: good ? G : '#5d6675', barColor: good ? G : A, bar };
}

export const teamData = {
  ARS: { pos: '2nd', pts: '74', gd: '+45', formL5: ['W', 'W', 'D', 'W', 'W'], formL10: ['W', 'W', 'D', 'W', 'W', 'L', 'W', 'D', 'W', 'W'], home: '16-2-1', away: '10-4-5', homePPG: '2.63', awayPPG: '1.79', xg: [0.4, 0.9, 0.6, 1.1, 0.8, 1.3, 0.7, 1.0, 1.2, 0.9],
    stats: [
      sd('Avg goals scored', '2.34', '#2', 78, true), sd('Avg goals conceded', '0.76', '#1', 86, true), sd('Clean sheets', '18', '#1', 82, true),
      sd('BTTS frequency', '42%', '#16', 42, false), sd('Over 2.5 frequency', '61%', '#7', 61, false), sd('Under 2.5 frequency', '39%', '#14', 39, false),
      sd('Corners / match', '6.8', '#3', 70, false), sd('Cards / match', '1.6', '#5', 32, true), sd('Possession', '58%', '#3', 58, false), sd('Shots on target', '6.4', '#2', 74, true),
    ] },
  TOT: { pos: '17th', pts: '38', gd: '-1', formL5: ['L', 'D', 'W', 'L', 'W'], formL10: ['L', 'D', 'W', 'L', 'W', 'L', 'W', 'D', 'L', 'L'], home: '8-4-7', away: '4-3-12', homePPG: '1.47', awayPPG: '0.79', xg: [0.6, -0.2, 0.4, -0.5, 0.3, -0.3, 0.5, 0.1, -0.4, 0.2],
    stats: [
      sd('Avg goals scored', '1.74', '#9', 58, false), sd('Avg goals conceded', '1.66', '#16', 38, false), sd('Clean sheets', '7', '#15', 32, false),
      sd('BTTS frequency', '63%', '#3', 63, false), sd('Over 2.5 frequency', '66%', '#4', 66, false), sd('Under 2.5 frequency', '34%', '#17', 34, false),
      sd('Corners / match', '5.9', '#8', 60, false), sd('Cards / match', '2.1', '#12', 46, false), sd('Possession', '53%', '#7', 53, false), sd('Shots on target', '5.1', '#9', 56, false),
    ] },
  MCI: { pos: '3rd', pts: '71', gd: '+28', formL5: ['W', 'D', 'W', 'W', 'W'], formL10: ['W', 'D', 'W', 'W', 'W', 'L', 'D', 'W', 'W', 'W'], home: '14-3-2', away: '8-5-6', homePPG: '2.37', awayPPG: '1.53', xg: [0.8, 0.5, 1.0, 0.6, 0.9, 0.4, 1.1, 0.7, 0.8, 1.0],
    stats: [
      sd('Avg goals scored', '2.21', '#3', 74, true), sd('Avg goals conceded', '1.05', '#5', 66, true), sd('Clean sheets', '13', '#5', 62, true),
      sd('BTTS frequency', '55%', '#10', 55, false), sd('Over 2.5 frequency', '63%', '#6', 63, false), sd('Under 2.5 frequency', '37%', '#15', 37, false),
      sd('Corners / match', '7.2', '#1', 82, false), sd('Cards / match', '1.5', '#3', 30, true), sd('Possession', '64%', '#1', 64, true), sd('Shots on target', '6.7', '#1', 80, true),
    ] },
  LIV: { pos: '1st', pts: '84', gd: '+45', formL5: ['W', 'W', 'W', 'D', 'W'], formL10: ['W', 'W', 'W', 'D', 'W', 'W', 'D', 'W', 'W', 'W'], home: '17-1-1', away: '11-3-5', homePPG: '2.74', awayPPG: '1.89', xg: [0.9, 1.0, 0.7, 1.2, 0.8, 1.1, 0.9, 1.3, 1.0, 1.2],
    stats: [
      sd('Avg goals scored', '2.39', '#1', 82, true), sd('Avg goals conceded', '0.84', '#2', 82, true), sd('Clean sheets', '16', '#2', 76, true),
      sd('BTTS frequency', '47%', '#13', 47, false), sd('Over 2.5 frequency', '58%', '#9', 58, false), sd('Under 2.5 frequency', '42%', '#11', 42, false),
      sd('Corners / match', '6.5', '#4', 68, false), sd('Cards / match', '1.7', '#6', 34, true), sd('Possession', '59%', '#2', 59, true), sd('Shots on target', '6.9', '#1', 84, true),
    ] },
};

export const hSeries = [2.30, 2.26, 2.21, 2.18, 2.12, 2.08, 2.05];
export const aSeries = [3.75, 3.85, 3.92, 4.00, 4.08, 4.15, 4.20];

function fact(n) { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; }
export function pois(k, l) { return Math.exp(-l) * Math.pow(l, k) / fact(k); }

export function compute(m) {
  const lh = m.xgH, la = m.xgA;
  let ph = 0, pd = 0, pa = 0;
  for (let i = 0; i <= 9; i++) {
    for (let j = 0; j <= 9; j++) {
      const p = pois(i, lh) * pois(j, la);
      if (i > j) ph += p; else if (i === j) pd += p; else pa += p;
    }
  }
  let H = Math.round(ph * 100), D = Math.round(pd * 100), Aw = 100 - H - D;
  const arr = [H, D, Aw], mx = Math.max(H, D, Aw), mi = arr.indexOf(mx);
  const conf = Math.min(92, Math.round(47 + (mx - 33) * 0.95));
  const totL = lh + la;
  const over = k => { let c = 0; for (let t = 0; t <= k; t++) c += pois(t, totL); return Math.round((1 - c) * 100); };
  const btts = Math.round((1 - Math.exp(-lh)) * (1 - Math.exp(-la)) * 100);
  return { H, D, A: Aw, mi, conf, lh, la, o15: over(1), o25: over(2), o35: over(3), u25: 100 - over(2), btts };
}

export function market1x2(c, vi) {
  const model = [c.H, c.D, c.A];
  const imp = model.slice();
  imp[vi] -= 7;
  [0, 1, 2].forEach(i => { if (i !== vi) imp[i] += 3.5; });
  const impM = imp.map(x => x * 1.05);
  const odds = impM.map(x => (100 / x).toFixed(2));
  const edge = model.map((x, i) => Math.round(x - impM[i]));
  return { odds, implied: impM.map(x => Math.round(x)), edge };
}

// Converts normalized fixtures from the /api/fixtures function (real team
// names/TLAs from football-data.org) into this app's fixture shape. Real
// xG isn't available on the free tier, so live fixtures get a neutral
// placeholder xG and rely on score/status instead of model predictions.
// Fixtures whose teams aren't in the local `teams` dict (no color/short
// code on file) are dropped rather than rendered with broken styling.
export function normalizeLiveFixtures(liveFixtures) {
  if (!Array.isArray(liveFixtures)) return [];
  return liveFixtures
    .filter(f => teams[f.home?.code] && teams[f.away?.code])
    .map(f => ({
      id: f.id,
      time: new Date(f.utcDate).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
      comp: f.compId,
      compId: f.compId,
      venue: f.venue || '',
      h: f.home.code,
      a: f.away.code,
      xgH: 1.4,
      xgA: 1.2,
      vi: 0,
      live: true,
      status: f.status,
      scoreHome: f.scoreHome,
      scoreAway: f.scoreAway,
    }));
}

export function edgeColor(e) { return e >= 3 ? G : e <= -3 ? R : '#8b93a1'; }
export function edgeText(e) { return (e > 0 ? '+' : '') + e + '%'; }

export function toPts(series, omin, omax) {
  return series.map((v, i) => `${(8 + i / (series.length - 1) * 224).toFixed(1)},${(62 - (v - omin) / (omax - omin) * 52).toFixed(1)}`).join(' ');
}
