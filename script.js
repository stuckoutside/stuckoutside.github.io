(function () {
  "use strict";
  var C = window.SO || {};
  var L = C.links || {};
  var $ = function (s) { return document.querySelector(s); };
  var MON = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  // Turns a Drive photo link or file ID into a loadable image URL; leaves normal paths alone
  function photo(src, w) {
    src = String(src || "");
    var m = src.match(/(?:\/d\/|[?&]id=)([\w-]{20,})/) || (/^[\w-]{25,}$/.test(src) ? [0, src] : null);
    return m ? "https://drive.google.com/thumbnail?id=" + m[1] + "&sz=w" + (w || 1200) : src;
  }
  function parseDate(d) { var p = String(d || "").split("-"); return p.length === 3 ? new Date(+p[0], +p[1] - 1, +p[2]) : null; }

  /* ---------- brand ---------- */
  var brand = $("#brand");
  if (C.logo) {
    brand.innerHTML = '<img class="logo" src="' + esc(C.logo) + '" alt="' + esc(C.name || "Stuck Outside") + '">';
  } else {
    var parts = String(C.name || "STUCK OUTSIDE").split(" ");
    brand.innerHTML = '<h1 class="wordmark">' + parts.map(esc).join("<br>") + "</h1>";
  }
  $("#tagline").textContent = C.tagline || "";
  $("#subline").textContent = C.subline || "";
  if (C.currentlyStuckIn) $("#stuckIn").textContent = C.currentlyStuckIn; else $(".stuck").hidden = true;

  /* ---------- photos: intro, header, camera roll ---------- */
  var PH = C.photos || {};
  if (PH.intro) $(".vf-photo").style.backgroundImage = 'url("' + photo(PH.intro, 1600) + '")';
  if (PH.header) { $(".top-bg").style.backgroundImage = 'url("' + photo(PH.header, 1400) + '")'; }
  var roll = C.roll || [];
  if (roll.length) {
    $("#roll").hidden = false;
    $("#rollStrip").innerHTML = roll.map(function (r, i) {
      return '<figure class="frame"><img loading="lazy" referrerpolicy="no-referrer" src="' + esc(photo(r, 700)) + '" alt=""><figcaption>' + pad(i + 1) + 'A</figcaption></figure>';
    }).join("");
  }

  /* ---------- main links ---------- */
  $("#discordCard").href = L.discord || "#";
  $("#clipCard").href = L.clipForm || "#";
  $("#contactBtn").href = L.contact || L.instagram || "#";
  if (/^mailto:/.test(L.contact || "")) $("#contactBtn").removeAttribute("target");

  /* ---------- club night photos ---------- */
  var nights = (C.nights || []).slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
  $("#nights").innerHTML = nights.map(function (n) {
    var d = parseDate(n.date);
    var stamp = d ? "'" + String(d.getFullYear()).slice(2) + " " + pad(d.getMonth() + 1) + " " + pad(d.getDate()) : "";
    var img = n.cover ? '<img loading="lazy" referrerpolicy="no-referrer" src="' + esc(photo(n.cover, 900)) + '" alt="' + esc(n.venue) + '">' : '<div class="ph"></div>';
    var inner =
      '<div class="night-img">' + img + '<span class="date-stamp">' + stamp + "</span></div>" +
      '<div class="night-cap"><div><div class="night-venue">' + esc(n.venue) + '</div><div class="night-city">' + esc(n.city) + "</div></div>" +
      '<div class="night-go">' + (n.link ? "PICS →" : "developing…") + "</div></div>";
    return n.link
      ? '<a class="night reveal" href="' + esc(n.link) + '" target="_blank" rel="noopener noreferrer">' + inner + "</a>"
      : '<div class="night soon reveal">' + inner + "</div>";
  }).join("");
  if (!nights.length) $("#photos").hidden = true;

  /* ---------- latest vlog (loads YouTube only on tap) ---------- */
  function ytId(u) {
    var m = String(u || "").match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/);
    return m ? m[1] : "";
  }
  var vid = ytId(C.latestVlog && C.latestVlog.url);
  if (vid) {
    $("#vlog").hidden = false;
    var box = $("#vlogBox");
    box.setAttribute("role", "button");
    box.setAttribute("tabindex", "0");
    box.setAttribute("aria-label", "Play the latest vlog");
    box.innerHTML = '<img loading="lazy" src="https://i.ytimg.com/vi/' + vid + '/hqdefault.jpg" alt="">' +
      '<div class="play"><span></span></div><div class="vhs">▶ PLAY</div>' +
      '<div class="vt">' + esc(C.latestVlog.title || "") + "</div>";
    var thumb = box.querySelector("img");
    if (thumb) thumb.addEventListener("error", function () { thumb.remove(); });
    var play = function () {
      box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + vid + '?autoplay=1&rel=0&playsinline=1" title="Latest vlog" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
      box.removeAttribute("role"); box.style.cursor = "default";
    };
    box.addEventListener("click", play, { once: true });
    box.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); play(); } });
    if (L.youtube) {
      var more = document.createElement("a");
      more.className = "btn wide"; more.href = L.youtube; more.target = "_blank"; more.rel = "noopener noreferrer";
      more.innerHTML = 'All vlogs on YouTube <span aria-hidden="true">→</span>';
      $("#vlog").appendChild(more);
    }
  }

  /* ---------- events & streams ---------- */
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var evs = (C.events || []).filter(function (e) { var d = parseDate(e.date); return d && d >= today; })
    .sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); });
  if (evs.length) {
    $("#eventList").innerHTML = evs.map(function (e) {
      var d = parseDate(e.date);
      var isStream = e.type === "stream";
      var link = e.link || (isStream ? L.discord : "");
      var inner =
        '<div class="event-date"><b>' + pad(d.getDate()) + "</b><small>" + MON[d.getMonth()] + "</small></div>" +
        '<div class="event-main"><div class="event-title">' + esc(e.title) + "</div>" +
        '<div class="event-meta"><span class="pill ' + (isStream ? "stream" : "night") + '">' + (isStream ? "LIVE" : "IRL") + "</span>" +
        esc([e.time, e.place].filter(Boolean).join(" · ")) + "</div></div>" +
        (link ? '<div class="event-go" aria-hidden="true">→</div>' : "");
      return link
        ? '<a class="event reveal" href="' + esc(link) + '" target="_blank" rel="noopener noreferrer">' + inner + "</a>"
        : '<div class="event reveal">' + inner + "</div>";
    }).join("");
  } else {
    $("#eventList").innerHTML = '<div class="empty reveal"><p>Nothing on the calendar yet. Dates for nights and Stream Stage sessions drop in the <a href="' +
      esc(L.discord) + '" target="_blank" rel="noopener noreferrer">Discord</a> first.</p></div>';
  }

  /* ---------- merch (switch: show.merch) ---------- */
  var show = C.show || {};
  if (show.merch) {
    $("#merch").hidden = false;
    $("#storeBtn").href = L.store || "#";
    $("#merchList").innerHTML = (C.merch || []).map(function (m) {
      return '<a class="merch-item reveal" href="' + esc(m.link || L.store) + '" target="_blank" rel="noopener noreferrer">' +
        (m.image ? '<img loading="lazy" src="' + esc(m.image) + '" alt="' + esc(m.name) + '">' : "") +
        "<div><span>" + esc(m.name) + "</span><span>" + esc(m.price) + "</span></div></a>";
    }).join("");
  }

  /* ---------- signup (switch: show.signup) ---------- */
  if (show.signup && C.signupUrl) {
    $("#signup").hidden = false;
    $("#signupForm").action = C.signupUrl;
  }

  /* ---------- number the visible channels CH.01, CH.02... ---------- */
  var chn = 0;
  document.querySelectorAll("#page .ch").forEach(function (el) {
    if (el.closest("[hidden]")) return;
    chn++;
    el.textContent = el.textContent.replace(/CH\.\d+/, "CH." + pad(chn));
  });

  /* ---------- socials ---------- */
  var soc = [
    ["instagram", L.instagram, "Instagram"],
    ["tiktok", L.tiktok, "TikTok"],
    ["youtube", L.youtube, "YouTube"],
    ["discord", L.discord, "Discord"],
    ["bag", show.merch ? L.store : "", "Store"],
  ];
  $("#socials").innerHTML = soc.filter(function (s) { return s[1]; }).map(function (s) {
    return '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener noreferrer" aria-label="' + s[2] + '"><svg aria-hidden="true"><use href="#i-' + s[0] + '"/></svg></a>';
  }).join("");

  /* ---------- clocks / stamps ---------- */
  var t0 = Date.now();
  function tick() {
    var n = new Date();
    var h = n.getHours(), ap = h >= 12 ? "PM" : "AM"; h = h % 12 || 12;
    var dateStr = MON[n.getMonth()] + " " + pad(n.getDate()) + " " + n.getFullYear();
    var clock = ap + " " + h + ":" + pad(n.getMinutes()) + ":" + pad(n.getSeconds());
    document.querySelectorAll(".js-date").forEach(function (el) { el.textContent = dateStr; });
    document.querySelectorAll(".js-clock").forEach(function (el) { el.textContent = clock; });
    document.querySelectorAll(".js-stamp").forEach(function (el) { el.textContent = dateStr + "  " + clock; });
    var el = (Date.now() - t0) / 1000;
    var tc = $(".js-tc");
    if (tc) tc.textContent = pad(Math.floor(el / 3600)) + ":" + pad(Math.floor(el / 60) % 60) + ":" + pad(Math.floor(el) % 60) + ":" + pad(Math.floor((el % 1) * 30));
  }
  tick();
  var tcTimer = setInterval(tick, 33);
  document.querySelectorAll(".js-year").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- reveal on scroll ---------- */
  function startReveal() {
    var items = document.querySelectorAll(".card, .sec-head, .reveal, .socials");
    items.forEach(function (el) { el.classList.add("reveal"); });
    if (!("IntersectionObserver" in window)) { items.forEach(function (el) { el.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- intro: tap the shutter ---------- */
  var intro = $("#intro");
  // one real camera shutter: Nikon F4 (CC0, see assets/sounds/CREDITS.txt)
  var SHUTTER = "assets/sounds/nikonf4.wav?v=20261213g", shutterBuf = null, shutterEl = null;
  try { fetch(SHUTTER).then(function (r) { return r.arrayBuffer(); }).then(function (b) { shutterBuf = b; }); } catch (e) {}
  try { shutterEl = new Audio(SHUTTER); shutterEl.preload = "auto"; } catch (e) {}
  function shutterSound() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC && shutterBuf) {
        var ctx = new AC();
        if (ctx.resume) ctx.resume();
        ctx.decodeAudioData(shutterBuf.slice(0), function (buf) {
          var src = ctx.createBufferSource(); src.buffer = buf; src.connect(ctx.destination); src.start(0);
          setTimeout(function () { try { ctx.close(); } catch (e) {} }, 1200);
        });
        return;
      }
      if (shutterEl) { shutterEl.currentTime = 0; shutterEl.play(); }
    } catch (e) {}
  }
  function enter(silent) {
    if (!document.body.classList.contains("is-intro")) return;
    if (!silent) {
      intro.classList.add("shot");
      shutterSound();
      try { navigator.vibrate && navigator.vibrate(12); } catch (e) {}
      $("#flash").classList.add("pop");
    }
    try { sessionStorage.setItem("so-entered", "1"); } catch (e) {}
    setTimeout(function () {
      intro.classList.add("gone");
      document.body.classList.remove("is-intro");
      startReveal();
      setTimeout(function () { clearInterval(tcTimer); setInterval(tick, 1000); }, 800);
    }, silent ? 0 : 70);
  }
  var seen = false;
  try { seen = sessionStorage.getItem("so-entered") === "1"; } catch (e) {}
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Skip the intro if they already tapped in this visit, or came via a #section link
  if (seen || reduce || (location.hash && location.hash.length > 1)) {
    intro.style.transition = "none";
    enter(true);
  } else {
    intro.addEventListener("click", function () { enter(false); });
    intro.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); enter(false); } });
    intro.focus({ preventScroll: true });
  }
})();
