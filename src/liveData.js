// Client-side wrapper around the /api/fixtures Netlify Function. Falls back
// to null on any failure (network, 501 missing API key, bad JSON) so callers
// can fall back to the static sample fixtures in data.js without crashing.

const ENDPOINT = '/api/fixtures';
const POLL_MS = 60_000;

export async function fetchLiveFixtures() {
  try {
    const res = await fetch(ENDPOINT);
    if (!res.ok) return null;
    const json = await res.json();
    return json.fixtures || null;
  } catch {
    return null;
  }
}

export function pollLiveFixtures(onUpdate) {
  let stopped = false;

  async function tick() {
    if (stopped) return;
    const fixtures = await fetchLiveFixtures();
    if (!stopped) onUpdate(fixtures);
  }

  tick();
  const handle = setInterval(tick, POLL_MS);
  return () => { stopped = true; clearInterval(handle); };
}
