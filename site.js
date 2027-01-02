/* ========== À MODIFIER : tout ton contenu est ici, pour toutes les pages ========== */
const SITE = {
  nom: "Scoff",
  logiciels: "Premiere Pro, After Effects",
  email: "scoff.offi@gmail.com",
  reseaux: [ // url = lien ; copie = texte copié au clic (Discord n'a pas de lien de profil)
    { id: "tiktok", nom: "TikTok", pseudo: "@scoff.mp4", url: "https://www.tiktok.com/@scoff.mp4" },
    { id: "instagram", nom: "Instagram", pseudo: "@scoffmp4", url: "https://www.instagram.com/scoffmp4/" },
    { id: "youtube", nom: "YouTube", pseudo: "@scoff.mp4", url: "https://www.youtube.com/@scoff.mp4" },
    { id: "x", nom: "X", pseudo: "@Scoffmp4", url: "https://x.com/Scoffmp4" },
    { id: "discord", nom: "Discord", pseudo: "21scoff.", copie: "21scoff." },
  ],
  projets: [ // video = 16:9 ; mobile = 9:16 (facultatif) ; extrait = boucle muette (facultatif) ; vues = chiffres affichés (facultatif)
    { titre: "Test monteur @TiboInShape, version extrême", texte: "Chaque phrase de Tibo InShape est prise au pied de la lettre, en beaucoup trop grand, dans de vrais décors.",
      vues: "94 000 vues sur TikTok en 8 heures (relevé du 2 janvier 2027)",
      video: "https://youtu.be/VRMoVFizySI", mobile: "https://youtube.com/shorts/ydPi0yXsHec" },
    { titre: "Test monteur @TiboInShape", texte: "Tibo InShape donne quinze consignes face caméra. Chacune s'exécute au moment où il la prononce, avec le rush et la timeline visibles à côté.",
      vues: "347 000 vues sur YouTube en 6 jours (relevé du 2 janvier 2027)",
      video: "https://youtu.be/CrTQNhwL6rc", mobile: "https://youtube.com/shorts/sRrtQOAPb-w" },
    { titre: "Annonce streameur", texte: "Un appel Discord entre trois streameurs tourne à la bande-annonce : direction la Thaïlande, objectif rank 1.",
      video: "https://youtu.be/Cn0MqEPeaL0", mobile: "https://youtube.com/shorts/LtY-M7AXU3c", extrait: "media/annonce.mp4" },
    { titre: "Edit Valorant", texte: "Un edit de gameplay Valorant, monté sur Premiere Pro et After Effects.", video: "https://youtu.be/jEDUX6LFLX8" },
  ],
};
/* ================================================================================== */

// Extraits de media/rush-montage.mp4 : fin en secondes, effet, consigne donnée dans le rush, couleur de piste
const EXTRAITS = [
  [2.34, "Spectre", "une petite musique de fond", "#c074ff"],
  [5.08, "Étalonnage", "une petite colorimétrie", "#ff8c32"],
  [7.36, "Relief et pluie", "des effets", "#3cc4a8"],
  [9.8, "Fond vert", "des green screens", "#45c97a"],
  [11.16, "Image", "une image, juste ici", "#ffcb2f"],
  [16.56, "Film d’horreur", "du texte au moment où je parle", "#ff5c9a"],
];

const ICONES = {
  tiktok: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
  instagram: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.5-3.7a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6Z",
  youtube: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  x: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  discord: "M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z",
  mail: "M2 4h20a2 2 0 0 1 2 2v.6l-12 6.9L0 6.6V6a2 2 0 0 1 2-2Zm22 5v9a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V9l12 6.8Z",
};

const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const $ = id => document.getElementById(id);
const svg = html => { const t = document.createElement("template"); t.innerHTML = html; return t.content.firstElementChild; };
const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;

const ytId = url => (url.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/)([\w-]{11})/) || [])[1];
console.assert(ytId("https://youtu.be/abcdefghijk") === "abcdefghijk" && ytId("https://www.youtube.com/shorts/abcdefghijk?x=1") === "abcdefghijk" && ytId("") === undefined, "ytId");

// joue une vidéo muette seulement quand elle est à l'écran
function auto(video, zone = video) {
  let voulu = !calme, visible = false;
  const maj = () => voulu && visible ? video.play().catch(() => {}) : video.pause();
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; maj(); }).observe(zone);
  return () => { voulu = !voulu; maj(); return voulu; };
}

function lecteur(url, titre, haut, extrait) {
  const id = ytId(url), cls = haut ? "ecran haut" : "ecran";
  const mini = `https://i.ytimg.com/vi/${id}/`;
  const b = el("button", { className: cls, type: "button", ariaLabel: "Lire : " + titre });
  if (extrait) {
    const v = el("video", { src: extrait, muted: true, loop: true, playsInline: true, preload: "metadata", poster: mini + "maxresdefault.jpg" });
    b.append(v);
    auto(v);
  } else b.append(el("img", { src: mini + "maxresdefault.jpg", alt: "", loading: "lazy",
    // pas de miniature HD : YouTube renvoie une vignette grise de 120 px
    onload() { if (this.naturalWidth <= 120) this.src = mini + "hqdefault.jpg"; },
    onerror() { this.onerror = null; this.src = mini + "hqdefault.jpg"; } }));
  b.append(el("span", { className: "lire", textContent: "Lire" }));
  // le lecteur YouTube n'est chargé qu'au clic : page rapide, pas de cookies avant
  b.onclick = () => {
    const f = el("iframe", { src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`, title: titre, allow: "autoplay; encrypted-media; picture-in-picture", allowFullscreen: true, referrerPolicy: "strict-origin-when-cross-origin" });
    b.replaceWith(el("div", { className: cls }, f));
    f.focus();
  };
  return b;
}

const projets = () => SITE.projets.map(p => el("article", { className: p.mobile ? "projet double" : "projet" },
  el("div", { className: "formats" }, lecteur(p.video, p.titre, false, p.extrait), ...(p.mobile ? [lecteur(p.mobile, p.titre + " (format téléphone)", true)] : [])),
  el("div", { className: "legende" }, el("h3", { textContent: p.titre }), el("p", { textContent: p.texte }), ...(p.vues ? [el("p", { className: "vues", textContent: p.vues })] : []))));

const icone = id => svg(`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONES[id]}"/></svg>`);

// un lien par réseau ; Discord devient un bouton qui copie le pseudo
function lienReseau(r) {
  const pseudo = el("span", { className: "pseudo", textContent: r.pseudo, ariaLive: "polite" });
  const contenu = [icone(r.id), el("span", { className: "nom", textContent: r.nom }), pseudo];
  if (!r.copie) return el("a", { className: "reseau " + r.id, href: r.url, ...(r.url.startsWith("http") && { target: "_blank", rel: "noopener" }) }, ...contenu);
  const b = el("button", { className: "reseau " + r.id, type: "button", title: "Copier le pseudo" }, ...contenu);
  b.onclick = async () => {
    try { await navigator.clipboard.writeText(r.copie); pseudo.textContent = "Pseudo copié"; }
    catch { getSelection().selectAllChildren(pseudo); return; } // copie refusée : le pseudo est sélectionné
    setTimeout(() => pseudo.textContent = r.pseudo, 1800);
  };
  return b;
}
const MAIL = { id: "mail", nom: "E-mail", pseudo: SITE.email, url: "mailto:" + SITE.email };

/* Montage à gauche de la tête de lecture, rush à droite.
   La vidéo contient les deux l'un sous l'autre : toujours synchro. Le <canvas> n'affiche que le rush. */
function comparateur(zone, piste, base = "") {
  const video = el("video", { src: base + "media/rush-montage.mp4", muted: true, loop: true, playsInline: true, preload: "auto", poster: base + "media/rush-montage.jpg" });
  const rush = el("canvas", { width: 960, height: 540 });
  const curseur = el("input", { type: "range", min: 0, max: 100, value: 50, ariaLabel: "Comparer le montage (à gauche) et le rush (à droite)" });
  const tete = el("div", { className: "tete" }, el("span", { textContent: "Montage" }), el("span", { textContent: "Rush" }));
  zone.classList.add("comparateur");
  zone.append(video, rush, curseur, tete);

  const place = v => { v = Math.min(100, Math.max(0, v)); curseur.value = v; zone.style.setProperty("--x", v + "%"); };
  curseur.oninput = () => place(+curseur.value);
  const vise = e => { const r = zone.getBoundingClientRect(); place((e.clientX - r.left) / r.width * 100); };
  zone.onpointerdown = e => { zone.setPointerCapture(e.pointerId); zone.classList.remove("intro"); vise(e); };
  zone.onpointermove = e => { if (zone.hasPointerCapture(e.pointerId)) vise(e); };
  place(calme ? 50 : 6);
  if (!calme) setTimeout(() => { if (curseur.value == 6) { zone.classList.add("intro"); place(62); } }, 700);

  const ctx = rush.getContext("2d");
  const attente = el("img", { src: video.poster, onload: () => { if (video.readyState < 2) ctx.drawImage(attente, 0, 540, 960, 540, 0, 0, 960, 540); } });
  if (calme) video.currentTime = 4.4; // animations désactivées : image fixe parlante au lieu du tout début
  const lit = el("div", { className: "tete-piste" });
  const consigne = el("p", { className: "consigne" });
  const clips = EXTRAITS.map(([fin, nom, , couleur], i) => {
    const debut = i ? EXTRAITS[i - 1][0] : 0;
    const b = el("button", { type: "button", className: "clip", title: nom, textContent: nom });
    b.style.cssText = `flex-grow:${fin - debut};--c:${couleur}`;
    b.onclick = () => { video.currentTime = debut + .02; };
    return b;
  });
  const bascule = auto(video, zone);
  const pause = el("button", { type: "button", className: "pause", textContent: calme ? "Lecture" : "Pause" });
  pause.onclick = () => { pause.textContent = bascule() ? "Pause" : "Lecture"; };
  piste.classList.add("piste");
  piste.append(el("div", { className: "barre" }, consigne, pause), el("div", { className: "clips" }, ...clips, lit));

  let actif = -1;
  const image = () => {
    if (video.readyState > 1) {
      ctx.drawImage(video, 0, 540, 960, 540, 0, 0, 960, 540);
      lit.style.left = video.currentTime / video.duration * 100 + "%";
      const i = Math.max(0, EXTRAITS.findIndex(e => video.currentTime < e[0]));
      if (i !== actif) {
        clips[actif]?.classList.remove("actif");
        clips[actif = i].classList.add("actif");
        consigne.textContent = `Il demande « ${EXTRAITS[i][2]} »`;
      }
    }
    video.requestVideoFrameCallback ? video.requestVideoFrameCallback(image) : requestAnimationFrame(image);
  };
  video.addEventListener("loadeddata", image, { once: true });
}

/* La mascotte : ses yeux suivent le pointeur (ou le lien sélectionné au clavier). */
function canard(zone) {
  const oeil = (id, cx, cy, rx, ry) => `<clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>
    <g clip-path="url(#${id})"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#d2fbd0"/><ellipse class="iris" cx="${cx}" cy="${cy}" rx="17" ry="18" fill="#2f5e1e"/><rect class="paupiere" x="${cx - 50}" y="${cy - 90}" width="100" height="84" fill="#614a66" stroke="#1d0f1f" stroke-width="5"/></g>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none"/>`;
  const s = svg(`<svg viewBox="250 80 500 820" class="canard" role="img" aria-label="La mascotte de Scoff : un canard violet à bonnet noir"><g stroke="#1d0f1f" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
    <path d="M462 920 510 575l45 345Z" fill="#e4e1e6"/>
    <path d="M408 215 420 600 510 610 664 600 658 300 600 215Z" fill="#4a1f4d"/>
    <path d="M392 575C372 660 376 800 376 920H461L494 650 430 600ZM690 560C704 640 700 700 712 780L728 920H541L512 640 600 590Z" fill="#1f4d70"/>
    <path d="M627 675C660 740 654 830 656 920" fill="none"/>
    <path d="M420 548C396 556 390 580 396 606 440 636 474 620 493 648 500 600 470 560 420 548ZM664 536C700 548 690 580 686 606 620 640 560 610 494 648 506 610 520 580 540 566 590 578 640 574 664 536Z" fill="#122b40"/>
    <path d="M492 650 484 682H500Z" fill="#c9c9cf" stroke-width="4"/>
    <path d="M425 212C440 160 520 135 552 108 590 92 622 118 638 138 640 190 650 220 660 268L560 230Z" fill="#2b2b2d"/>
    <path d="M540 140C575 142 600 150 622 172" fill="none"/>
    <path d="M400 204C440 190 500 176 552 190 600 206 640 246 676 274 678 300 670 325 662 338 630 320 600 270 540 252 490 240 440 246 404 262 396 240 398 220 400 204Z" fill="#2b2b2d"/>
    ${oeil("og", 445, 336, 31, 35)}${oeil("od", 551, 334, 37, 36)}
    <path d="M272 440C268 418 300 424 330 432 390 430 430 402 448 378 462 364 482 370 488 385 496 402 514 412 524 425 500 452 470 476 410 482 356 484 318 470 285 456 276 452 272 446 272 440Z" fill="#e6a91c"/>
    <path d="M320 446C340 452 356 460 372 466M434 404C446 396 462 396 474 400" fill="none" stroke="#8a5e0a" stroke-width="4"/>
  </g></svg>`);
  zone.append(s);
  const iris = s.querySelectorAll(".iris");
  const regarde = (x, y) => {
    const r = s.getBoundingClientRect(), dx = x - (r.left + r.width * .5), dy = y - (r.top + r.height * .31);
    const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 160);
    iris.forEach(i => i.style.transform = `translate(${dx / d * 15 * k}px,${dy / d * 13 * k + 4}px)`);
  };
  addEventListener("pointermove", e => regarde(e.clientX, e.clientY), { passive: true });
  addEventListener("pointerdown", e => regarde(e.clientX, e.clientY), { passive: true });
  addEventListener("focusin", e => { const r = e.target.getBoundingClientRect(); regarde(r.left + r.width / 2, r.top + r.height / 2); });
}
