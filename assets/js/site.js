/* Effets propres à Labo Perspectives. Le socle gère l'ouverture, les transitions, l'en-tête, le menu, les boucles et la
   bibliothèque d'effets. Chaque effet propre porte data-effet="nom-du-plan" dans la page. */
import { demarrer, boucle, versObjet, quand, suivre, lacher, etat } from './socle/index.js?v=1';
const retour = () => etat.arrivee === 'retour' || document.documentElement.classList.contains('secours');

const gsap = window.gsap;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ST = () => window.ScrollTrigger;

/* Une fois, à l'entrée d'une section (drapeau dans onEnter, ScrollTrigger gardé). */
function aLEntree(section, fn, start = 'top 75%') {
  if (!section || !ST()) { fn(); return; }
  let fait = false;
  ST().create({ trigger: section, start, onEnter: () => { if (!fait) { fait = true; fn(); } }, onEnterBack: () => { if (!fait) { fait = true; fn(); } } });
}

/* ---------- Accueil : ouverture ---------- */
const HERO = '.hero-sur, .hero-titre, .hero-intro, .hero-actions, .hero-info';
function heroArrivee(tl, t0) {
  if (!$('.hero-titre')) return;
  tl.fromTo('.hero-titre', { opacity: 0 }, { opacity: 1, duration: 0.01 }, t0)
    .fromTo('.hero-ligne', { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.09, ease: 'power3.out' }, t0)
    .fromTo('.hero-sur, .hero-intro, .hero-actions, .hero-info', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.07, ease: 'power2.out' }, t0 + 0.15)
    .call(coteOuverture, null, t0 + 0.2)
    .call(() => document.documentElement.classList.add('hero-fini'), null, t0 + 1.0);
}
function coteOuverture() {
  if (!gsap || !$('.cote-trait')) return;
  gsap.fromTo('.cote-trait', { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'power2.inOut' });
  gsap.fromTo('.cote-texte', { opacity: 0 }, { opacity: 1, duration: 0.4, delay: 0.8 });
}
/* Boucle du premier écran : la photo respire, les pointillés de sélection avancent autour d'elle. */
function premierEcran() {
  const v = $('.hero-visuel'); if (!v) return;
  const img = $('.hero-media img', v), rect = $('.hero-fourmis rect', v);
  boucle(v, (dt, t) => {
    if (img) img.style.setProperty('--respire', (1.035 + Math.sin(t * 0.45) * 0.03).toFixed(4));
    if (rect) rect.style.setProperty('--fourmis', (-t * 14).toFixed(1));
  });
}

/* ---------- Le moment : « Du trait au laboratoire » ---------- */
function moment() {
  const sec = $('.moment'); if (!sec || !gsap || !ST()) return;
  sec.dataset.etape = '1';
  const traits = $$('.pl-trace line', sec), cotes = $$('.pl-cotes line', sec);
  const meubles = $$('.pl-meuble', sec);
  const tl = gsap.timeline({ defaults: { ease: 'none' } });
  /* États de départ au temps 0, puis un fromTo par élément (immediateRender: false). */
  tl.set(traits.concat(cotes), { strokeDasharray: 1, strokeDashoffset: 1 }, 0)
    .set('.pl-murs', { opacity: 0 }, 0)
    .set(meubles, { opacity: 0, y: -70 }, 0)
    .set('.pl-tuyau', { strokeDasharray: 1, strokeDashoffset: 1 }, 0)
    .set('.pl-descente, .pl-flux, .pl-lumiere, .pl-reperes', { opacity: 0 }, 0)
    .set('.moment-dessin', { opacity: 1 }, 0)
    .set('.feuille', { autoAlpha: 0, y: 50 }, 0)
    .set('.moment-photo', { clipPath: 'inset(0% 0% 0% 100%)' }, 0);
  const IR = { immediateRender: false };
  /* PL 01 : la pièce se trace. */
  tl.fromTo($$('.pl-trame', sec), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.35, stagger: 0.008, ...IR }, 0.04)
    .fromTo(traits.filter((l) => !l.classList.contains('pl-trame')), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.3, stagger: 0.02, ...IR }, 0.12)
    .fromTo(cotes, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.25, stagger: 0.03, ...IR }, 0.45);
  /* PL 02 : la pièce se meuble. */
  tl.fromTo('.pl-murs', { opacity: 0 }, { opacity: 1, duration: 0.2, ...IR }, 1.0)
    .fromTo($$('.pl-trame', sec), { opacity: 1 }, { opacity: 0.3, duration: 0.2, ...IR }, 1.0)
    .fromTo(meubles, { opacity: 0, y: -70 }, { opacity: 1, y: 0, duration: 0.18, stagger: 0.03, ease: 'power2.out', ...IR }, 1.04)
    .fromTo('.pl-tuyau', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.2, ...IR }, 1.3)
    .fromTo('.pl-descente', { opacity: 0 }, { opacity: 1, duration: 0.1, ...IR }, 1.42)
    .fromTo('.pl-lumiere, .pl-flux', { opacity: 0 }, { opacity: 1, duration: 0.15, ...IR }, 1.45)
    .fromTo('.pl-reperes', { opacity: 0 }, { opacity: 1, duration: 0.12, ...IR }, 1.55);
  /* PL 03 : le plan 2D et le devis. */
  tl.fromTo('.moment-dessin', { opacity: 1 }, { opacity: 0.22, duration: 0.2, ...IR }, 1.98)
    .fromTo('.feuille-plan', { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.25, ease: 'power2.out', ...IR }, 2.0)
    .fromTo('.feuille-devis', { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.25, ease: 'power2.out', ...IR }, 2.12);
  /* PL 04 : la vraie photo prend la place du dessin. */
  tl.fromTo('.feuille', { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.15, ...IR }, 3.05)
    .fromTo('.moment-photo', { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.45, ease: 'power2.inOut', ...IR }, 3.05)
    .to({}, { duration: 0.01 }, 3.99);
  const etape = (p) => String(Math.min(4, 1 + Math.floor(p * 4 + 0.02)));
  const num = $('.pl-n', sec);
  const maj = (self) => {
    const e = etape(self.progress);
    if (sec.dataset.etape !== e) { sec.dataset.etape = e; if (num) num.textContent = `PL 0${e}`; }
  };
  ST().create({ trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 0.5, animation: tl, invalidateOnRefresh: true, onUpdate: maj, onRefresh: maj });
  /* L'air file dans le conduit d'aspiration. */
  const flux = $('.pl-flux', sec);
  if (flux) boucle(sec, (dt, t) => flux.style.setProperty('--flux', (-t * 60).toFixed(1)));
}

/* ---------- Petites animations du métier ---------- */
function petitesAnimations() {
  if (!gsap) return;
  if (retour()) { $$('.picto-flux').forEach((flux) => boucle(flux.closest('.fabricant-picto'), (dt, t) => flux.style.setProperty('--flux', (-t * 0.35).toFixed(3)))); $$('.coches path').forEach((p) => p.style.setProperty('--coche', 0)); return; }
  /* Fabricants : l'air file dans le conduit Zubler, le siège Dauphin pivote, la lampe Dental Art s'allume. */
  $$('.picto-flux').forEach((flux) => boucle(flux.closest('.fabricant-picto'), (dt, t) => flux.style.setProperty('--flux', (-t * 0.35).toFixed(3))));
  $$('.picto-siege').forEach((siege) => aLEntree(siege.closest('.fabricant-picto'), () => gsap.fromTo(siege, { '--pivot': -28 }, { '--pivot': 0, duration: 1.6, ease: 'elastic.out(1, 0.35)', delay: 0.3 }), 'top 85%'));
  $$('.fabricant-picto svg').forEach((s, i) => {
    const traits = $$('path, rect', s).filter((p) => !p.classList.contains('picto-flux'));
    traits.forEach((p) => p.setAttribute('pathLength', '1'));
    gsap.set(traits, { strokeDasharray: 1, strokeDashoffset: 1 });
    aLEntree(s.closest('.fabricant, .pa-fab') || s, () => gsap.to(traits, { strokeDashoffset: 0, duration: 0.9, stagger: 0.08, delay: (i % 4) * 0.12, ease: 'power2.out' }), 'top 85%');
  });
  /* Références : une cote mesure la rangée de photos. */
  $$('[data-effet="cotes-realisations"]').forEach((c) => {
    const t = $('.cote-trait', c), x = $('.cote-texte', c);
    gsap.set(t, { scaleX: 0 }); gsap.set(x, { opacity: 0 });
    aLEntree(c, () => { gsap.to(t, { scaleX: 1, duration: 1.1, ease: 'power2.inOut' }); gsap.to(x, { opacity: 1, duration: 0.4, delay: 0.7 }); }, 'top 85%');
  });
  /* Maintenance : les points du contrat se cochent. */
  $$('[data-effet="coches-maintenance"]').forEach((carte) => {
    const p = $$('.coches path', carte);
    aLEntree(carte, () => gsap.fromTo(p, { '--coche': 1 }, { '--coche': 0, duration: 0.6, stagger: 0.35, ease: 'power2.out', delay: 0.2 }));
  });
  /* Grand appel : un trait de crayon souligne le titre. */
  $$('[data-effet="trait-appel"]').forEach((t) => {
    gsap.set(t, { scaleX: 0 });
    aLEntree(t.parentElement, () => gsap.to(t, { scaleX: 1, duration: 0.9, ease: 'power2.inOut', delay: 0.3 }), 'top 80%');
  });
}


/* ---------- Pages intérieures ---------- */
function pagesInterieures() {
  if (!gsap) return;
  const rt = retour();
  /* Savoir-faire : la frise des quatre temps se trace, les étapes s'allument une à une. */
  if (!rt) $$('[data-effet="frise-methode"]').forEach((f) => {
    const l = $('.frise-ligne', f), e = $$('.frise-etape', f);
    gsap.set(l, { scaleX: 0 }); gsap.set(e, { opacity: 0.25 });
    aLEntree(f, () => { gsap.to(l, { scaleX: 1, duration: 1.4, ease: 'power2.inOut' }); gsap.to(e, { opacity: 1, duration: 0.4, stagger: 0.3, delay: 0.15 }); }, 'top 80%');
  });
  /* Partenaires : la frise des années se trace. */
  if (!rt) $$('[data-effet="frise-annees"]').forEach((f) => {
    const l = $('.annees-ligne', f), e = $$('li', f);
    gsap.set(l, { scaleX: 0 }); gsap.set(e, { opacity: 0, y: 14 });
    aLEntree(f, () => { gsap.to(l, { scaleX: 1, duration: 1.2, ease: 'power2.inOut' }); gsap.to(e, { opacity: 1, y: 0, duration: 0.5, stagger: 0.25, delay: 0.2 }); }, 'top 85%');
  });
  /* Réalisations : les photos de la mosaïque se posent comme des planches (jouée à l'ouverture). */
  const mos = $('[data-effet="mosaique"]');
  if (mos && !rt) {
    const li = $$('li', mos);
    window.__mosaique = () => gsap.fromTo(li, { opacity: 0, y: 30, rotate: (i) => (i % 2 ? 2 : -2) }, { opacity: 1, y: 0, rotate: 0, duration: 0.7, stagger: 0.09, ease: 'power3.out', clearProps: 'transform' });
  }
  /* Contact : une onde part du point d'Esbly. */
  $$('[data-effet="onde-esbly"]').forEach((svg) => {
    const o = $$('.onde', svg);
    boucle(svg, (dt, t) => o.forEach((c, i) => {
      const k = ((t * 0.45 + i * 0.5) % 1);
      c.setAttribute('r', (14 + k * 70).toFixed(1));
      c.style.opacity = (1 - k).toFixed(2);
    }));
  });
  /* 404 : la pièce manquante clignote en pointillés. */
  $$('[data-effet="plan-404"]').forEach((svg) => {
    const r = $('.piece-manquante', svg);
    boucle(svg, (dt, t) => r.style.setProperty('--fourmis', (-t * 16).toFixed(1)));
  });
}

/* ---------- Visionneuse des réalisations (lien propre à chaque photo : #grall-2) ---------- */
function visionneuse() {
  const fen = $('[data-visionneuse-fenetre]'); if (!fen) return;
  const boutons = $$('[data-visionneuse]');
  const cadre = $('[data-visionneuse-cadre]', fen), leg = $('[data-visionneuse-legende]', fen);
  let i = -1, retour = null, img = null;
  const montrer = (n) => {
    i = (n + boutons.length) % boutons.length;
    const b = boutons[i], src = $('img', b);
    if (!img) { img = document.createElement('img'); cadre.prepend(img); }
    const grande = (src.currentSrc || src.src).replace(/-(480|960)\.webp/, '-1600.webp');
    img.src = grande; img.alt = src.alt; leg.textContent = src.alt;
    history.replaceState(null, '', '#' + b.dataset.visionneuse);
  };
  const ouvrir = (n) => {
    retour = document.activeElement; fen.hidden = false; suivre(fen);
    document.documentElement.classList.add('defilement-bloque'); montrer(n); $('[data-visionneuse-fermer]', fen).focus();
  };
  const fermer = () => {
    fen.hidden = true; lacher(fen); document.documentElement.classList.remove('defilement-bloque');
    history.replaceState(null, '', location.pathname + location.search);
    (retour || boutons[i] || document.body).focus?.();
  };
  boutons.forEach((b, n) => b.addEventListener('click', () => ouvrir(n)));
  $('[data-visionneuse-prec]', fen).addEventListener('click', () => montrer(i - 1));
  $('[data-visionneuse-suiv]', fen).addEventListener('click', () => montrer(i + 1));
  $('[data-visionneuse-fermer]', fen).addEventListener('click', fermer);
  fen.addEventListener('click', (e) => { if (e.target === fen) fermer(); });
  document.addEventListener('keydown', (e) => {
    if (fen.hidden) return;
    if (e.key === 'Escape') fermer();
    else if (e.key === 'ArrowLeft') montrer(i - 1);
    else if (e.key === 'ArrowRight') montrer(i + 1);
    else if (e.key === 'Tab') {
      const f = $$('button', fen); const a = f.indexOf(document.activeElement);
      e.preventDefault(); f[(a + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  let x0 = null;
  fen.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  fen.addEventListener('touchend', (e) => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) montrer(i + (d < 0 ? 1 : -1)); x0 = null; });
  const h = location.hash.slice(1);
  const n = boutons.findIndex((b) => b.dataset.visionneuse === h);
  if (n >= 0) quand('pret', () => ouvrir(n));
}

/* ---------- Demande d'étude en trois étapes, récapitulatif en direct ---------- */
function demandeEtude() {
  const f = $('[data-etapes]'); if (!f) return;
  const etapes = $$('.etape', f), cadre = f.closest('.co-form-cadre'), indic = $$('.etapes-indic span');
  let n = 0;
  const aller = (k, focus = true) => {
    const h0 = cadre.offsetHeight;
    etapes.forEach((e, j) => e.classList.toggle('actif', j === k));
    indic.forEach((s, j) => s.classList.toggle('actif', j <= k));
    n = k;
    const h1 = cadre.scrollHeight;
    if (gsap && focus) gsap.fromTo(cadre, { height: h0 }, { height: h1, duration: 0.45, ease: 'power3.out', clearProps: 'height', onComplete: () => window.ScrollTrigger && window.ScrollTrigger.refresh() });
    if (focus) $('legend', etapes[k]).scrollIntoView({ block: 'nearest' });
    if (focus) { const c = $('input, textarea, button', etapes[k]); c && c.focus({ preventScroll: true }); }
  };
  f.addEventListener('click', (e) => {
    if (e.target.closest('[data-suivant]')) aller(Math.min(n + 1, etapes.length - 1));
    if (e.target.closest('[data-precedent]')) aller(Math.max(n - 1, 0));
  });
  const libelle = (inp) => $('span', inp.closest('label'))?.textContent || inp.value;
  const recap = () => {
    $$('[data-recap-champ]').forEach((dd) => {
      const nom = dd.dataset.recapChamp, champs = $$(`[name="${nom}"]`, f);
      let v = '';
      if (champs[0] && (champs[0].type === 'radio' || champs[0].type === 'checkbox')) v = champs.filter((c) => c.checked).map(libelle).join(', ');
      else if (champs[0]) v = champs[0].value.trim();
      dd.textContent = v || dd.dataset.vide || dd.textContent;
    });
  };
  $$('[data-recap-champ]').forEach((dd) => { if (!dd.dataset.vide) dd.dataset.vide = dd.textContent; });
  f.addEventListener('input', recap); f.addEventListener('change', recap);
  aller(0, false);
  setTimeout(recap, 50);
}

demarrer({
  preparer() {
    premierEcran();
    moment();
    petitesAnimations();
    pagesInterieures();
    visionneuse();
    demandeEtude();
  },
  /* Intro : la feuille de calque, la cote rouge se trace sous le logo, puis le logo glisse jusqu'à la photo d'ouverture. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-trait i', { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'power2.inOut' }, 0.15)
      .fromTo('.ouverture-ligne', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35 }, 0.45)
      .to('.ouverture-trait, .ouverture-ligne', { opacity: 0, duration: 0.25 }, 0.9);
    versObjet(tl, { a: 1.0 });
    heroArrivee(tl, 1.55);
    if (window.__mosaique) tl.call(window.__mosaique, null, 1.6);
    return tl;
  },
  etatFinal() {
    document.documentElement.classList.add('hero-fini');
    if (!gsap) return;
    gsap.set(`${HERO}, .hero-ligne, .cote-trait, .cote-texte`, { clearProps: 'transform,opacity' });
  },
  arrivee() {
    if (window.__mosaique) window.__mosaique();
    if (!gsap || !$('.hero-titre')) { document.documentElement.classList.add('hero-fini'); return; }
    const tl = gsap.timeline();
    heroArrivee(tl, 0.15);
  },
});
