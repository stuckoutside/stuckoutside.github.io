/* =====================================================================
   STUCK OUTSIDE — SITE SETTINGS
   This is the only file you need to touch to update the page.
   Save, push, and the site updates in about a minute.
   ===================================================================== */

window.SO = {

  /* ---------- BRAND ---------- */
  // Logo: when it's ready, drop the file in /assets (e.g. assets/logo.png)
  // and put the path here. Leave as "" to show the text wordmark.
  logo: "assets/logo-white.webp?v=20261213d",
  name: "STUCK OUTSIDE",
  tagline: "Life's better outside 🌙",
  subline: "",
  currentlyStuckIn: "Rhode Island",

  /* ---------- LINKS ---------- */
  links: {
    discord:   "https://discord.gg/quuQyGqyD",
    clipForm:  "https://docs.google.com/forms/d/e/1FAIpQLScUKAz3aOkuazsKoEQnjEWixWaHCfuQLzUctO4crHSZAU-cfA/viewform",
    instagram: "https://www.instagram.com/stuckoutsidee/",
    tiktok:    "https://www.tiktok.com/@stuckoutsidee",
    youtube:   "https://www.youtube.com/@stuckoutside",
    store:     "https://stuckoutside.shop",
    // "Work with us" button. An email (mailto:you@example.com) or a DM link.
    contact:   "mailto:stuckoutsidemail@gmail.com?subject=Working%20with%20Stuck%20Outside",
  },

  /* ---------- LATEST VLOG ----------
     Paste a YouTube link (any format) to feature it. Leave "" to hide. */
  latestVlog: {
    url: "",
    title: "",
  },

  /* ---------- PHOTOS ----------
     Any photo can be a path in /assets OR a Google Drive photo link / file ID.
     Drive photos must be in a folder shared as "Anyone with the link". */
  photos: {
    intro:  "",   // behind the viewfinder (leave "" for none)
    header: "",   // faded behind the logo (leave "" for none)
  },

  // Camera roll strip under the header. Add or remove as many as you like.
  roll: [],

  /* ---------- CLUB NIGHT PHOTOS ----------
     One line per night. Order doesn't matter, newest shows first.
     cover: a Drive photo link / ID (or a path in assets/nights/)
     link:  the night's Drive folder link (shared "Anyone with the link") */
  nights: [
    { date: "2026-12-04", venue: "180 Pine", city: "Friday, Dec 4",  cover: "1u6IYfyLzhNzuAvI0SX_mtqFNDqZkLed7", link: "https://drive.google.com/drive/folders/1YmkQuySj-1uttL10M4TT6v0aIQ9nlCVs" },
    { date: "2026-11-27", venue: "180 Pine", city: "Friday, Nov 27", cover: "1f-CE3gk2Fjyik6di6MZ8JLJtdJBpFjlY", link: "https://drive.google.com/drive/folders/19zQPP5_Vsialew4fp52xcRBYPZ6-7-Qh" },
    { date: "2026-11-13", venue: "180 Pine", city: "Friday, Nov 13", cover: "1icO4Y-m2Kmp9-nmlI7FoC1kCIdRLL3Ma", link: "https://drive.google.com/drive/folders/1ns_F7qD47XjV5gHoYGyt_FrLH4xb6WMg" },
  ],

  /* ---------- UPCOMING EVENTS & STREAMS ----------
     type: "stream" (Discord Stream Stage) or "night" (in person)
     link: optional. Streams default to the Discord invite.
     Past dates hide themselves automatically. */
  events: [
    // { date: "2026-12-20", time: "10PM", type: "night",  title: "Club night", place: "Providence", link: "" },
    // { date: "2026-12-18", time: "9PM",  type: "stream", title: "Live on the Stream Stage", place: "Discord", link: "" },
  ],

  /* ---------- SWITCHES ----------
     Flip to true when they're ready. */
  show: {
    merch:  false,   // Shop section (uses links.store)
    signup: false,   // Email / text signup (needs signupUrl below)
  },

  // Where the signup form posts to (e.g. a Formspree, Kit or Mailchimp form URL)
  signupUrl: "",

  // Merch cards shown when show.merch is true
  merch: [
    // { name: "Night Tee", price: "$35", image: "assets/merch/tee.jpg", link: "https://stuckoutside.shop/products/..." },
  ],
};
