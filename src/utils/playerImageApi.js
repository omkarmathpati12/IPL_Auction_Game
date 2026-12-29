// Multi-API external cricket player fetcher (100% frontend, zero backend, zero paid keys):
// 1. Primary: TheSportsDB public v1 API (strCutout / strThumb + cricket bio)
// 2. Native CORS Fallback: Wikipedia REST v1 Summary API + MediaWiki Action API (origin=*)
// Results are cached in memory & localStorage so each player is fetched only once!

const PHOTO_CACHE_KEY = 'ipl_player_photos_v3';
const BIO_CACHE_KEY = 'ipl_player_bios_v2';
const memoryCache = new Map();
const bioCache = new Map();
const inflight = new Map();

let hydrated = false;
function hydrateCache() {
  if (hydrated || typeof window === 'undefined') return;
  hydrated = true;
  try {
    const raw = localStorage.getItem(PHOTO_CACHE_KEY);
    if (raw) {
      for (const [k, v] of Object.entries(JSON.parse(raw))) {
        memoryCache.set(k, v);
      }
    }
    const rawBio = localStorage.getItem(BIO_CACHE_KEY);
    if (rawBio) {
      for (const [k, v] of Object.entries(JSON.parse(rawBio))) {
        bioCache.set(k, v);
      }
    }
  } catch {
    // Ignore storage errors
  }
}

let saveTimer = null;
function persistCache() {
  if (typeof window === 'undefined') return;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      const obj = {};
      for (const [k, v] of memoryCache.entries()) {
        if (v) obj[k] = v;
      }
      localStorage.setItem(PHOTO_CACHE_KEY, JSON.stringify(obj));

      const bObj = {};
      for (const [k, v] of bioCache.entries()) {
        if (v) bObj[k] = v;
      }
      localStorage.setItem(BIO_CACHE_KEY, JSON.stringify(bObj));
    } catch {
      // Ignore quota errors
    }
  }, 500);
}

export function getCachedPlayerPhoto(player) {
  if (!player) return null;
  hydrateCache();
  if (player.photoUrl) return player.photoUrl;
  return memoryCache.get(player.id) || null;
}

export function getCachedPlayerBio(player) {
  if (!player) return null;
  hydrateCache();
  return bioCache.get(player.id) || null;
}

async function fetchFromTheSportsDB(playerName) {
  try {
    const url = `https://www.thesportsdb.com/api/v1/json/3/searchplayers.php?p=${encodeURIComponent(playerName)}`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    const match = (data?.player || []).find(
      (p) => (p.strSport || '').toLowerCase() === 'cricket'
    );
    if (!match) return null;
    return {
      photo: match.strCutout || match.strThumb || match.strRender || null,
      bio: match.strDescriptionEN ? match.strDescriptionEN.split('. ').slice(0, 1).join('. ') + '.' : null
    };
  } catch {
    return null;
  }
}

async function fetchFromWikipedia(title) {
  try {
    const restUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`;
    const res = await fetch(restUrl, { headers: { Accept: 'application/json' } });
    if (res.ok) {
      const data = await res.json();
      const bio = data?.extract ? data.extract.split('. ').slice(0, 1).join('. ') + '.' : null;
      const thumb = data?.thumbnail?.source || data?.originalimage?.source || null;
      if (thumb || bio) return { photo: thumb, bio };
    }

    const mwUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=pageimages&pithumbsize=360&format=json&origin=*`;
    const res2 = await fetch(mwUrl);
    if (res2.ok) {
      const data2 = await res2.json();
      const pages = data2?.query?.pages;
      if (pages) {
        const first = Object.values(pages)[0];
        const src = first?.thumbnail?.source || null;
        if (src) return { photo: src, bio: null };
      }
    }
    return null;
  } catch {
    return null;
  }
}

export async function fetchPlayerProfile(player) {
  if (!player) return { photo: null, bio: null };
  hydrateCache();
  if (memoryCache.has(player.id) && bioCache.has(player.id)) {
    return { photo: memoryCache.get(player.id), bio: bioCache.get(player.id) };
  }
  if (inflight.has(player.id)) return inflight.get(player.id);

  const title = player.wikiTitle || player.name;
  const promise = (async () => {
    try {
      // Run TheSportsDB + Wikipedia in parallel for fastest photo + bio resolution
      const [sdb, wiki] = await Promise.all([
        fetchFromTheSportsDB(player.name),
        fetchFromWikipedia(title)
      ]);

      const photo = player.photoUrl || sdb?.photo || wiki?.photo || null;
      const bio = wiki?.bio || sdb?.bio || null;

      memoryCache.set(player.id, photo);
      if (bio) bioCache.set(player.id, bio);
      persistCache();
      return { photo, bio };
    } catch {
      return { photo: null, bio: null };
    } finally {
      inflight.delete(player.id);
    }
  })();

  inflight.set(player.id, promise);
  return promise;
}

export async function fetchPlayerPhoto(player) {
  const { photo } = await fetchPlayerProfile(player);
  return photo;
}
