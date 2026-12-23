/* Moteur du site. Pour changer textes, projets ou musiques : contenu.js */
(() => {
  "use strict";

  const TEXT = {
    en: {
      home: "Home", demoreel: "Demoreel", projects: "Projects", music: "Music", sound: "Sound design", contact: "Contact",
      demos: "Demos / Styles", musicDemos: "Music demos", resume: "Download resume", all: "All",
      back: "All projects", about: "About", work: "My work", listen: "Listen", see: "See the project",
      prev: "Previous project", next: "Next project", project: "Project", demosIntro: "Pick a style.",
      first: "First name", last: "Last name", email: "Email", message: "Message", send: "Send",
      mailNote: "This opens your email app with the message ready to send.",
      sending: "Sending…", sent: "Message sent. Thank you!", failed: "The message was not sent. Please write to",
      play: "Play", pause: "Pause", seek: "Position in", close: "Close the player", prevTrack: "Previous track",
      nextTrack: "Next track", playVideo: "Play video", menu: "Menu", audioError: "This track can't be played.",
      notFound: "This project doesn't exist.", player: "Audio player", volume: "Volume", mute: "Mute", unmute: "Unmute", top: "Back to top", language: "Language",
    },
    fr: {
      home: "Accueil", demoreel: "Demoreel", projects: "Projets", music: "Musique", sound: "Sound design", contact: "Contact",
      demos: "Démos / Styles", musicDemos: "Démos musicales", resume: "Télécharger le CV", all: "Tous",
      back: "Tous les projets", about: "Le projet", work: "Mon travail", listen: "Écouter", see: "Voir le projet",
      prev: "Projet précédent", next: "Projet suivant", project: "Projet", demosIntro: "Choisissez un style.",
      first: "Prénom", last: "Nom", email: "E-mail", message: "Message", send: "Envoyer",
      mailNote: "Le bouton ouvre votre messagerie avec le message déjà prêt.",
      sending: "Envoi…", sent: "Message envoyé. Merci !", failed: "Le message n'est pas parti. Écrivez-moi à",
      play: "Lire", pause: "Pause", seek: "Position dans", close: "Fermer le lecteur", prevTrack: "Piste précédente",
      nextTrack: "Piste suivante", playVideo: "Lire la vidéo", menu: "Menu", audioError: "Ce morceau ne peut pas être lu.",
      notFound: "Ce projet n'existe pas.", player: "Lecteur audio", volume: "Volume", mute: "Couper le son", unmute: "Remettre le son", top: "Haut de page", language: "Langue",
    },
  };

  /* ---------- outils ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { /* stockage bloqué */ } } };
  const clock = (s) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "–:––");
  const onWeb = location.protocol.startsWith("http");
  const icon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const ICON = {
    play: icon("M8 5.2v13.6L19 12z"), pause: icon("M7 5h3.6v14H7zM13.4 5H17v14h-3.6z"),
    next: icon("M6 5.5v13L15 12zM16 5.5h2.4v13H16z"), prev: icon("M18 5.5v13L9 12zM5.6 5.5H8v13H5.6z"),
    close: icon("M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6 10.6 12 5 6.4z"),
    loud: icon("M3 9v6h4l5 5V4L7 9zM14 7.97v8.06a4.5 4.5 0 0 0 0-8.06zM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54z"),
    low: icon("M3 9v6h4l5 5V4L7 9zM14 7.97v8.06a4.5 4.5 0 0 0 0-8.06z"),
    mute: icon("M3 9v6h4l5 5V4L7 9zM16.4 8.5l2.1 2.1 2.1-2.1L22 9.9 19.9 12l2.1 2.1-1.4 1.4-2.1-2.1-2.1 2.1-1.4-1.4 2.1-2.1L15 9.9z"),
  };

  let lang = new URLSearchParams(location.search).get("lang") || store.get("lang") || (/^fr/i.test(navigator.language) ? "fr" : "en");
  if (!TEXT[lang]) lang = "en";
  const t = (k) => TEXT[lang][k];
  const tr = (v) => (v && typeof v === "object" ? v[lang] || v.en : v || "");

  const byId = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));
  const urlOf = { project: (id) => `project.html?p=${id}`, demos: (id) => `demos.html${id ? `?s=${id}` : ""}` };
  const key = (file) => file.replace(/\.[^.]+$/, "");
  const wave = (file) => (window.PEAKS || {})[key(file)];

  /* ---------- morceaux ---------- */
  const lists = new Map(); // listes de lecture affichées sur la page
  const coverOf = (k) => k.cover || byId[k.project]?.image || "";
  const hue = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);
  const coverHtml = (k) => coverOf(k)
    ? `<img class="cover" src="assets/img/small/${esc(coverOf(k))}" alt="" loading="lazy" data-fallback="assets/img/${esc(coverOf(k))}">`
    : `<span class="cover blank" style="--h:${hue(k.title)}"></span>`;
  function bars(file) {
    const w = wave(file);
    if (!w) return "";
    const d = [...w[1]].map((c, i) => { const h = Math.max(1.5, (parseInt(c, 36) / 35) * 30); return `M${i * 4 + 1.5} ${(16 - h / 2).toFixed(1)}v${h.toFixed(1)}`; }).join("");
    return `<svg viewBox="0 0 ${w[1].length * 4} 32" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>`;
  }
  const scrub = (k) => `<div class="scrub${wave(k.file) ? "" : " plain"}"><div class="base">${bars(k.file)}</div><div class="done">${bars(k.file)}</div>
    <input type="range" min="0" max="1000" value="0" step="1" aria-label="${esc(`${t("seek")} ${k.title}`)}"></div>`;

  function trackList(listId, tracks, showSource) {
    lists.set(listId, tracks);
    return `<ol class="tracks" data-list="${esc(listId)}">${tracks.map((k, i) => {
      const src = !showSource ? "" : k.project ? `<a href="${urlOf.project(k.project)}">${esc(byId[k.project]?.title || t("project"))}</a>`
        : k.link ? `<a href="${esc(k.link)}" target="_blank" rel="noopener">${t("project")} ↗</a>` : "";
      return `<li class="track" data-file="${esc(k.file)}" data-i="${i}">
        <button class="toggle" type="button" aria-label="${esc(`${t("play")} ${k.title}`)}">${ICON.play}</button>
        ${coverHtml(k)}
        <div class="names"><strong>${esc(k.title)}</strong><span>${esc(k.artist || SITE.name)}${src ? ` · ${src}` : ""}</span></div>
        ${scrub(k)}
        <span class="time">${clock(wave(k.file)?.[0])}</span></li>`;
    }).join("")}</ol>`;
  }

  /* ---------- vidéos : la vidéo YouTube ne se charge qu'au clic ---------- */
  const video = (id, label) => `<div class="video" data-video="${esc(id)}"><a href="https://www.youtube.com/watch?v=${esc(id)}" target="_blank" rel="noopener" aria-label="${esc(`${t("playVideo")} : ${label}`)}">
    <img src="assets/video/${esc(id)}.jpg" alt="" loading="lazy" data-fallback="https://i.ytimg.com/vi/${esc(id)}/hqdefault.jpg"><span class="big-play">${ICON.play}</span></a></div>`;
  function stopVideos() {
    $$(".video iframe").forEach((f) => { const box = f.closest(".video"); f.remove(); box.classList.remove("on"); });
  }

  /* ---------- pages ---------- */
  const arcs = `<svg class="arcs" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 0H1440V120Q720 0 0 120Z" opacity=".25"/><path d="M0 0H1440V92Q720-14 0 92Z" opacity=".45"/><path d="M0 0H1440V62Q720-26 0 62Z"/></svg>`;
  function waves() {
    const W = 1440, lines = 15, out = [];
    for (let n = 0; n < lines; n++) {
      const u = n / (lines - 1); let d = "";
      for (let x = 0; x <= W; x += 12) {
        const a = x / W * Math.PI * 2;
        const y = 34 + u * 92 - (1 - u * .72) * (15 * Math.sin(a * 3 + u * 1.7) + 10 * Math.sin(a * 7 - u * 2.6) + 5 * Math.sin(a * 13 + u * 4));
        d += `${x ? "L" : "M"}${x} ${y.toFixed(1)}`;
      }
      if (n === lines - 1) d += `L${W} 141L0 141Z`;
      out.push(`<path d="${d}" stroke-width="${(1 + u * 6.4).toFixed(1)}"${n === lines - 1 ? ' fill="currentColor"' : ""}/>`);
    }
    return `<svg class="waves" viewBox="0 0 ${W} 140" preserveAspectRatio="none" aria-hidden="true">${out.join("")}</svg>`;
  }
  const kinds = (p) => p.type.map((k) => t(k)).join(" + ");

  const contact = () => `${waves()}<section class="night contact" id="contact"><div class="wrap">
    <div class="who"><h2>${t("contact")}</h2><i class="dots"></i>
      <address><span>${esc(SITE.city)}</span><a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a><a href="tel:+33${esc(SITE.phone.replace(/\D/g, "").replace(/^0/, ""))}">${esc(SITE.phone)}</a></address>
      <ul class="socials">${SITE.socials.map((s) => `<li><a href="${esc(s.link)}" target="_blank" rel="noopener">${esc(s.name)}</a></li>`).join("")}</ul></div>
    <form class="form"><label>${t("first")}<input name="first" autocomplete="given-name" required></label>
      <label>${t("last")}<input name="last" autocomplete="family-name" required></label>
      <label class="full">${t("email")}<input name="email" type="email" autocomplete="email" required></label>
      <label class="full">${t("message")}<textarea name="message" rows="5" required></textarea></label>
      <div class="full send"><button class="btn light" type="submit">${t("send")}</button><p role="status">${SITE.formKey ? "" : t("mailNote")}</p></div></form>
    </div></section>`;

  let filter = "all";
  const home = () => ({
    title: `${SITE.name} | ${tr(SITE.job)}`,
    html: `<section class="hero"><picture><source media="(max-width: 700px)" srcset="assets/img/hero-sm.webp"><img src="assets/img/hero.webp" alt="" fetchpriority="high"></picture>
        <div class="wrap"><h1>${esc(SITE.name)}</h1><p>${esc(tr(SITE.job))}</p></div></section>
      <section class="night reel" id="demoreel"><div class="wrap"><h2 class="sr">${t("demoreel")}</h2>${video(SITE.demoreel, t("demoreel"))}</div></section>${arcs}
      <section class="projects" id="projects"><div class="wrap"><h2>${t("projects")}</h2><i class="dots"></i>
        <div class="tools"><div class="filters">${["all", "music", "sound"].map((f) => `<button type="button" data-filter="${f}" aria-pressed="${f === filter}">${t(f)}</button>`).join("")}</div>
          <a class="btn" href="${urlOf.demos()}">${t("musicDemos")}</a></div>
        <ul class="grid">${PROJECTS.map((p) => `<li class="${p.tall ? "tall" : ""}" data-type="${p.type.join(" ")}"><a href="${urlOf.project(p.id)}">
          <span class="pic"><img src="assets/img/${esc(p.image)}" alt="" loading="lazy"${p.focus ? ` style="object-position:${esc(p.focus)}"` : ""}></span><strong>${esc(p.title)}</strong><small>${kinds(p)}</small></a></li>`).join("")}</ul>
        <p class="center"><a class="btn" href="${esc(SITE.resume)}" target="_blank" rel="noopener">${t("resume")}</a></p></div></section>${contact()}`,
  });

  function project(id) {
    const p = byId[id];
    if (!p) return { title: SITE.name, html: `<section class="page wrap"><h1>${t("notFound")}</h1><p><a class="btn" href="index.html#projects">${t("back")}</a></p></section>${contact()}` };
    const n = PROJECTS.indexOf(p), prev = PROJECTS[(n - 1 + PROJECTS.length) % PROJECTS.length], next = PROJECTS[(n + 1) % PROJECTS.length];
    const own = p.tracks?.length ? p.tracks : STYLES.flatMap((s) => s.tracks).filter((k) => k.project === p.id);
    const tracks = own.map((k) => ({ ...k, project: p.id }));
    const second = p.videos[1] ? video(p.videos[1], p.title) : p.still ? `<img class="still" src="assets/img/${esc(p.still)}" alt="" loading="lazy">` : "";
    return {
      title: `${p.title} | ${SITE.name}`,
      html: `<article class="page wrap"><a class="back" href="index.html#projects">← ${t("back")}</a>
        <header><h1>${esc(p.title)}</h1><p>${esc(tr(p.role))}</p></header>
        <div class="row">${p.videos[0] ? video(p.videos[0], p.title) : ""}<section class="prose"><h2>${t("about")}</h2><p>${esc(tr(p.about))}</p></section></div>
        ${tracks.length ? `<section class="listen"><h2>${t("listen")}</h2>${trackList(`p-${p.id}`, tracks)}</section>` : ""}
        <div class="row flip${second ? "" : " solo"}">${second}<section class="prose"><h2>${t("work")}</h2><p>${esc(tr(p.work))}</p>
          ${p.link ? `<a class="btn" href="${esc(p.link)}" target="_blank" rel="noopener">${t("see")} ↗</a>` : ""}</section></div>
        <nav class="turn" aria-label="${t("projects")}"><a href="${urlOf.project(prev.id)}"><small>${t("prev")}</small>${esc(prev.title)}</a><a href="${urlOf.project(next.id)}"><small>${t("next")}</small>${esc(next.title)}</a></nav>
      </article>${contact()}`,
    };
  }

  function demos(id) {
    const s = STYLES.find((x) => x.id === id) || STYLES[0];
    return {
      title: `${t("musicDemos")} | ${SITE.name}`,
      html: `<section class="page wrap demos"><header><h1>${t("musicDemos")}</h1><p>${t("demosIntro")}</p></header>
        <div class="styles">${STYLES.map((x) => `<a href="${urlOf.demos(x.id)}" data-keep${x === s ? ' aria-current="true"' : ""}>${esc(tr(x.name))}</a>`).join("")}</div>
        <section class="listen"><h2>${esc(tr(s.name))}</h2>${trackList(`s-${s.id}`, s.tracks, true)}</section></section>${contact()}`,
    };
  }

  function header() {
    const menu = (k, items) => `<div class="drop"><button type="button" aria-expanded="false">${t(k)}<svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5 6 6.5 11 1.5"/></svg></button><ul>${items.map(([h, n]) => `<li><a href="${h}">${esc(n)}</a></li>`).join("")}</ul></div>`;
    const of = (k) => PROJECTS.filter((p) => p.type.includes(k)).map((p) => [urlOf.project(p.id), p.title]);
    $("#top").innerHTML = `<div class="wrap"><a class="to-home" href="index.html">${t("home")}</a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="${t("menu")}"><i></i><i></i></button>
      <nav id="nav"><a href="index.html#demoreel" data-spy="demoreel">${t("demoreel")}</a><a href="index.html#projects" data-spy="projects">${t("projects")}</a>
        ${menu("music", [[urlOf.demos(), t("demos")], ...of("music")])}${menu("sound", of("sound"))}<a href="#contact" data-spy="contact">${t("contact")}</a>
        <div class="lang" role="group" aria-label="${t("language")}">${["en", "fr"].map((l) => `<button type="button" data-lang="${l}" aria-pressed="${l === lang}">${l.toUpperCase()}</button>`).join("")}</div></nav></div>`;
  }

  /* ---------- navigation : la musique continue d'une page à l'autre ---------- */
  let spy;
  function render() {
    lists.clear();
    const page = location.pathname.split("/").pop().replace(/\.html$/, ""), q = new URLSearchParams(location.search);
    const isHome = page !== "project" && page !== "demos";
    const view = page === "project" ? project(q.get("p")) : page === "demos" ? demos(q.get("s")) : home();
    document.documentElement.lang = lang;
    document.title = view.title;
    $("#main").innerHTML = view.html;
    applyFilter(); sync(); paint();
    spy?.disconnect();
    spy = new IntersectionObserver((es) => es.forEach((e) => $$(`[data-spy="${e.target.id}"]`).forEach((a) => a.classList.toggle("here", e.isIntersecting))), { rootMargin: "-45% 0px -50% 0px" });
    $$("#main section[id]").forEach((s) => spy.observe(s));
    document.body.classList.toggle("home", isHome);
    topBar();
  }
  // accueil : la barre du haut reste cachée sur la photo, jusqu'à la section demoreel
  function topBar() { const reel = $("#demoreel"); document.body.classList.toggle("on-hero", !!reel && reel.getBoundingClientRect().top > innerHeight * .4); }
  ["scroll", "resize"].forEach((n) => addEventListener(n, topBar, { passive: true }));
  const toHash = () => { const el = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); return !!el; };
  const base = (u) => u.pathname.split("/").pop().replace(/\.html$/, "").replace(/^index$/, "");
  function closeMenus() {
    document.body.classList.remove("nav-open");
    $$("#top [aria-expanded]").forEach((b) => b.setAttribute("aria-expanded", "false"));
  }
  function applyFilter() { $$(".grid li").forEach((li) => { li.hidden = filter !== "all" && !li.dataset.type.split(" ").includes(filter); }); }

  document.addEventListener("click", (e) => {
    const el = e.target.closest("a,button");
    if (!e.target.closest(".drop")) $$(".drop button").forEach((b) => b.setAttribute("aria-expanded", "false"));
    if (!el) return;
    if (el.matches(".burger")) { const o = document.body.classList.toggle("nav-open"); el.setAttribute("aria-expanded", o); return; }
    if (el.matches(".drop button")) {
      const o = el.getAttribute("aria-expanded") !== "true";
      $$(".drop button").forEach((b) => b.setAttribute("aria-expanded", b === el && o)); return;
    }
    if (el.dataset.lang) { lang = el.dataset.lang; store.set("lang", lang); if (/[?&]lang=/.test(location.search) && onWeb) { const u = new URL(location.href); u.searchParams.delete("lang"); history.replaceState(null, "", u.href); } const y = scrollY; header(); render(); scrollTo(0, y); return; }
    if (el.dataset.filter) { filter = el.dataset.filter; $$("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", b === el)); applyFilter(); return; }
    if (el.matches(".track .toggle")) { const li = el.closest(".track"); toggle(lists.get(li.closest(".tracks").dataset.list), +li.dataset.i); return; }
    if (el.dataset.do) { ({ play: () => toggle(), next: () => step(1), prev: () => step(-1), mute, close: stop })[el.dataset.do](); return; }

    const box = el.closest(".video");
    if (box && onWeb && !e.ctrlKey && !e.metaKey) {
      e.preventDefault(); audio.pause(); stopVideos(); box.classList.add("on");
      box.insertAdjacentHTML("beforeend", `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(box.dataset.video)}?autoplay=1&rel=0" title="YouTube" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`);
      return;
    }
    if (el.tagName !== "A" || el.target || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    const u = new URL(el.href);
    if (u.origin !== location.origin || !["", "project", "demos"].includes(base(u))) return;
    const drop = el.closest(".drop");
    if (drop) { drop.classList.add("shut"); drop.addEventListener("pointerleave", () => drop.classList.remove("shut"), { once: true }); el.blur(); }
    closeMenus();
    if (!onWeb) return; // ouvert en double-cliquant : navigation classique
    e.preventDefault();
    const same = base(u) === base(location) && u.search === location.search;
    if (u.href !== location.href) history.pushState(null, "", u.href);
    if (!same) render();
    if (el.matches("[data-keep]") || $(".demos") && el.closest(".styles")) return;
    if (!toHash()) { scrollTo(0, 0); if (!same) { const h = $("#main h1"); h.tabIndex = -1; h.focus({ preventScroll: true }); } }
  });
  addEventListener("popstate", () => { render(); if (location.hash) toHash(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenus(); });
  document.addEventListener("error", (e) => { const i = e.target; if (i.dataset?.fallback) { i.src = i.dataset.fallback; delete i.dataset.fallback; } }, true);

  document.addEventListener("submit", async (e) => {
    if (!e.target.matches(".form")) return;
    e.preventDefault();
    const f = e.target, d = Object.fromEntries(new FormData(f)), note = $("[role=status]", f), who = `${d.first} ${d.last}`;
    if (!SITE.formKey) {
      location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Portfolio : ${who}`)}&body=${encodeURIComponent(`${d.message}\n\n${who}\n${d.email}`)}`; return;
    }
    note.textContent = t("sending");
    try {
      const r = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ access_key: SITE.formKey, subject: `Portfolio : ${who}`, name: who, email: d.email, message: d.message }) });
      if (!r.ok) throw new Error(r.status);
      note.textContent = t("sent"); f.reset();
    } catch { note.textContent = `${t("failed")} ${SITE.email}`; }
  });

  /* ---------- lecteur ---------- */
  const audio = new Audio(); audio.preload = "none";
  let queue = [], at = -1, wantSeek = null;
  const now = () => queue[at];
  function load(list, i, frac) {
    queue = list; at = i; wantSeek = frac ?? null;
    audio.src = `assets/audio/${encodeURIComponent(now().file)}`;
    playerBar(); start();
  }
  function start() { stopVideos(); audio.play().catch((e) => { if (e.name !== "AbortError") { document.body.classList.add("audio-error"); sync(); } }); }
  function toggle(list, i) {
    if (list && list[i].file !== now()?.file) return load(list, i);
    if (!now()) return;
    if (list) { queue = list; at = i; }
    audio.paused ? start() : audio.pause();
  }
  function step(n) { if (queue.length) load(queue, (at + n + queue.length) % queue.length); }
  function stop() { audio.pause(); audio.removeAttribute("src"); audio.load(); queue = []; at = -1; $("#player").hidden = true; document.body.classList.remove("has-player"); sync(); paint(); }
  function seek(frac) { const d = audio.duration; if (Number.isFinite(d) && d > 0) audio.currentTime = frac * d; else wantSeek = frac; }

  // volume : 0 à 1, gardé d'une visite à l'autre ; "heard" est le dernier niveau audible, celui qu'on retrouve en remettant le son
  let heard = Math.min(1, Math.max(.1, +store.get("volume") || 1)), level = heard;
  function setVolume(v) { level = v; audio.volume = v * v; showVolume(); } // au carré : progression plus naturelle à l'oreille
  function mute() { setVolume(level ? 0 : heard); }
  function showVolume() {
    const b = $("#player .mute"), i = $("#player .level input"); if (!b) return;
    b.innerHTML = level ? (level > .5 ? ICON.loud : ICON.low) : ICON.mute; b.setAttribute("aria-label", t(level ? "mute" : "unmute"));
    i.value = Math.round(level * 100); i.style.setProperty("--v", level); i.setAttribute("aria-valuetext", `${i.value} %`);
  }
  setVolume(level);
  // iPhone et iPad ne laissent pas un site régler le volume : on y cache le réglage
  { const probe = new Audio(); probe.volume = .5; setTimeout(() => document.body.classList.toggle("no-volume", probe.volume !== .5)); }

  function playerBar() {
    const k = now(), el = $("#player");
    document.body.classList.remove("audio-error"); document.body.classList.add("has-player");
    el.hidden = false; el.setAttribute("aria-label", t("player")); el.dataset.file = k.file;
    el.innerHTML = `<div class="wrap">${coverHtml(k)}<div class="names"><strong>${esc(k.title)}</strong><span>${esc(k.artist || SITE.name)}</span></div>
      <div class="keys"><button type="button" data-do="prev" aria-label="${t("prevTrack")}">${ICON.prev}</button><button type="button" class="toggle" data-do="play">${ICON.play}</button><button type="button" data-do="next" aria-label="${t("nextTrack")}">${ICON.next}</button></div>
      ${scrub(k)}<span class="time"></span>
      <div class="end"><div class="volume"><button type="button" class="mute" data-do="mute"></button><div class="level"><input type="range" min="0" max="100" step="5" aria-label="${t("volume")}"></div></div>
      <button type="button" class="x" data-do="close" aria-label="${t("close")}">${ICON.close}</button></div></div>`;
    showVolume();
    if ("mediaSession" in navigator) {
      const art = coverOf(k);
      navigator.mediaSession.metadata = new MediaMetadata({ title: k.title, artist: k.artist || SITE.name, artwork: art ? [{ src: new URL(`assets/img/small/${art}`, location.href).href }] : [] });
      navigator.mediaSession.setActionHandler("nexttrack", () => step(1));
      navigator.mediaSession.setActionHandler("previoustrack", () => step(-1));
    }
  }
  const active = () => (now() ? $$(`[data-file="${CSS.escape(now().file)}"]`) : []);
  function sync() {
    $$(".track.on").forEach((r) => { r.classList.remove("on"); r.style.removeProperty("--p"); $("input", r).value = 0; $(".time", r).textContent = clock(wave(r.dataset.file)?.[0]); });
    $$(".track .toggle").forEach((b) => { b.innerHTML = ICON.play; b.setAttribute("aria-label", `${t("play")} ${$("strong", b.parentElement).textContent}`); });
    const run = !audio.paused;
    active().forEach((r) => { r.classList.add("on"); const b = $(".toggle", r); b.innerHTML = run ? ICON.pause : ICON.play; b.setAttribute("aria-label", `${t(run ? "pause" : "play")} ${now().title}`); });
    const s = $("#player .names span"); if (s && document.body.classList.contains("audio-error")) s.textContent = t("audioError");
  }
  function paint() {
    const d = Number.isFinite(audio.duration) ? audio.duration : wave(now()?.file || "")?.[0], p = d ? audio.currentTime / d : 0;
    active().forEach((r) => { r.style.setProperty("--p", p); const i = $("input", r); if (!i.matches(":active")) i.value = Math.round(p * 1000); i.setAttribute("aria-valuetext", clock(audio.currentTime)); $(".time", r).textContent = `${clock(audio.currentTime)} / ${clock(d)}`; });
  }
  document.addEventListener("input", (e) => {
    if (e.target.closest(".level")) return setVolume(e.target.value / 100);
    const s = e.target.closest(".scrub"); if (!s) return;
    const host = s.closest("[data-file]"), frac = e.target.value / 1000;
    if (host.dataset.file === now()?.file) { seek(frac); paint(); } else load(lists.get(host.closest(".tracks").dataset.list), +host.dataset.i, frac);
  });
  document.addEventListener("change", (e) => { if (e.target.closest(".level") && level >= .1) store.set("volume", heard = level); });
  audio.addEventListener("loadedmetadata", () => { if (wantSeek !== null) { audio.currentTime = wantSeek * audio.duration; wantSeek = null; } paint(); });
  audio.addEventListener("timeupdate", paint);
  ["play", "pause"].forEach((n) => audio.addEventListener(n, sync));
  audio.addEventListener("ended", () => { if (at < queue.length - 1) step(1); else { audio.currentTime = 0; sync(); paint(); } });

  header(); render();
  if (location.hash) requestAnimationFrame(toHash);
})();
