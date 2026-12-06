// Renders a game's info page from games.js
(function () {
  const slug = document.body.dataset.page;
  const g = ARCADE.games.find(x => x.slug === slug);
  const el = document.getElementById("game");
  if (!g) { el.innerHTML = "<p>Game not found.</p>"; return; }
  document.title = g.title + " · Hemant's Arcade";
  const b = "../";
  const multi = g.mode === "Multiplayer";
  el.innerHTML = `
    <a class="back" href="${b}index.html">← Back to the arcade</a>
    <div class="hero ghero">
      <img class="bg" src="${b}${g.hero || g.shots[g.shots.length - 1]}" style="object-position:${g.heroPos || "center"}" alt="">
      <div class="chips">${[g.mode, ...g.tags].map(t => `<span class="chip">${t}</span>`).join("")}</div>
      <div class="txt"><h1>${g.title}</h1><p>${g.tagline}</p></div>
      <div class="acts"><a class="btn go" href="${g.play}" data-play="${g.slug}">▶ Start game</a></div>
    </div>

    <div class="facts">
      <div class="fact"><small>Mode</small><b>${multi ? "👥" : "👤"} ${g.mode}</b></div>
      <div class="fact"><small>Players</small><b>${g.players}</b></div>
      <div class="fact"><small>Plays on</small><b>Phone &amp; laptop</b></div>
      <div class="fact"><small>Sign-up</small><b>None needed</b></div>
    </div>

    <div class="sec"><h2><span class="n">📖</span>About the game</h2>${g.about.map(p => `<p>${p}</p>`).join("")}</div>

    <div class="sec"><h2><span class="n">🎮</span>Controls</h2>
      ${g.controls.map(c => `<div class="ctrl"><div class="keys">${c.keys.map(k => `<kbd>${k}</kbd>`).join("")}</div><span>${c.what}</span></div>`).join("")}
    </div>

    <div class="sec"><h2><span class="n">📜</span>Rules</h2>
      <ol class="rules">${g.rules.map(r => `<li>${r}</li>`).join("")}</ol>
    </div>

    <div class="sec"><h2><span class="n">🖼️</span>Screenshots</h2>
      <div class="shots${g.portrait ? " tall" : ""}">${g.shots.map(s => `<button data-src="${b}${s}"><img src="${b}${s}" alt="${g.title} screenshot" loading="lazy"></button>`).join("")}</div>
    </div>

    <div class="startbar">
      <div><b>Ready to play ${g.title}?</b><p>${multi ? "Grab your friends and share a table code." : "Opens right in your browser. Beat your best."}</p></div>
      <a class="btn" href="${g.play}" data-play="${g.slug}">▶ Start game</a>
    </div>
    <div class="lb" id="lb"><img alt=""></div>`;

  const lb = document.getElementById("lb");
  el.querySelectorAll(".shots button").forEach(btn => btn.onclick = () => { lb.querySelector("img").src = btn.dataset.src; lb.classList.add("on"); });
  lb.onclick = () => lb.classList.remove("on");
  document.addEventListener("keydown", e => { if (e.key === "Escape") lb.classList.remove("on"); });
})();
