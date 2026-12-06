let allMatches = [];
let activeSport = "ALL";
let lastScheduleSignature = "";
let schedulePollTimer = null;
let watchPollTimer = null;

function getApiBaseOrigin() {
  const apiUrl = (window.SITE_CONFIG && window.SITE_CONFIG.apiUrl) || "https://fmsports.universaltokenforall.st/api/schedule";
  try {
    return new URL(apiUrl).origin;
  } catch (e) {
    return "https://fmsports.universaltokenforall.st";
  }
}

function resolveStreamUrl(rawVal) {
  if (!rawVal) return "";
  let str = String(rawVal).trim();

  // Extract src if API returned <iframe src="..."> HTML snippet
  const iframeMatch = str.match(/<iframe[^>]+src=["']([^"']+)["']/i) || str.match(/src=["']([^"']+)["']/i);
  if (iframeMatch && iframeMatch[1]) {
    str = iframeMatch[1].trim();
  }

  if (!str || str === "#" || str.toLowerCase() === "null" || str.toLowerCase() === "undefined") {
    return "";
  }

  if (str.startsWith("//")) {
    return "https:" + str;
  }

  if (/^https?:\/\//i.test(str)) {
    return str;
  }

  const baseOrigin = getApiBaseOrigin();
  if (str.startsWith("/")) {
    return baseOrigin + str;
  }
  if (str.includes("embed") || str.includes("player") || str.includes("stream") || str.includes("watch") || str.includes(".m3u8") || str.includes(".php")) {
    return baseOrigin + "/" + str.replace(/^\.\//, "");
  }

  return "";
}

function findAllUrlsInObject(obj, depth = 0, results = []) {
  if (!obj || depth > 4) return results;
  if (typeof obj === "string") {
    const resolved = resolveStreamUrl(obj);
    if (resolved && !results.some(r => r.url === resolved)) {
      results.push({ name: results.length === 0 ? "Primary" : `HD Server ${results.length + 1}`, url: resolved });
    }
    return results;
  }
  if (Array.isArray(obj)) {
    obj.forEach((item, idx) => {
      if (typeof item === "string") {
        const resolved = resolveStreamUrl(item);
        if (resolved && !results.some(r => r.url === resolved)) {
          results.push({ name: idx === 0 && results.length === 0 ? "Primary" : `HD Server ${results.length + 1}`, url: resolved });
        }
      } else if (item && typeof item === "object") {
        const label = item.name || item.label || item.server || item.title || item.quality || item.channel || "";
        const beforeLen = results.length;
        findAllUrlsInObject(item, depth + 1, results);
        if (label && results.length > beforeLen) {
          results[beforeLen].name = String(label);
        }
      }
    });
    return results;
  }
  if (typeof obj === "object") {
    const priorityKeys = [
      "embed_url", "embedUrl", "embed", "embeds", "iframe", "iframe_url", "iframeUrl",
      "stream_url", "streamUrl", "stream", "streams", "url", "urls", "link", "links",
      "src", "hls", "m3u8", "source", "sources", "servers", "channels", "play_url"
    ];
    const skipKeys = new Set([
      "id", "event_id", "match_id", "title", "name", "sport", "league", "category",
      "status", "time", "start_time", "startTime", "date", "logo", "home_logo", "away_logo",
      "poster", "image", "thumb", "thumbnail", "icon", "banner"
    ]);

    for (const key of priorityKeys) {
      if (obj[key] !== undefined && obj[key] !== null) {
        findAllUrlsInObject(obj[key], depth + 1, results);
      }
    }
    for (const [k, v] of Object.entries(obj)) {
      if (skipKeys.has(k) || priorityKeys.includes(k)) continue;
      if (typeof v === "string" && (v.includes("http") || v.includes("embed") || v.includes("stream") || v.includes(".m3u8") || v.startsWith("/"))) {
        findAllUrlsInObject(v, depth + 1, results);
      } else if (v && typeof v === "object") {
        findAllUrlsInObject(v, depth + 1, results);
      }
    }
  }
  return results;
}

function extractAllArrays(obj, path = "", depth = 0) {
  if (depth > 4 || !obj || typeof obj !== "object") return [];
  if (Array.isArray(obj)) {
    return obj.map(item => ({ ...item, _groupKey: path }));
  }
  let collected = [];
  for (const [k, v] of Object.entries(obj)) {
    if (Array.isArray(v) && v.length > 0 && typeof v[0] === "object") {
      v.forEach(item => collected.push({ ...item, _groupKey: k }));
    } else if (v && typeof v === "object") {
      collected = collected.concat(extractAllArrays(v, k, depth + 1));
    }
  }
  return collected;
}

function extractStreamsFromItem(item) {
  const streams = findAllUrlsInObject(item, 0, []);
  if (streams.length === 0 && (item.id || item.event_id || item.match_id)) {
    const rawId = item.id || item.event_id || item.match_id;
    const baseOrigin = getApiBaseOrigin();
    streams.push({
      name: "Primary",
      url: `${baseOrigin}/embeds.html?id=${encodeURIComponent(rawId)}`
    });
  }
  return streams;
}

function normalizeScheduleData(raw) {
  let list = [];
  if (Array.isArray(raw)) {
    list = raw;
  } else if (raw && typeof raw === "object") {
    list = extractAllArrays(raw);
  }

  return list.map((item, idx) => {
    const home = item.home_team || item.home || item.team1 || item.homeTeam || "";
    const away = item.away_team || item.away || item.team2 || item.awayTeam || "";
    const title = item.title || item.match || item.name || item.event || item.game ||
      (away && home ? `${away} vs ${home}` : `Live Event #${idx + 1}`);

    const sport = (item.sport || item.category || item.sport_name || item._groupKey || "Sports").toString().trim();
    const league = (item.league || item.tournament || item.competition || item.league_name || sport).toString().trim();
    const rawTime = item.time || item.start_time || item.startTime || item.date || item.kickoff || item.timestamp || item.unix || "";
    const status = (item.status || item.state || (item.live ? "live" : "")).toString().toLowerCase();

    const streams = extractStreamsFromItem(item);
    const primaryUrl = streams.length > 0 ? streams[0].url : "";

    return {
      id: String(item.id || item.event_id || item.match_id || idx + 1),
      title,
      sport,
      league,
      rawTime,
      status,
      primaryUrl,
      streams
    };
  });
}

function formatMatchTimes(rawTime) {
  if (!rawTime) return { local: "LIVE / TBD", est: "EST" };
  const num = Number(rawTime);
  const parsed = !isNaN(num) && String(rawTime).trim() !== ""
    ? new Date(num < 1e12 ? num * 1000 : num)
    : new Date(rawTime);

  if (isNaN(parsed.getTime())) {
    return { local: String(rawTime), est: "Scheduled" };
  }
  const local = parsed.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const est = parsed.toLocaleTimeString("en-US", { timeZone: "America/New_York", hour: "2-digit", minute: "2-digit" }) + " EST";
  return { local, est };
}

function buildSportTabs(matches) {
  const tabsEl = document.getElementById("sport-tabs");
  if (!tabsEl) return;
  const sports = ["ALL", ...new Set(matches.map(m => m.sport).filter(Boolean))];
  if (!sports.includes(activeSport)) activeSport = "ALL";
  tabsEl.innerHTML = sports.map(sp => `
    <button class="sport-tab ${sp === activeSport ? "active" : ""}" data-sport="${sp}">
      ${sp === "ALL" ? "All Sports" : sp}
    </button>
  `).join("");

  tabsEl.querySelectorAll(".sport-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      activeSport = btn.getAttribute("data-sport");
      buildSportTabs(allMatches);
      renderMatches();
    });
  });
}

function renderMatches() {
  const container = document.getElementById("schedule-container");
  if (!container) return;
  const searchInput = document.getElementById("search-input");
  const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

  const filtered = allMatches.filter(m => {
    const matchSport = activeSport === "ALL" || m.sport.toLowerCase() === activeSport.toLowerCase();
    const matchQuery = !query ||
      m.title.toLowerCase().includes(query) ||
      m.league.toLowerCase().includes(query) ||
      m.sport.toLowerCase().includes(query);
    return matchSport && matchQuery;
  });

  if (!filtered.length) {
    container.innerHTML = `<div class="status-box">No matches found matching your filter.</div>`;
    return;
  }

  const grouped = {};
  filtered.forEach(m => {
    const key = m.league || m.sport;
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(m);
  });

  container.innerHTML = Object.entries(grouped).map(([league, items]) => `
    <div class="league-section">
      <div class="league-header">
        <span>${league}</span>
        <span class="league-badge">${items.length} Games</span>
      </div>
      ${items.map(m => {
        const times = formatMatchTimes(m.rawTime);
        const isLive = m.status.includes("live") || m.status.includes("in_play") || m.status.includes("started") || m.status === "1";
        const watchParams = new URLSearchParams({
          id: m.id,
          title: m.title,
          league: m.league,
          sport: m.sport,
          time: m.rawTime,
          stream: m.primaryUrl,
          streams: JSON.stringify(m.streams)
        });
        return `
          <a href="watch.html?${watchParams.toString()}" class="match-row">
            <div class="match-left">
              <div class="match-time-box">
                ${isLive ? `<span class="live-pill">● LIVE</span>` : `<span class="time-local">${times.local}</span><span class="time-est">${times.est}</span>`}
              </div>
              <div class="match-info">
                <div class="match-title">${m.title}</div>
                <div class="match-meta">
                  <span>${m.sport}</span>
                  <span>•</span>
                  <span>HD 1080p • ${Math.max(1, m.streams.length)} Server(s)</span>
                </div>
              </div>
            </div>
            <span class="watch-cta">WATCH LIVE ▶</span>
          </a>
        `;
      }).join("")}
    </div>
  `).join("");
}

function loadSamplePreview() {
  allMatches = [
    { id: "demo-1", title: "Kansas City Chiefs vs Buffalo Bills", sport: "NFL", league: "NFL Regular Season", rawTime: new Date().toISOString(), status: "live", primaryUrl: "", streams: [{ name: "Primary", url: "" }] },
    { id: "demo-2", title: "San Francisco 49ers vs Philadelphia Eagles", sport: "NFL", league: "NFL Regular Season", rawTime: new Date(Date.now() + 3600000).toISOString(), status: "upcoming", primaryUrl: "", streams: [{ name: "Primary", url: "" }] },
    { id: "demo-3", title: "Los Angeles Lakers vs Boston Celtics", sport: "NBA", league: "NBA Regular Season", rawTime: new Date(Date.now() + 7200000).toISOString(), status: "upcoming", primaryUrl: "", streams: [{ name: "Primary", url: "" }] }
  ];
  buildSportTabs(allMatches);
  renderMatches();
}

async function fetchWithCorsFallback(apiUrl) {
  const sep = apiUrl.includes("?") ? "&" : "?";
  const freshApiUrl = `${apiUrl}${sep}_t=${Date.now()}`;

  const targets = [
    freshApiUrl,
    `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(freshApiUrl)}`,
    `https://thingproxy.freeboard.io/fetch/${freshApiUrl}`,
    `https://corsproxy.io/?url=${encodeURIComponent(freshApiUrl)}`,
    `https://api.allorigins.win/get?url=${encodeURIComponent(freshApiUrl)}`
  ];

  let lastErr = null;
  for (const target of targets) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 8000);
      const res = await fetch(target, { cache: "no-store", signal: controller.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const text = await res.text();
      const parsed = JSON.parse(text);
      if (parsed && typeof parsed.contents === "string") {
        return JSON.parse(parsed.contents);
      }
      return parsed;
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr || new Error("Network blocked by ISP/Browser");
}

async function loadSchedule(isSilent = false) {
  const container = document.getElementById("schedule-container");
  if (!container) return;
  const apiUrl = (window.SITE_CONFIG && window.SITE_CONFIG.apiUrl) || "https://fmsports.universaltokenforall.st/api/schedule";

  if (!isSilent) {
    container.innerHTML = `<div class="status-box">Fetching live schedule from API...</div>`;
  }

  try {
    const data = await fetchWithCorsFallback(apiUrl);
    const normalized = normalizeScheduleData(data);
    const newSignature = JSON.stringify(normalized);

    try {
      sessionStorage.setItem("cachedMatches", newSignature);
    } catch (e) {}

    if (!normalized.length) {
      if (!isSilent || allMatches.length === 0) {
        container.innerHTML = `<div class="status-box">API connected, but 0 events were returned right now.<br><button class="retry-btn" onclick="loadSchedule(false)">Refresh Feed</button></div>`;
      }
      return;
    }

    if (newSignature !== lastScheduleSignature || !isSilent) {
      lastScheduleSignature = newSignature;
      allMatches = normalized;
      buildSportTabs(allMatches);
      renderMatches();
    }
  } catch (err) {
    if (!isSilent && allMatches.length === 0) {
      container.innerHTML = `
        <div class="status-box">
          <strong>Could not reach API (${apiUrl}).</strong><br>
          <span style="font-size:0.84rem;display:block;margin-top:6px;">
            Browser/ISP blocked the API request (${err.message}).
          </span>
          <button class="retry-btn" onclick="loadSchedule(false)">Retry Loading API</button>
          <button class="demo-btn" onclick="loadSamplePreview()">Preview UI with Sample Matches</button>
        </div>
      `;
    }
  }
}

function startSchedulePolling() {
  if (schedulePollTimer) clearInterval(schedulePollTimer);
  const refreshSec = (window.SITE_CONFIG && window.SITE_CONFIG.autoRefreshSeconds) || 30;
  schedulePollTimer = setInterval(() => {
    if (!document.hidden) {
      loadSchedule(true);
    }
  }, refreshSec * 1000);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && document.getElementById("schedule-container")) {
      loadSchedule(true);
    }
  });
}

async function initWatchPage() {
  const headingEl = document.getElementById("match-heading");
  if (!headingEl) return;

  const params = new URLSearchParams(window.location.search);
  const matchId = params.get("id") || "";
  const matchTitle = params.get("title") || "Live Sports Broadcast";
  const matchLeague = params.get("league") || "Live Sports";
  const matchSport = params.get("sport") || "";
  const directStream = resolveStreamUrl(params.get("stream") || "");

  let activeStreamUrl = "";
  let currentServersSignature = "";
  let activeHlsInstance = null;

  let passedStreams = [];
  try {
    if (params.get("streams")) {
      const parsed = JSON.parse(params.get("streams"));
      if (Array.isArray(parsed)) {
        passedStreams = parsed.map((s, i) => ({
          name: s.name || (i === 0 ? "Primary" : `HD Server ${i + 1}`),
          url: resolveStreamUrl(s.url || "")
        })).filter(s => s.url);
      }
    }
  } catch (e) {}

  headingEl.textContent = matchTitle;
  const subEl = document.getElementById("match-subheading");
  if (subEl) {
    subEl.textContent = `${matchLeague}${matchSport ? " • " + matchSport : ""} • Live HD Stream`;
  }

  function loadStreamIntoPlayer(rawUrl) {
    let url = resolveStreamUrl(rawUrl);
    const box = document.getElementById("player-box");
    const fallbackBar = document.getElementById("player-fallback-bar");
    const directLink = document.getElementById("direct-stream-open");
    if (!box) return;

    if (!url) {
      activeStreamUrl = "";
      if (fallbackBar) fallbackBar.style.display = "none";
      box.innerHTML = `
        <div class="player-placeholder">
          <h3 style="color:#fff;margin-bottom:8px;">Stream Starting Soon</h3>
          <p style="max-width:460px;font-size:0.9rem;color:#94a3b8;">
            Live broadcast links appear automatically 15–30 minutes before kickoff. You can also join our Discord for backup links.
          </p>
        </div>
      `;
      return;
    }

    // Upgrade http:// to https:// if current site is https:// to prevent browser mixed-content block
    if (window.location.protocol === "https:" && url.startsWith("http://")) {
      url = url.replace(/^http:\/\//i, "https://");
    }

    if (activeStreamUrl === url && (box.querySelector("iframe") || box.querySelector("video"))) {
      return;
    }
    activeStreamUrl = url;

    if (activeHlsInstance) {
      try { activeHlsInstance.destroy(); } catch (e) {}
      activeHlsInstance = null;
    }

    if (fallbackBar && directLink) {
      fallbackBar.style.display = "flex";
      directLink.href = url;
    }

    box.innerHTML = "";

    const isDirectVideo = /\.(m3u8|mp4)(\?|$)/i.test(url);
    if (isDirectVideo) {
      const video = document.createElement("video");
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.style.position = "absolute";
      video.style.top = "0";
      video.style.left = "0";
      video.style.width = "100%";
      video.style.height = "100%";
      video.style.background = "#000";
      box.appendChild(video);

      if (url.toLowerCase().includes(".m3u8") && window.Hls && window.Hls.isSupported()) {
        const hls = new window.Hls();
        hls.loadSource(url);
        hls.attachMedia(video);
        activeHlsInstance = hls;
      } else {
        video.src = url;
      }
      return;
    }

    const iframe = document.createElement("iframe");
    iframe.src = url;
    iframe.style.position = "absolute";
    iframe.style.top = "0";
    iframe.style.left = "0";
    iframe.style.width = "100%";
    iframe.style.height = "100%";
    iframe.style.border = "0";
    iframe.style.background = "#000";
    iframe.setAttribute("referrerpolicy", "origin");
    iframe.setAttribute("allowfullscreen", "true");
    iframe.setAttribute("webkitallowfullscreen", "true");
    iframe.setAttribute("mozallowfullscreen", "true");
    iframe.setAttribute("allow", "autoplay *; fullscreen *; encrypted-media *; picture-in-picture *; accelerometer *; gyroscope *; clipboard-write *");
    iframe.setAttribute("loading", "eager");
    box.appendChild(iframe);
  }

  function renderServers(serverList, preserveActiveIfPossible = false) {
    const newSig = JSON.stringify(serverList);
    if (preserveActiveIfPossible && newSig === currentServersSignature) {
      return;
    }
    currentServersSignature = newSig;

    const bar = document.getElementById("server-bar");
    if (!bar) return;
    bar.innerHTML = `<span class="server-label">SERVERS:</span>`;

    let selectedIdx = 0;
    if (preserveActiveIfPossible && activeStreamUrl) {
      const foundIdx = serverList.findIndex(s => s.url === activeStreamUrl);
      if (foundIdx !== -1) selectedIdx = foundIdx;
    }

    serverList.forEach((srv, index) => {
      const btn = document.createElement("button");
      btn.className = "server-btn" + (index === selectedIdx ? " active" : "");
      btn.textContent = srv.name || (index === 0 ? "Primary" : `HD Server ${index + 1}`);
      btn.onclick = () => {
        bar.querySelectorAll(".server-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        loadStreamIntoPlayer(srv.url);
      };
      bar.appendChild(btn);
    });

    if (serverList.length > 0) {
      loadStreamIntoPlayer(serverList[selectedIdx].url);
    } else {
      loadStreamIntoPlayer("");
    }
  }

  async function syncMatchFromBackend(preserveActive = true) {
    try {
      const apiUrl = (window.SITE_CONFIG && window.SITE_CONFIG.apiUrl) || "https://fmsports.universaltokenforall.st/api/schedule";
      const data = await fetchWithCorsFallback(apiUrl);
      const matches = normalizeScheduleData(data);
      const found = matches.find(m => (matchId && m.id === matchId) || m.title === matchTitle);
      if (found) {
        if (found.title) headingEl.textContent = found.title;
        if (found.streams && found.streams.length > 0) {
          renderServers(found.streams, preserveActive);
        }
      }
    } catch (e) {}
  }

  if (passedStreams.length > 0) {
    renderServers(passedStreams, false);
  } else if (directStream) {
    renderServers([{ name: "Primary", url: directStream }], false);
  } else {
    try {
      const cached = JSON.parse(sessionStorage.getItem("cachedMatches") || "[]");
      const found = cached.find(m => (matchId && m.id === matchId) || m.title === matchTitle);
      if (found && found.streams && found.streams.length > 0) {
        renderServers(found.streams, false);
      } else {
        renderServers([], false);
      }
    } catch (e) {
      renderServers([], false);
    }
  }

  await syncMatchFromBackend(true);

  if (watchPollTimer) clearInterval(watchPollTimer);
  const refreshSec = (window.SITE_CONFIG && window.SITE_CONFIG.autoRefreshSeconds) || 30;
  watchPollTimer = setInterval(() => {
    if (!document.hidden) {
      syncMatchFromBackend(true);
    }
  }, refreshSec * 1000);
}

document.addEventListener("DOMContentLoaded", function() {
  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", renderMatches);
  }
  if (document.getElementById("schedule-container")) {
    loadSchedule(false);
    startSchedulePolling();
  }
  if (document.getElementById("match-heading")) {
    initWatchPage();
  }
});
