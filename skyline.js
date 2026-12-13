/* Providence at night, drawn in code. Flat, layered, Roku-style shapes traced
   from real skyline references: the State House on Smith Hill, the Biltmore,
   Turks Head, the Superman Building, One Financial Plaza, Textron, the First
   Baptist steeple, the Manchester Street stacks, the river and WaterFire. */
(function () {
  var host = document.querySelector(".world");
  if (!host) return;
  var seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  function ri(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(rnd() * a.length)]; }
  var o = [], G = 400;
  var HAZE = "#5b3ca6", FILL = "#332070", FILL_S = "#2a195f", BODY = "#241550", SIDE = "#1b0f40", EDGE = "#3d2984";
  var WARM = ["#ffd38a", "#ffd38a", "#ffc070", "#ffe7b8", "#ff9ee6", "#8fe9ff"];
  function R(x, y, w, h, f, ex) { o.push('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (ex || "") + "/>"); }
  function P(d, f, ex) { o.push('<path d="' + d + '" fill="' + f + '"' + (ex || "") + "/>"); }
  function C(x, y, r, f, ex) { o.push('<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (ex || "") + "/>"); }
  // even window grid; only some are lit, like a real night
  function grid(x, y, w, h, cw, rh, lit, cols, ww, wh) {
    ww = ww || 3; wh = wh || 4;
    var nx = Math.floor((w - 6) / cw), ny = Math.floor((h - 8) / rh);
    var ox = x + (w - (nx - 1) * cw - ww) / 2;
    for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++)
      if (rnd() < lit) R(Math.round(ox + i * cw), y + 6 + j * rh, ww, wh, pick(cols || WARM));
  }
  // tower = front face + darker side face, Roku style
  function tower(x, y, w, f, s) { R(x, y, w, G - y, f || BODY); R(x + w - Math.max(4, Math.round(w * .18)), y, Math.max(4, Math.round(w * .18)), G - y, s || SIDE); }

  o.push('<g id="bld">');
  /* 1. far haze: low distant blocks */
  o.push('<g opacity=".55">');
  for (var x = -1600; x < 3200;) {
    var w = ri(40, 90), d = Math.abs(x - 800), h = Math.max(30, 120 - d / 14 + ri(-15, 15));
    R(x, G - h, w, h, HAZE); x += w + ri(0, 6);
  }
  o.push("</g>");

  /* 2. mid fill: plain flat-roof blocks around downtown */
  function fill(a, b, top) {
    for (var x = a; x < b;) {
      var w = ri(38, 72), d = Math.abs(x - 800), h = Math.max(46, top - d / 9 + ri(-20, 20));
      R(x, G - h, w, h, FILL); R(x + w - 7, G - h, 7, h, FILL_S);
      if (rnd() < .3) R(x + 8, G - h - 8, ri(10, 18), 8, FILL);
      grid(x, G - h, w - 7, h, 9, 12, .22);
      x += w + ri(2, 8);
    }
  }
  fill(-1600, 360, 190); fill(1000, 3200, 180);
  fill(600, 760, 150);

  /* 3. landmarks, west to east */
  // Omni hotel: two towers with rounded tops
  [[300, 200], [338, 186]].forEach(function (t) {
    var tx = t[0], ty = t[1];
    P("M" + tx + " " + G + " V" + (ty + 14) + " Q" + tx + " " + ty + " " + (tx + 15) + " " + ty + " Q" + (tx + 30) + " " + ty + " " + (tx + 30) + " " + (ty + 14) + " V" + G + "Z", BODY);
    R(tx + 24, ty + 8, 6, G - ty - 8, SIDE);
    grid(tx, ty + 14, 24, G - ty - 14, 7, 11, .35);
  });

  // State House on Smith Hill: white marble, lit up at night
  var SH = "#b9a2f2", SHS = "#8f77d6", SHD = "#6d55b8";
  P("M330 " + G + " Q490 352 650 " + G + "Z", "#2b1a62");
  R(400, 350, 180, 46, SHS);                       // long body
  R(400, 344, 180, 8, SH);                         // cornice
  for (var c = 406; c < 576; c += 9) R(c, 356, 4, 30, SHD);
  R(458, 330, 64, 20, SH); P("M454 330 L490 312 L526 330Z", SH);   // portico + pediment
  for (c = 462; c < 520; c += 8) R(c, 336, 3, 14, SHD);
  R(464, 282, 52, 34, SHS);                        // drum
  for (c = 467; c < 514; c += 6) R(c, 286, 3, 26, "#fff2c8");     // lit colonnade
  R(460, 277, 60, 6, SH);
  P("M463 279 Q463 226 490 221 Q517 226 517 279Z", SH);            // dome
  P("M490 221 Q517 226 517 279 L503 279 Q503 236 490 221Z", SHS, ' opacity=".7"');
  R(484, 202, 12, 21, SH); P("M484 202 Q490 193 496 202Z", SH);   // lantern
  R(489, 182, 2, 12, "#fff2c8"); C(490, 180, 2.6, "#fff6dc", ' class="glint"');
  [412, 552].forEach(function (t) { R(t, 324, 16, 22, SH); P("M" + t + " 324 Q" + (t + 8) + " 310 " + (t + 16) + " 324Z", SH); });

  // twin church spires (Cathedral, downtown edge)
  [[606, 236], [626, 250]].forEach(function (t) {
    R(t[0], t[1] + 34, 14, G - t[1] - 34, BODY);
    P("M" + t[0] + " " + (t[1] + 34) + " L" + (t[0] + 7) + " " + t[1] + " L" + (t[0] + 14) + " " + (t[1] + 34) + "Z", BODY);
    R(t[0] + 6, t[1] + 44, 2, 6, "#ffd38a");
  });

  // Biltmore: brick block, setback crown, rooftop sign
  tower(648, 196, 54, "#2c1858", SIDE);
  R(654, 184, 42, 12, "#2c1858");
  grid(648, 200, 44, G - 200, 7, 10, .4);
  R(656, 160, 38, 16, "none", ' stroke="#ff2bd6" stroke-width="2.5" rx="2" class="sign"');
  R(661, 166, 28, 4, "#ff2bd6", ' class="sign" opacity=".9"');
  R(660, 176, 2, 8, "#2c1858"); R(688, 176, 2, 8, "#2c1858");

  // Turks Head: narrow wedge with a heavy cornice
  R(710, 214, 30, G - 214, BODY); R(706, 210, 38, 6, EDGE); R(734, 216, 6, G - 216, SIDE);
  grid(710, 220, 24, G - 220, 6, 9, .4);

  // Superman Building (Industrial Trust): stepped Art Deco tower, floodlit crown
  o.push('<ellipse cx="800" cy="110" rx="70" ry="80" fill="url(#crown)"/>');
  var S = "#2e1b63", SS = "#20114a", SP = "#43308a";
  R(744, 250, 16, G - 250, S); R(840, 250, 16, G - 250, SS);      // wings
  R(760, 176, 80, G - 176, S); R(826, 176, 14, G - 176, SS);     // shaft
  R(758, 166, 8, G - 166, SP); R(834, 166, 8, G - 166, SS);      // corner piers
  for (var vx = 772; vx < 826; vx += 9) R(vx, 182, 2, G - 190, SP);
  grid(760, 182, 66, G - 190, 9, 12, .18, ["#ffd38a", "#ffc070"]);
  R(772, 140, 56, 36, S); R(818, 140, 10, 36, SS);
  R(770, 136, 60, 5, SP);
  R(782, 112, 36, 26, S); R(780, 108, 40, 5, SP);
  R(790, 84, 20, 26, S);
  for (var ax = 793; ax < 808; ax += 5) P("M" + ax + " 106 v-14 q1.5 -3 3 0 v14z", "#ffcf7a");
  P("M786 86 Q800 64 814 86Z", SP);
  R(799, 44, 2, 22, SP); C(800, 42, 2.8, "#ff2a3d", ' class="beacon"');
  for (ax = 776; ax < 826; ax += 8) R(ax, 142, 3, 26, "#ffcf7a", ' opacity=".55"');

  // One Financial Plaza: plain glass slab with two antennas
  tower(868, 112, 62, "#251a5e", "#1a1146");
  for (var yy = 118; yy < G - 6; yy += 8) R(872, yy, 46, 2, (rnd() < .3 ? "#8fe9ff" : "#3a2f84"));
  R(884, 78, 2, 34, "#3a2f84"); R(912, 86, 2, 26, "#3a2f84");
  C(885, 76, 2.2, "#ff2a3d", ' class="beacon"'); C(913, 84, 2, "#ff2a3d", ' class="beacon" style="animation-delay:.8s"');

  // Textron: dark grid tower with a glowing crown band
  tower(938, 162, 48);
  R(938, 162, 48, 7, "#ff7ad9", ' class="sign"');
  grid(938, 172, 40, G - 172, 7, 10, .3, ["#8fe9ff", "#c9b8ff", "#ffd38a"]);

  // 50 Kennedy-style block and a lower neighbour
  tower(994, 222, 40); grid(994, 226, 34, G - 226, 7, 10, .35);
  tower(1038, 262, 36); grid(1038, 266, 30, G - 266, 7, 10, .3);

  // First Baptist meetinghouse steeple
  var FB = "#2a1858";
  R(1084, 330, 48, 70, FB); P("M1080 330 L1108 312 L1136 330Z", FB);
  R(1100, 270, 16, 44, FB); R(1102, 246, 12, 24, FB); R(1104, 228, 8, 18, FB);
  P("M1104 228 L1108 186 L1112 228Z", FB);
  R(1105, 280, 6, 10, "#ffd38a"); R(1106, 252, 4, 8, "#ffd38a");

  // Manchester Street station stacks, red lit
  [[1168, 168], [1186, 168]].forEach(function (t, i) {
    R(t[0], t[1], 12, G - t[1], "#2a1858"); R(t[0], t[1], 12, 6, "#ff2a3d", ' class="sign"');
    C(t[0] + 6, t[1] - 3, 2, "#ff2a3d", ' class="beacon" style="animation-delay:' + (i * .6) + 's"');
  });
  R(1150, 330, 62, 70, "#2a1858"); grid(1150, 330, 62, 70, 8, 11, .25);

  // University Hall-style cupola east side
  R(1250, 340, 70, 60, FB); R(1278, 314, 14, 26, FB); P("M1276 314 Q1285 300 1294 314Z", FB);
  grid(1250, 344, 70, 56, 9, 12, .3);

  /* 4. low river-walk buildings across the front */
  for (x = -1600; x < 3200;) {
    var w2 = ri(36, 70), h2 = ri(16, 38);
    if (x > 380 && x < 640) { x += 30; continue; }   // keep the State House hill clear
    R(x, G - h2, w2, h2, "#170c36"); grid(x, G - h2, w2, h2, 8, 9, .45, ["#ffd38a", "#ffc070", "#ff9ee6"]);
    x += w2 + ri(6, 20);
  }

  /* 5. river, reflections, bridges, WaterFire */
  o.push("</g>");
  R(-1600, G, 4800, 2600, "url(#river)");
  // true mirror image of the skyline, flipped on the waterline and fading with depth
  o.push('<g mask="url(#rfade)" opacity=".42"><use href="#bld" transform="matrix(1 0 0 -1 0 ' + (2 * G) + ')"/></g>');
  R(-1600, G, 4800, 2, "#ff9ad6", ' opacity=".35"');
  for (var i = 0; i < 120; i++) R(ri(-1600, 3200), ri(G + 6, G + 160), ri(12, 50), 2, pick(["#ff9ad6", "#c9b8ff", "#ffd38a"]), ' opacity="' + pick([.12, .2, .28]) + '"');
  // low stone footbridge
  R(560, G - 6, 200, 6, "#170c36");
  for (ax = 566; ax < 760; ax += 38) P("M" + ax + " " + G + " q16 -12 32 0z", "#120a2a");
  for (ax = 566; ax < 760; ax += 19) C(ax, G - 9, 1.6, "#ffd38a");
  // truss arch bridge, east
  o.push('<g fill="none" stroke="#8fe9ff" stroke-width="2" opacity=".85">' +
    '<path d="M1340 ' + (G - 4) + ' Q1430 ' + (G - 56) + ' 1520 ' + (G - 4) + '"/>' +
    '<path d="M1360 ' + (G - 4) + ' Q1430 ' + (G - 40) + ' 1500 ' + (G - 4) + '" opacity=".6"/></g>');
  R(1330, G - 5, 200, 5, "#170c36");
  for (ax = 1360; ax <= 1500; ax += 14) {
    var ay = G - 4 - 52 * (1 - Math.pow((ax - 1430) / 90, 2)) * .98;
    R(ax, ay, 1.5, G - 4 - ay, "#8fe9ff", ' opacity=".45"');
  }
  var k = 0;
  for (var fx = -1560; fx < 3200; fx += 104, k++) {
    var fy = G + 30 + (k % 2) * 20;
    o.push('<g class="fire" style="animation-delay:' + ((k % 5) * .37).toFixed(2) + 's"><circle cx="' + fx + '" cy="' + (fy - 6) + '" r="15" fill="url(#fg)"/>' +
      '<path d="M' + (fx - 6) + " " + fy + ' h12 l-3 7 h-6z" fill="#120a26"/><path d="M' + (fx - 5) + " " + fy + ' q5 -16 10 0z" fill="#ffb36b"/><path d="M' + (fx - 2.5) + " " + fy + ' q2.5 -9 5 0z" fill="#fff1d6"/></g>');
  }

  var svg = '<svg class="city" viewBox="0 0 1600 500" preserveAspectRatio="xMidYMax slice"><defs>' +
    '<linearGradient id="river" x1="0" x2="0" gradientUnits="userSpaceOnUse" y1="' + G + '" y2="' + (G + 600) + '"><stop offset="0" stop-color="#3a1f73"/><stop offset="1" stop-color="#0c0720"/></linearGradient>' +
    '<radialGradient id="fg"><stop offset="0" stop-color="#ff9a3d" stop-opacity=".9"/><stop offset="1" stop-color="#ff2bd6" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="crown"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".35"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>' +
        '<mask id="rfade" maskUnits="userSpaceOnUse" x="-1600" y="' + G + '" width="4800" height="400"><rect x="-1600" y="' + G + '" width="4800" height="400" fill="url(#rfg)"/></mask>' +
    '<linearGradient id="rfg" x1="0" x2="0" gradientUnits="userSpaceOnUse" y1="' + G + '" y2="' + (G + 330) + '"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>' +
    "</defs>" + o.join("") + "</svg>";
  var fog = host.querySelector(".fog");
  if (fog) fog.insertAdjacentHTML("beforebegin", svg); else host.insertAdjacentHTML("beforeend", svg);

  // Frame the city to the screen. wl = where the waterline sits (from the bottom),
  // sh = how much of the screen the skyline fills. Phones keep downtown centred;
  // wide screens slide it into the space right of the content column.
  var el = host.querySelector(".city"), lastW = 0;
  function frame(force) {
    var W = window.innerWidth, H = window.innerHeight;
    if (!force && W === lastW) return;
    lastW = W;
    var wl, sh, px;
    if (W < 700) { wl = .27; sh = .31; px = W / 2 + 90 * (sh * H / 360 < W / 470 ? sh * H / 360 : W / 470); }
    else if (W < 1100) { wl = .18; sh = .36; px = W / 2; }
    else { wl = .1; sh = .42; px = Math.min(W * .72, (W / 2 + 300 + W) / 2); }
    var s = sh * H / 360;
    if (W < 700) s = Math.min(s, W / 470);
    var vw = W / s, vh = H / s, x0 = 800 - px / s, y0 = G - H * (1 - wl) / s;
    el.setAttribute("viewBox", x0.toFixed(1) + " " + y0.toFixed(1) + " " + vw.toFixed(1) + " " + vh.toFixed(1));
    host.style.setProperty("--wl", (wl * 100) + "%");
  }
  frame(true);
  window.addEventListener("resize", function () { frame(false); });
})();
