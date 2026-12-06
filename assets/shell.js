// Shared sidebar, top bar and right column for every page
(function () {
  const A = window.ARCADE, base = document.body.dataset.base || "", page = document.body.dataset.page || "home";
  const G = A.games, single = G.filter(g => g.mode === "Single player").length, multi = G.length - single;
  const ico = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M22 20a7 7 0 0 0-4-6.3"/>',
    heart: '<path d="M12 20s-7.5-4.6-9.3-9.2C1.5 7.6 3.6 4 7.2 4c2 0 3.5 1.1 4.8 2.8C13.3 5.1 14.8 4 16.8 4c3.6 0 5.7 3.6 4.5 6.8C19.5 15.4 12 20 12 20z"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>'
  };
  const svg = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ico[n]}</svg>`;
  window.svgIcon = svg;
  const on = p => (p === page ? ' class="on"' : "");

  // Sidebar
  const side = document.createElement("aside");
  side.className = "side";
  side.innerHTML = `
    <a class="logo" href="${base}index.html"><span class="mark">🕹️</span><span>HEMANT'S <b>ARCADE</b></span></a>
    <nav class="nav">
      <a href="${base}index.html"${on("home")}>${svg("home")}Home</a>
      <a href="${base}index.html#games"${on("all")}>${svg("grid")}All games<span class="count">${G.length}</span></a>
      <a href="${base}index.html?mode=single#games">${svg("user")}Single player<span class="count" style="background:#3a3b46">${single}</span></a>
      <a href="${base}index.html?mode=multi#games">${svg("users")}Multiplayer<span class="count" style="background:#3a3b46">${multi}</span></a>
      ${G.map(g => `<a href="${base}games/${g.slug}.html"${on(g.slug)} style="padding-left:45px;font-size:13.5px;color:${page === g.slug ? "var(--hot)" : "#a7a9b6"}">${g.title}</a>`).join("")}
    </nav>
    <div class="grow"></div>
    <nav class="nav">
      <a href="${A.coffee}" target="_blank" rel="noopener">${svg("heart")}Support</a>
      <a href="${base}index.html#about">${svg("help")}About</a>
    </nav>
    <div class="promo">
      <h4>Enjoying the games?</h4>
      <p>Every coffee helps keep them free and pays for new ones.</p>
      <a href="${A.coffee}" target="_blank" rel="noopener">☕ Buy me a coffee</a>
    </div>`;
  document.querySelector(".app").prepend(side);

  // Top bar
  const top = document.querySelector(".top");
  top.innerHTML = `
    <button class="round burger" aria-label="Menu">${svg("menu")}</button>
    <label class="search"><input id="q" placeholder="Search games" autocomplete="off">${svg("search")}</label>
    <div class="sp"></div>
    <a class="coffee" href="${A.coffee}" target="_blank" rel="noopener" title="Support the arcade on PayPal"><span class="cup">☕</span><span class="lbl">Buy me a coffee</span></a>
    <div class="me"><div class="av">H</div><div><b>Hemant</b><span>${G.length} games made</span></div></div>`;
  top.querySelector(".burger").onclick = () => side.classList.toggle("open");
  side.addEventListener("click", e => { if (e.target.closest("a")) side.classList.remove("open"); });
  const q = top.querySelector("#q");
  if (page !== "home") q.addEventListener("keydown", e => { if (e.key === "Enter") location.href = `${base}index.html?q=${encodeURIComponent(q.value)}#games`; });

  // Right column
  const rail = document.querySelector(".rail");
  if (rail) {
    const recent = window.getRecent().map(r => ({ ...r, g: G.find(g => g.slug === r.slug) })).filter(r => r.g);
    const ago = t => { const m = Math.round((Date.now() - t) / 60000); return m < 1 ? "just now" : m < 60 ? m + " min ago" : m < 1440 ? Math.round(m / 60) + " h ago" : Math.round(m / 1440) + " d ago"; };
    rail.innerHTML = `
      <div class="block">
        <h3>Games in the arcade</h3>
        <div class="list">${G.map(g => `
          <div class="item">
            <a class="ic" href="${base}games/${g.slug}.html"><img src="${base}${g.cover}" alt=""><i class="dot"></i></a>
            <div><b>${g.title}</b><div class="sub">${g.players} <span>${g.mode}</span></div></div>
            <a class="mini" href="${g.play}" data-play="${g.slug}">Play</a>
          </div>`).join("")}
        </div>
      </div>
      <div class="block">
        <h3>Recently played</h3>
        ${recent.length ? `<div class="list">${recent.map((r, i) => `
          <div class="item">
            <a class="ic" href="${base}games/${r.g.slug}.html"><img src="${base}${r.g.cover}" alt=""></a>
            <div style="flex:1"><b>${r.g.title}</b><div class="sub">${ago(r.t)}</div><div class="bar"><i style="width:${100 - i * 22}%"></i></div></div>
          </div>`).join("")}</div>` : `<div class="empty">Nothing yet. Hit <b>Start</b> on any game and it'll show up here.</div>`}
      </div>`;
  }

  // Track plays
  document.addEventListener("click", e => { const a = e.target.closest("[data-play]"); if (a) window.markPlayed(a.dataset.play); });
})();
