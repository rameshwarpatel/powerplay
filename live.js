// Live rooms: friends build playing XIIs and predictions on their own phones and see each other's picks in Compare as they change.
// Browser to browser (WebRTC through the free PeerJS broker). The host's page relays everyone's picks; nothing is stored on a server.
(() => {
  const ALPHA = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", PFX = "powerplay-ipl-", MAXP = 8, LIB = "assets/peerjs.min.js?v=1";
  let room = null, box = null, pending = "", libP = null, timer = 0, hooked = false;
  const rnd = n => Array.from({length: n}, () => ALPHA[Math.floor(Math.random() * ALPHA.length)]).join("");
  const normCode = s => String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 5);
  const loadLib = () => libP || (libP = window.Peer ? Promise.resolve() : new Promise((ok, no) => {
    const s = document.createElement("script"); s.src = LIB; s.onload = ok; s.onerror = () => { libP = null; no(new Error("lib")); }; document.head.appendChild(s); }));
  const opts = () => Object.assign({debug: 0}, window.PP_PEER || {});
  const mineNow = () => { const m = PPfriends.mine(room.uid); return {n: m.u.name, p: m.p, x: m.x}; };
  const inviteLink = () => location.origin + location.pathname + "#room=" + room.code;
  const ui = () => { if (box && document.body.contains(box)) draw(box); };
  const set = (status, msg) => { room.status = status; room.msg = msg || ""; ui(); };

  // ---- receiving other people's picks into the Compare list ----
  function applyRemote(list) {
    let dirty = false;
    const keep = new Set();
    (Array.isArray(list) ? list : []).slice(0, MAXP).forEach(e => {
      if (!e || typeof e.id !== "string" || e.id === room.me) return;
      const j = PPfriends.clean({n: e.n, p: e.p, x: e.x}); if (!j) return;
      keep.add(e.id);
      const sig = JSON.stringify([j.n, j.p, j.x]);
      if (room.seen[e.id] === sig) return;
      const u = PPusers.addFriend(room.local[e.id] || j.n, j.p, j.x);
      if (u) { room.local[e.id] = u.name; room.seen[e.id] = sig; room.names[e.id] = j.n; dirty = true; }
    });
    Object.keys(room.names).forEach(id => { if (!keep.has(id)) { delete room.names[id]; delete room.seen[id]; } });
    room.count = keep.size;
    if (dirty && typeof team !== "undefined" && team === "COMPARE") render(); else ui();
  }

  // ---- host: collects everyone's picks and relays them to all ----
  function broadcast() {
    const mm = mineNow(), all = [{id: "host", n: mm.n, p: mm.p, x: mm.x}];
    Object.entries(room.people).forEach(([id, v]) => all.push({id, n: v.n, p: v.p, x: v.x}));
    Object.values(room.conns).forEach(c => { if (c.open) c.send({t: "room", people: all.filter(e => e.id !== c.peer)}); });
    applyRemote(all.filter(e => e.id !== "host"));
  }
  function uniqueName(n, id) {
    const taken = new Set([mineNow().n.toLowerCase()].concat(Object.entries(room.people).filter(([k]) => k !== id).map(([, v]) => v.n.toLowerCase())));
    let b = n, i = 2; while (taken.has(n.toLowerCase())) n = b + " " + i++; return n;
  }
  function startHost(code, tries) {
    room = {role: "host", code, status: "connecting", msg: "", uid: PPusers.active().id, me: "host", conns: {}, people: {}, seen: {}, local: {}, names: {}, count: 0, last: ""};
    loadLib().then(() => {
      const peer = new Peer(PFX + code, opts()); room.peer = peer;
      peer.on("open", () => { try { localStorage.setItem("pp-room-last", code); } catch {} set("live"); hook(); });
      peer.on("connection", c => {
        if (Object.keys(room.conns).length >= MAXP - 1) { c.on("open", () => { c.send({t: "full"}); setTimeout(() => c.close(), 300); }); return; }
        room.conns[c.peer] = c;
        c.on("data", m => {
          if (!m || m.t !== "me") return;
          const j = PPfriends.clean({n: m.n, p: m.p, x: m.x}); if (!j) return;
          room.people[c.peer] = {n: uniqueName(j.n, c.peer), p: j.p, x: j.x}; broadcast();
        });
        const gone = () => { delete room.conns[c.peer]; delete room.people[c.peer]; if (room.peer) broadcast(); };
        c.on("close", gone); c.on("error", gone);
      });
      peer.on("disconnected", () => { try { peer.reconnect(); } catch {} });
      peer.on("error", e => {
        if (e.type === "unavailable-id") { try { peer.destroy(); } catch {} return (tries || 0) < 3 ? startHost(rnd(5), (tries || 0) + 1) : set("error", "Could not start a room. Try again."); }
        set("error", "Could not reach the free connection service. Check your internet and try again.");
      });
    }).catch(() => set("error", "Could not load the live room helper. Check your internet and try again."));
    ui();
  }

  // ---- guest ----
  function startGuest(code) {
    room = {role: "guest", code, status: "connecting", msg: "", uid: PPusers.active().id, me: "", conns: {}, people: {}, seen: {}, local: {}, names: {}, count: 0, last: "", tries: 0};
    ui(); connect();
  }
  function connect() {
    const r = room; if (!r) return;
    loadLib().then(() => {
      if (room !== r) return;
      if (!r.peer || r.peer.destroyed) { r.peer = new Peer(opts()); r.peer.on("error", e => {
        if (room !== r) return;
        if (e.type === "peer-unavailable") { clearTimeout(timer); r.tries = 99; return set("error", "No room with code " + r.code + ". Check the code with your friend."); }
        retry(); }); }
      const go = () => {
        r.me = r.peer.id;
        const c = r.peer.connect(PFX + r.code, {reliable: true}); r.conn = c; r.conns = {h: c};
        clearTimeout(r.to); r.to = setTimeout(() => { if (room === r && r.status === "connecting") { r.tries = 99; try { c.close(); } catch {} set("error", "Could not reach room " + r.code + ". Check the code, and that the host still has the page open."); } }, 12000);
        c.on("open", () => { r.tries = 0; set("live"); hook(); c.send(Object.assign({t: "me"}, mineNow())); r.last = JSON.stringify(mineNow()); });
        c.on("data", m => { if (m && m.t === "room") applyRemote(m.people); else if (m && m.t === "full") { r.tries = 99; set("error", "That room is full (8 people)."); } });
        c.on("close", retry);
      };
      if (r.peer.open) go(); else r.peer.once("open", go);
    }).catch(() => set("error", "Could not load the live room helper. Check your internet and try again."));
  }
  function retry() {
    const r = room; if (!r || r.role !== "guest" || r.tries >= 99) return;
    if (++r.tries > 8) return set("error", "Lost the room. The host may have closed it.");
    set("connecting", "Reconnecting…"); clearTimeout(timer);
    timer = setTimeout(() => { if (room === r) { try { r.conn && r.conn.close(); } catch {} connect(); } }, 3000);
  }
  function leave() {
    const r = room; room = null; clearTimeout(timer); if (r) clearTimeout(r.to);
    try { r && r.peer && r.peer.destroy(); } catch {}
    if (box) draw(box);
  }

  // ---- send my picks whenever they change ----
  let deb = 0;
  function push() {
    if (!room || room.status !== "live") return;
    const snap = JSON.stringify(mineNow()); if (snap === room.last) return; room.last = snap;
    if (room.role === "host") broadcast(); else if (room.conn && room.conn.open) room.conn.send(Object.assign({t: "me"}, JSON.parse(snap)));
  }
  function hook() {
    if (hooked) return; hooked = true;
    const orig = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      orig.call(this, k, v);
      if (room && /^(pp-predict-2027|ipl-xii-)/.test(String(k))) { clearTimeout(deb); deb = setTimeout(push, 350); }
    };
  }

  // ---- panel inside "Play with friends" ----
  const esc2 = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  function draw(el) {
    box = el;
    if (!room) {
      const last = (() => { try { return localStorage.getItem("pp-room-last") || ""; } catch { return ""; } })();
      el.innerHTML = `<div class="lv-h"><b>Live room</b><span class="lv-s">new</span></div>` +
        `<p>Play together in real time. One person starts a room and shares the code. Everyone builds their own playing XII and predictions, and all picks update live in Compare. Nothing is stored on a server.</p>` +
        `<div class="fr-row"><button type="button" class="fr-b main" data-lv="start">Start a room</button></div>` +
        `<form class="fr-join" data-lv="join"><input name="c" value="${esc2(pending)}" placeholder="Room code, e.g. K7M2Q" maxlength="5" autocomplete="off" autocapitalize="characters" aria-label="Room code"><button class="fr-b main">Join room</button></form>` +
        `<div class="fr-msg" role="status"></div>`;
      el.querySelector('[data-lv="start"]').onclick = () => { startHost(normCode(last) || rnd(5)); };
      el.querySelector('[data-lv="join"]').onsubmit = e => { e.preventDefault(); const c = normCode(e.target.c.value); if (c.length !== 5) { const m = el.querySelector(".fr-msg"); m.textContent = "Enter the 5-character room code."; m.className = "fr-msg bad"; return; } pending = ""; startGuest(c); };
      return;
    }
    const st = room.status, me = PPusers.everyone().find(u => u.id === room.uid) || PPusers.active();
    const people = Object.keys(room.names).map(id => esc2(room.names[id]));
    el.innerHTML = `<div class="lv-h"><b>Live room</b><span class="lv-s ${st}">${st === "live" ? "Live" : st === "connecting" ? "Connecting" : "Problem"}</span></div>` +
      `<div class="lv-code"><small>Room code</small><b>${room.code}</b></div>` +
      (room.msg ? `<div class="fr-msg${st === "error" ? " bad" : ""}" role="status">${esc2(room.msg)}</div>` : "") +
      `<p class="lv-w">Sharing picks as <b>${esc2(me.name)}</b>. ${st === "live" ? (people.length ? `Connected with ${people.length} ${people.length === 1 ? "friend" : "friends"}.` : "Waiting for friends to join.") : ""}</p>` +
      (people.length ? `<div class="fr-list">${people.map(n => `<span class="fr-chip"><i>${esc2(n[0] || "?").toUpperCase()}</i>${n}</span>`).join("")}</div>` : "") +
      `<div class="fr-row lv-r"><button type="button" class="fr-b main" data-lv="copy">Copy invite link</button><a class="fr-b" data-lv="wa" target="_blank" rel="noopener">WhatsApp</a><button type="button" class="fr-b" data-lv="leave">Leave room</button></div>`;
    el.querySelector('[data-lv="wa"]').href = "https://wa.me/?text=" + encodeURIComponent(`Join my Powerplay live room (code ${room.code}) to compare IPL playing XIIs and predictions in real time:\n${inviteLink()}`);
    el.querySelector('[data-lv="copy"]').onclick = async () => { const m = el.querySelector(".fr-msg") || el.querySelector(".lv-w"); try { await navigator.clipboard.writeText(inviteLink()); } catch { window.prompt("Copy this link", inviteLink()); } };
    el.querySelector('[data-lv="leave"]').onclick = leave;
  }

  window.PPlive = {
    mount(el) { if (el) draw(el); },
    state: () => room && {role: room.role, code: room.code, status: room.status, people: Object.values(room.names)},
    join(code) { startGuest(normCode(code)); },
    start(code) { startHost(normCode(code) || rnd(5)); }
  };
  // an invite link opens the Compare tab with the code filled in
  const fromHash = () => {
    const m = location.hash.match(/room=([A-Za-z0-9]{5})/); if (!m) return;
    pending = m[1].toUpperCase(); try { history.replaceState(null, "", location.pathname + location.search); } catch {}
    if (typeof team !== "undefined" && typeof render === "function") { team = "COMPARE"; render(); window.scrollTo(0, 0); }
  };
  setTimeout(fromHash, 80); window.addEventListener("hashchange", fromHash);
})();
