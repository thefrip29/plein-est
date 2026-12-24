import * as THREE from 'three'
import data from './data.json'
import { Livre, N, W, PLI, H } from './livre.js'
import { Carte, versX, versZ } from './carte.js'

const $ = s => document.querySelector(s), corps = document.body
const doux = matchMedia('(prefers-reduced-motion: reduce)').matches
const photos = data.photos, num = n => String(n).padStart(2, '0')
const parPage = p => photos.filter(f => f.p === p)
const borne = (v, a, b) => Math.min(b, Math.max(a, v))
// la photo agrandie est choisie selon les pixels réels de l'écran
const src = f => { const r = tenir(f), n = Math.max(r.w, r.h) * (devicePixelRatio || 1); return `img/${n <= 1600 ? 'f1' : n <= 2500 ? 'f' : 'f3'}/${num(f.i)}.webp` }

// ---------- état
const etat = { page: 1, k: 0, mode: 'livre', seul: false, loupe: null, pret: false }
const totalPages = 48

// ---------- bande des couleurs
const bande = $('#bande')
bande.innerHTML = photos.map(f => `<b style="--k:${f.c}"></b>`).join('')
const lames = [...bande.children]

// ---------- couleur de la pièce : celle des photos ouvertes
const lum = c => { const f = v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b) }
const hex = h => { const n = parseInt(h.slice(1), 16); return { r: (n >> 16) / 255, g: (n >> 8 & 255) / 255, b: (n & 255) / 255 } }
function piece() {
  if (etat.mode === 'carte') return { r: 1, g: 1, b: 1 }
  const fs = visibles().flatMap(parPage)
  if (!fs.length) return hex('#d9d9d5')
  let s = 0, r = 0, g = 0, b = 0
  for (const f of fs) { const c = hex(f.c), a = f.r[2] * f.r[3] * (0.35 + Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b)); s += a; r += c.r * a; g += c.g * a; b += c.b * a }
  r /= s; g /= s; b /= s
  const m = (r + g + b) / 3, q = v => borne(m + (v - m) * 1.3, 0.04, 0.96)
  return { r: q(r), g: q(g), b: q(b) }
}
function visibles() {
  if (etat.seul) return [etat.page]
  return [2 * etat.k, 2 * etat.k + 1].filter(p => p >= 1 && p <= totalPages)
}

// ---------- scène
let rendu, scene, cam, livre, carte, ombreSol, contact, sale = true, plat = false
const fond = { ...hex('#d9d9d5') }, fondBut = { ...fond }, encre = new THREE.Color(0x0b0b0b)
const vue = { x: 199, z: 0, d: 2600, inc: 0.02, az: 0, ox: 0, oy: 0 }, vueBut = { ...vue }
const souris = { x: 0, y: 0, dx: 0, dy: 0 }
let vitesse = 3.4
// définition de l'écran à l'arrêt ; en mouvement, elle baisse seulement si l'appareil ne suit pas
const plein = () => Math.min(devicePixelRatio || 1, 3)
let ratio = 1, enMouvement = 3, lentes = 0, dernier = 0
const definir = r => { if (r !== ratio) rendu.setPixelRatio(ratio = r) }

function monter() {
  rendu = new THREE.WebGLRenderer({ canvas: $('#scene'), antialias: true, powerPreference: 'high-performance' })
  rendu.setPixelRatio(ratio = plein())
  rendu.shadowMap.enabled = true; rendu.shadowMap.type = THREE.PCFShadowMap
  scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(26, 1, 60, 9000)
  // éclairage réglé pour qu'une page à plat garde exactement les couleurs de la photo
  const jour = new THREE.DirectionalLight(0xffffff, 1); jour.position.set(-420, 900, -420)
  const cos = 900 / Math.hypot(420, 900, 420)
  jour.intensity = 0.4 * Math.PI / cos
  jour.castShadow = true; jour.shadow.mapSize.set(2048, 2048); jour.shadow.radius = 5
  Object.assign(jour.shadow.camera, { left: -640, right: 640, top: 520, bottom: -520, near: 200, far: 2200 })
  jour.shadow.bias = -0.0006; jour.shadow.normalBias = 1.2
  scene.add(jour, new THREE.AmbientLight(0xffffff, 0.6 * Math.PI))
  ombreSol = new THREE.Mesh(new THREE.PlaneGeometry(2400, 2000), new THREE.ShadowMaterial({ opacity: 0.3, depthWrite: false }))
  ombreSol.rotation.x = -Math.PI / 2; ombreSol.receiveShadow = true; ombreSol.position.y = 0.4; ombreSol.renderOrder = 2
  scene.add(ombreSol)
  // ombre de contact, floue, sous le livre
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d')
  x.filter = 'blur(12px)'; x.fillStyle = '#000'; x.fillRect(34, 28, 188, 72)
  contact = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, opacity: 0.34, depthWrite: false }))
  contact.rotation.x = -Math.PI / 2; contact.position.y = 0.3; contact.renderOrder = 1.5; scene.add(contact)
  livre = new Livre(scene, rendu)
  carte = new Carte(scene, data)
  addEventListener('resize', taille); taille()
}

function taille() {
  const w = innerWidth, h = innerHeight
  etat.seul = w / h < 1.12
  if (rendu) {
    const px = Math.min(w * (etat.seul ? 0.97 : 0.47), h * 1.3) * plein(), jeu = px > 1400 ? 'p' : 'm'
    if (jeu !== livre.jeu) { livre.jeu = jeu; if (etat.pret) livre.autour(etat.k) }
    definir(plein()); rendu.setSize(w, h, false); cam.aspect = w / h; carte.taille(w, h); }
  if (etat.seul) etat.k = Math.floor(etat.page / 2)
  cadrer(); legender(); sale = true
  if (corps.classList.contains('charge')) placerBande()
}

// ---------- caméra
function cadrer() {
  const w = innerWidth, h = innerHeight, petit = h < 480
  let x, z = 0, l, ht, inc, az = 0, haut = petit ? 40 : 64, bas = petit ? 60 : 100, droite = 0
  if (etat.mode === 'carte') {
    const large = !(w <= 820 || w / h <= 1)
    x = versX(219); z = versZ(97); l = (large ? 285 - 150 : 287 - 134) * 7; ht = (181 - 6) * 7; inc = 0.42; if (!large) x = versX(208)
    droite = large ? 350 : 0; bas = large ? 16 : h * 0.4; haut = 52
  } else if (etat.k === 0) { x = 188; l = etat.seul ? 470 : 560; ht = etat.seul ? 350 : 425; inc = etat.seul ? 0.34 : 0.62; az = etat.seul ? -0.12 : -0.3; bas += petit ? 20 : 16 }
  else if (etat.k === N) { x = -188; l = 440; ht = 330; inc = 0.24; az = 0.1 }
  else if (etat.seul) { x = etat.page % 2 ? W / 2 : -W / 2; l = 412; ht = 312; inc = 0.12 }
  else { x = 0; l = 822; ht = 312; inc = 0.12 }
  const aw = w - droite, ah = h - haut - bas, tan = Math.tan(cam ? cam.fov * Math.PI / 360 : 0.23)
  const d = Math.max((ht * Math.cos(inc * 0.9)) / (2 * tan) * (h / ah), l / (2 * tan * (w / h)) * (w / aw)) * 1.03
  Object.assign(vueBut, { x, z, d, inc, az, ox: droite / 2, oy: (bas - haut) / 2 })
}
function placerCam() {
  const px = doux || etat.loupe ? 0 : souris.dx, py = doux || etat.loupe ? 0 : souris.dy
  const inc = Math.max(0.015, vue.inc + py * 0.035), az = vue.az + px * 0.05
  cam.position.set(vue.x + vue.d * Math.sin(inc) * Math.sin(az), vue.d * Math.cos(inc), vue.z + vue.d * Math.sin(inc) * Math.cos(az))
  cam.lookAt(vue.x, 0, vue.z)
  cam.setViewOffset(innerWidth, innerHeight, vue.ox, vue.oy, innerWidth, innerHeight)
  cam.updateMatrixWorld()
}

// ---------- navigation
let minuteur
function aller(p, instant) {
  p = borne(Math.round(p), 1, totalPages)
  if (etat.mode === 'carte') fermerCarte()
  const k = Math.floor(p / 2), avant = etat.k
  etat.page = etat.seul ? p : k === 0 ? 1 : 2 * k
  etat.k = k
  if (!plat) {
    vitesse = avant === 0 || avant === N || k === 0 || k === N ? 2.6 : 3.6
    const ms = livre.tourner(k, instant || doux)
    clearTimeout(minuteur); minuteur = setTimeout(() => livre.autour(k), Math.abs(k - avant) > 3 ? Math.min(ms * 0.5, 500) : 0)
    livre.soulever(-1)
  }
  cadrer(); teinter(); legender()
  history.replaceState(null, '', etat.k ? '#p' + etat.page : location.pathname)
  sale = true
}
function suivant(s) {
  if (etat.mode === 'carte') return
  if (s > 0 && etat.k === N) return ouvrirCarte()
  aller(etat.seul ? etat.page + s : 2 * borne(etat.k + s, 0, N) + (etat.k + s <= 0 ? 1 : 0))
}

function teinter() {
  Object.assign(fondBut, piece())
  const clair = lum(fondBut) > 0.179
  corps.style.setProperty('--encre', clair ? '#0b0b0b' : '#ffffff')
  $('meta[name=theme-color]').content = '#' + ['r', 'g', 'b'].map(c => Math.round(fondBut[c] * 255).toString(16).padStart(2, '0')).join('')
  if (plat) corps.style.background = $('meta[name=theme-color]').content
  sale = true
}

const texte = fs => {
  const g = []
  for (const f of fs) { const d = g.at(-1); if (d && d.l === f.l && d.d === f.d) continue; g.push(f) }
  return g.map(f => `${f.l} <i>${f.d}</i>`).join(' / ')
}
let legendeCle = ''
function legender() {
  const vis = visibles(), cle = etat.mode + vis + etat.seul
  bande.setAttribute('aria-valuenow', etat.page); bande.setAttribute('aria-valuetext', 'Page ' + etat.page)
  let un = -1, n = 0
  photos.forEach((f, i) => { const ici = etat.k > 0 && vis.includes(f.p); lames[i].classList.toggle('ici', ici); if (ici) { if (un < 0) un = i; n++ } })
  bande.style.setProperty('--x', un < 0 ? '0' : un * 100 + '%'); bande.style.setProperty('--n', n)
  if (cle === legendeCle) return; legendeCle = cle
  const [g, m, d] = $('#legende').children
  corps.classList.add('change')
  setTimeout(() => {
    if (etat.k === 0) {
      g.textContent = innerWidth < 600 ? '63 photos, 6 mois' : '63 photos prises en Asie, mars – août 2026'; m.textContent = ''
      d.innerHTML = '<button type="button">Ouvrir le livre</button>'; d.firstChild.onclick = () => suivant(1)
    } else if (etat.k === N) {
      g.textContent = 'Le trajet, en 31 étapes'; m.textContent = ''
      d.innerHTML = '<button type="button">Explorer la carte</button>'; d.firstChild.onclick = ouvrirCarte
    } else if (etat.seul) { g.innerHTML = texte(parPage(vis[0])); m.textContent = ''; d.textContent = vis[0] }
    else { g.innerHTML = texte(parPage(vis[0])); m.textContent = vis.join('–'); d.innerHTML = texte(parPage(vis[1])) }
    corps.classList.remove('change')
  }, doux ? 0 : 220)
}

// ---------- carte
let trajetT = null, choix = null
function ouvrirCarte() {
  if (plat || etat.mode === 'carte') return
  etat.mode = 'carte'; corps.classList.add('carte'); $('#trajet').inert = false
  $('#b-carte').setAttribute('aria-pressed', 'true'); $('#b-carte').textContent = 'Livre'
  vitesse = 2; choisir(null); carte.montrer(doux ? 1 : 0); trajetT = doux ? null : { t: -1.3 }
  cadrer(); teinter(); etiquette(); majEtapes()
}
function fermerCarte() {
  etat.mode = 'livre'; corps.classList.remove('carte'); $('#trajet').inert = true
  $('#b-carte').setAttribute('aria-pressed', 'false'); $('#b-carte').textContent = 'Carte'
  trajetT = null; vitesse = 2.2; cadrer(); teinter()
}
function dresserCarte() {
  $('#etapes').innerHTML = carte.etapes.map(e => `<li><button type="button"${e.photos.length ? '' : ' disabled'}><span>${num(e.no)}</span><span>${e.n}</span><span>${e.d}</span></button></li>`).join('')
  document.querySelectorAll('#etapes button').forEach((b, i) => { carte.etapes[i].b = b; b.onclick = () => choisir(carte.etapes[i]) })
  carte.lieux.forEach(l => { const s = l.el = document.createElement('span'); s.textContent = l.etapes.map(e => num(e.no)).join('·'); $('#reperes').append(s) })
}
function majEtapes() { for (const e of carte.etapes) e.b.classList.toggle('fait', e.no - 1 <= carte.atteinte) }
function choisir(e) {
  choix = e; sale = true
  for (const a of carte.etapes) a.b.classList.toggle('ici', a === e)
  carte.lieux.forEach(l => l.el.classList.toggle('ici', !!e && l.k === e.k))
  const pl = $('#planche'); pl.innerHTML = ''; $('#trajet').classList.toggle('choix', !!e)
  if (!e) return
  if (trajetT) { trajetT = null; carte.montrer(1); majEtapes() }
  e.b.scrollIntoView({ block: 'nearest', behavior: doux ? 'auto' : 'smooth' })
  e.photos.forEach((f, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.style.animationDelay = i * 40 + 'ms'; b.style.aspectRatio = f.s[0] / f.s[1]; b.style.background = f.c
    b.setAttribute('aria-label', `${f.l}, page ${f.p}`); b.innerHTML = `<img alt="" src="img/v/${num(f.i)}.webp">`
    b.onclick = () => aller(f.p); pl.append(b)
  })
}
const v3 = new THREE.Vector3()
function reperer() {
  const e = innerWidth <= 820 ? 2.6 : 3.8
  carte.lieux.forEach(l => {
    v3.copy(l.g.position).project(cam)
    const x = (v3.x + 1) / 2 * innerWidth + l.decal[0] * e, y = (1 - v3.y) / 2 * innerHeight + l.decal[1] * e
    l.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(${{ start: 0, middle: -50, end: -100 }[l.decal[2]]}%,-75%)`
    l.el.classList.toggle('vu', l.s > 0.5)
  })
}

// ---------- photo agrandie
const loupe = $('#loupe'), cadre = $('.cadre'), limg = $('.cadre img'), ldon = $('.donnees')
function coinPhoto(f) { // position à l'écran de la photo dans la page
  const [x, y, w, h] = f.r, dec = f.p % 2 ? -PLI : -W
  const a = [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([u, v]) => { v3.set(u + dec, f.p % 2 ? 6 : 6, v - H / 2).project(cam); return [(v3.x + 1) / 2 * innerWidth, (1 - v3.y) / 2 * innerHeight] })
  const xs = a.map(q => q[0]), ys = a.map(q => q[1]), X = Math.min(...xs), Y = Math.min(...ys)
  return { x: X, y: Y, w: Math.max(...xs) - X, h: Math.max(...ys) - Y }
}
function tenir(f) {
  const m = innerWidth <= 820 ? 0 : 24, bas = innerWidth <= 820 ? 128 : 96, haut = innerWidth <= 820 ? 24 : 24
  const W1 = innerWidth - 2 * m, H1 = innerHeight - haut - bas, r = f.s[0] / f.s[1], w = Math.min(W1, H1 * r), h = w / r
  return { x: (innerWidth - w) / 2, y: haut + (H1 - h) / 2, w, h }
}
const mettre = (r, base) => { cadre.style.transform = `translate(${r.x}px,${r.y}px) scale(${r.w / base.w},${r.h / base.h})` }
function remplir(f) {
  const r = tenir(f), [g, m, d] = ldon.children
  cadre.style.width = r.w + 'px'; cadre.style.height = r.h + 'px'; cadre.style.background = `center / cover url(img/v/${num(f.i)}.webp) ${f.c}`
  g.textContent = f.e.join(' ').replaceAll(' mm', 'mm').replaceAll(' s ', 's '); m.textContent = f.d; d.textContent = f.l
  const lw = innerWidth <= 820 ? innerWidth - 32 : Math.max(r.w, 560)
  Object.assign(ldon.style, { left: (innerWidth - lw) / 2 + 'px', top: r.y + r.h + 10 + 'px', width: lw + 'px' })
  limg.classList.remove('la'); limg.alt = `${f.l}, ${f.d}`
  const im = new Image(); im.src = src(f)
  im.decode().catch(() => {}).then(() => { if (etat.loupe === f) { limg.src = im.src; limg.classList.add('la') } })
  const i = photos.indexOf(f)
  for (const q of [i + 1, i - 1]) if (photos[q]) new Image().src = src(photos[q])
  $('#l-avant').style.visibility = i ? '' : 'hidden'; $('#l-apres').style.visibility = i < photos.length - 1 ? '' : 'hidden'
  return r
}
const COURBE = 'cubic-bezier(.5,0,.15,1)'
let vient
function agrandir(f) {
  vient = document.activeElement; etat.loupe = f; etiquette()
  const r = remplir(f), a = coinPhoto(f)
  loupe.classList.add('vu'); loupe.inert = false; mettre(r, r)
  cadre.animate([{ transform: `translate(${a.x}px,${a.y}px) scale(${a.w / r.w},${a.h / r.h})` }, { transform: cadre.style.transform }], { duration: doux ? 1 : 620, easing: COURBE })
    .finished.then(() => { if (etat.loupe) loupe.classList.add('pose') }).catch(() => {})
  $('#l-ferme').focus({ preventScroll: true })
}
function fermerLoupe() {
  const f = etat.loupe; if (!f) return
  const r = tenir(f), a = coinPhoto(f); loupe.classList.remove('pose')
  const an = cadre.animate([{ transform: cadre.style.transform }, { transform: `translate(${a.x}px,${a.y}px) scale(${a.w / r.w},${a.h / r.h})` }], { duration: doux ? 1 : 480, easing: COURBE, fill: 'forwards' })
  loupe.classList.remove('vu'); loupe.style.visibility = 'visible'; loupe.inert = true
  an.finished.then(() => { loupe.style.visibility = ''; an.cancel(); limg.classList.remove('la') }).catch(() => {})
  etat.loupe = null; sale = true; (vient && vient !== corps ? vient : $('#scene')).focus({ preventScroll: true })
}
function autrePhoto(s) {
  const f = photos[photos.indexOf(etat.loupe) + s]; if (!f) return
  etat.loupe = f; loupe.classList.remove('pose')
  const sort = cadre.animate([{ opacity: 1 }, { opacity: 0, transform: `${cadre.style.transform} translateX(${-s * 24}px)` }], { duration: doux ? 1 : 160, easing: 'ease-in', fill: 'forwards' })
  sort.finished.then(() => {
    const r = remplir(f); mettre(r, r); sort.cancel()
    cadre.animate([{ opacity: 0, transform: `${cadre.style.transform} translateX(${s * 24}px)` }, { opacity: 1, transform: cadre.style.transform }], { duration: doux ? 1 : 320, easing: 'cubic-bezier(.2,.8,.2,1)' })
    loupe.classList.add('pose')
  }).catch(() => {})
  if (!visibles().includes(f.p)) aller(f.p)
}
$('#l-ferme').onclick = fermerLoupe; $('#l-avant').onclick = () => autrePhoto(-1); $('#l-apres').onclick = () => autrePhoto(1)
{
  let x0 = null
  loupe.addEventListener('pointerdown', e => { x0 = e.target.closest('button') ? null : e.clientX })
  loupe.addEventListener('pointerup', e => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; Math.abs(d) > 40 ? autrePhoto(d < 0 ? 1 : -1) : fermerLoupe() })
}

// ---------- pointeur sur la scène
const rayon = new THREE.Raycaster(), plan = new THREE.Plane(new THREE.Vector3(0, 1, 0), -7), ici = new THREE.Vector3(), nd = new THREE.Vector2()
function viser(e) {
  nd.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); rayon.setFromCamera(nd, cam)
  if (!rayon.ray.intersectPlane(plan, ici)) return null
  const x = ici.x, z = ici.z, dedans = Math.abs(z) < H / 2 && (x >= 0 ? x < W && etat.k < N : x > -W && etat.k > 0)
  const p = dedans ? 2 * etat.k + (x >= 0 ? 1 : 0) : 0, mx = x >= 0 ? x + PLI : x + W, my = z + H / 2
  const bord = Math.abs(x) > W - 34
  const f = p && !bord ? parPage(p).find(({ r }) => mx > r[0] && mx < r[0] + r[2] && my > r[1] && my < r[1] + r[3]) : null
  return { x, z, dedans, p, f, sens: x >= 0 ? 1 : -1 }
}
function lieuSous(e) {
  let mieux = null, dm = 26
  carte.lieux.forEach(l => { v3.copy(l.g.position).project(cam); const d = Math.hypot((v3.x + 1) / 2 * innerWidth - e.clientX, (1 - v3.y) / 2 * innerHeight - e.clientY); if (d < dm && l.s > 0.5) { dm = d; mieux = l } })
  return mieux
}
const eti = $('#etiquette')
function etiquette(t, e) {
  eti.classList.toggle('vu', !!t); if (!t) return
  eti.textContent = t
  const w = eti.offsetWidth, x = e.clientX + 18 + w > innerWidth ? e.clientX - w - 14 : e.clientX + 18
  eti.style.transform = `translate(${x}px,${e.clientY + 18}px)`
}
let prise = null
function gestes() {
  const c = $('#scene')
  c.addEventListener('pointerdown', e => {
    if (e.button || !etat.pret) return
    c.setPointerCapture(e.pointerId); const v = viser(e)
    prise = { x: e.clientX, y: e.clientY, v, i: null, der: e.clientX, quand: performance.now(), vit: 0 }
  })
  c.addEventListener('pointermove', e => {
    souris.x = e.clientX / innerWidth * 2 - 1; souris.y = e.clientY / innerHeight * 2 - 1
    if (!etat.pret || etat.loupe) return
    if (etat.mode === 'carte') {
      const l = lieuSous(e), r = !l && viser(e)?.dedans; c.style.cursor = l || r ? 'pointer' : ''
      return etiquette(e.pointerType !== 'mouse' ? '' : l ? l.etapes[0].n : r ? 'Retour au livre' : '', e)
    }
    const v = viser(e); if (!v) return
    if (prise) {
      const dx = e.clientX - prise.x
      const n = performance.now(), ms = Math.max(1, n - prise.quand); prise.vit = prise.vit * 0.5 + (e.clientX - prise.der) / ms * 0.5; prise.der = e.clientX; prise.quand = n
      if (prise.i === null && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - prise.y)) {
        prise.sens = dx < 0 ? 1 : -1
        const i = prise.sens > 0 ? etat.k : etat.k - 1
        if (etat.seul && (prise.sens > 0) === (etat.page % 2 === 0)) prise.i = -1 // la page voisine est déjà à plat
        else if (i < 0 || i >= N) prise.i = -1
        else { prise.i = i; prise.x0 = e.clientX; etiquette(); c.style.cursor = 'grabbing' }
      }
      if (prise.i >= 0 && prise.i !== null) {
        const portee = Math.min(innerWidth * 0.75, 900), a = borne((prise.x0 - e.clientX) * prise.sens / portee, 0, 1)
        livre.saisir(prise.i, prise.sens > 0 ? a : 1 - a, borne((prise.v?.z ?? 0) / 148, -1, 1) * 0.32 * prise.sens)
      }
      return
    }
    if (e.pointerType !== 'mouse') return
    const peut = v.dedans && !v.f && (v.sens > 0 ? etat.k < N : etat.k > 0)
    const but = etat.seul ? -1 : v.sens > 0 ? etat.k : etat.k - 1
    if (v.dedans && Math.abs(v.x) > W - 90 && !doux) livre.soulever(but, v.sens * 0.035, borne(v.z / 148, -1, 1) * 1.6 * v.sens); else livre.soulever(-1)
    c.style.cursor = v.f ? 'zoom-in' : v.dedans || etat.k ? 'pointer' : ''
    etiquette(v.f && etat.k ? 'Agrandir' : etat.k === 0 ? (v.dedans ? 'Ouvrir' : '') : v.sens > 0 ? (etat.k === N ? 'Carte' : 'Page suivante') : 'Page précédente', e)
    sale = true
  })
  const fin = e => {
    if (!prise) return; const p = prise; prise = null; c.style.cursor = ''
    const dx = e.clientX - p.x, dy = e.clientY - p.y
    if (p.i !== null) {
      const elan = performance.now() - p.quand > 90 ? 0 : -p.vit * p.sens // pixels par milliseconde
      if (p.i < 0) { if (Math.abs(dx) > 40) suivant(p.sens); return }
      const o = livre.feuilles[p.i], fait = p.sens > 0 ? o.t : 1 - o.t
      livre.lacher(p.i)
      if (e.type !== 'pointercancel' && (fait > 0.32 || elan > 0.6)) suivant(p.sens); else { livre.tourner(etat.k); sale = true }
      return
    }
    if (e.type === 'pointercancel' || Math.hypot(dx, dy) > 10) return
    if (etat.mode === 'carte') {
      const l = lieuSous(e); if (l) { const av = l.etapes.filter(a => a.photos.length), i = av.indexOf(choix); choisir(av[(i + 1) % av.length] || null) } else if (p.v?.dedans) fermerCarte()
      return
    }
    const v = p.v; if (!v) return
    if (etat.k === 0) { if (v.dedans) suivant(1); return }
    if (v.f && visibles().includes(v.p)) return agrandir(v.f)
    suivant(etat.seul ? (e.clientX > innerWidth / 2 ? 1 : -1) : v.sens)
  }
  c.addEventListener('pointerup', fin); c.addEventListener('pointercancel', fin)
  c.addEventListener('pointerleave', () => { etiquette(); livre.soulever(-1); souris.x = souris.y = 0 })
  let cumul = 0, bloque = 0
  addEventListener('wheel', e => {
    if (e.target.closest('#trajet') || e.ctrlKey || !etat.pret) return
    const n = performance.now(); if (n < bloque) return
    cumul += Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX
    clearTimeout(c.r); c.r = setTimeout(() => { cumul = 0 }, 160)
    if (Math.abs(cumul) > 50) { const s = Math.sign(cumul); cumul = 0; bloque = n + 520; etat.loupe ? autrePhoto(s) : suivant(s) }
  }, { passive: true })
}

// ---------- bande : cliquer ou glisser fait défiler les pages
{
  const ap = $('#apercu'), sous = e => { const r = bande.getBoundingClientRect(); return photos[borne(Math.floor((e.clientX - r.left) / r.width * 63), 0, 62)] }
  let tient = false
  const voir = e => {
    const f = sous(e); ap.classList.add('vu'); ap.firstChild.src = `img/s/${num(f.p)}.webp`; ap.lastChild.textContent = `Page ${f.p}, ${f.l}`
    ap.style.transform = `translateX(${borne(e.clientX - 84, 8, innerWidth - 176)}px)`; return f
  }
  bande.addEventListener('pointerdown', e => { if (!etat.pret) return; tient = true; bande.setPointerCapture(e.pointerId); aller(voir(e).p) })
  bande.addEventListener('pointermove', e => { if (!etat.pret) return; if (tient || e.pointerType === 'mouse') { const f = voir(e); if (tient && !visibles().includes(f.p)) aller(f.p) } })
  const fin = () => { tient = false; ap.classList.remove('vu') }
  bande.addEventListener('pointerup', fin); bande.addEventListener('pointercancel', fin); bande.addEventListener('pointerleave', () => { if (!tient) fin() })
}

addEventListener('keydown', e => {
  if (!etat.pret || e.altKey || e.ctrlKey || e.metaKey) return
  const s = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key]
  if (etat.loupe) { if (s) autrePhoto(s); else if (e.key === 'Escape') fermerLoupe(); return }
  if (e.key === 'Escape' && etat.mode === 'carte') return fermerCarte()
  if (s) { e.preventDefault(); suivant(s) }
  else if (e.key === 'Home') aller(1); else if (e.key === 'End') aller(48)
  else if (e.key.toLowerCase() === 'c') etat.mode === 'carte' ? fermerCarte() : ouvrirCarte()
  else if (e.key.toLowerCase() === 'f') pleinEcran()
  else if ((e.key === 'Enter' || e.key === ' ') && e.target.id === 'scene') { const f = visibles().flatMap(parPage)[0]; f && etat.k && !plat ? agrandir(f) : suivant(1) }
})
const pleinEcran = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {})
$('#b-plein').onclick = pleinEcran
document.addEventListener('fullscreenchange', () => { $('#b-plein').textContent = document.fullscreenElement ? 'Quitter' : 'Plein écran' })
$('#b-carte').onclick = () => etat.mode === 'carte' ? fermerCarte() : ouvrirCarte()
$('#accueil').onclick = () => aller(1)
addEventListener('hashchange', () => { const m = location.hash.match(/^#p(\d+)$/); if (m) aller(+m[1]) })

// ---------- boucle : on ne dessine que si quelque chose bouge
let avant = performance.now()
function boucle(now) {
  requestAnimationFrame(boucle)
  const dt = Math.min(0.1, (now - avant) / 1000); avant = now
  let bouge = livre.avancer(now, dt)
  if (livre.neuf) { livre.neuf = false; bouge = true }
  const a = doux ? 1 : 1 - Math.exp(-vitesse * dt)
  for (const c in vue) { const d = vueBut[c] - vue[c]; if (Math.abs(d) > (c === 'inc' || c === 'az' ? 1e-4 : 0.02)) { vue[c] += d * a; bouge = true } else vue[c] = vueBut[c] }
  const pa = 1 - Math.exp(-5 * dt)
  for (const [c, d] of [['x', 'dx'], ['y', 'dy']]) { const e = souris[c] - souris[d]; if (Math.abs(e) > 0.002) { souris[d] += e * pa; bouge = true } }
  for (const c of 'rgb') { const d = fondBut[c] - fond[c]; if (Math.abs(d) > 0.0015) { fond[c] += d * (doux ? 1 : 1 - Math.exp(-3.2 * dt)); bouge = true } }
  if (etat.mode === 'carte') {
    if (trajetT) {
      trajetT.t += dt; const u = borne(trajetT.t / 9, 0, 1); carte.montrer(u < 1 ? u : 1); majEtapes(); bouge = true
      if (u === 1) trajetT = null
    }
    if (carte.avancer(dt, choix)) bouge = true
  }
  if (bouge) {
    if (now - dernier < 200) lentes = now - dernier > 26 ? lentes + 1 : Math.max(0, lentes - 1)
    if (lentes > 10 && enMouvement > 1) { enMouvement = Math.max(1, Math.min(enMouvement, plein()) * 0.75); lentes = 0 }
    dernier = now; definir(Math.min(plein(), enMouvement))
  } else if (ratio < plein() && now - dernier > 160) { definir(plein()); sale = true }
  if (!bouge && !sale) return
  sale = false
  placerCam()
  rendu.setClearColor(new THREE.Color().setRGB(fond.r, fond.g, fond.b, THREE.SRGBColorSpace))
  const clair = lum(fond) > 0.179, voile = etat.mode === 'carte' ? 1 : 0
  carte.op = (carte.op ?? 0) + (voile - (carte.op ?? 0)) * (doux ? 1 : 1 - Math.exp(-2.6 * dt)); if (Math.abs(voile - carte.op) > 0.004) sale = true
  encre.set(clair ? 0x000000 : 0xffffff); carte.encre(encre, 0.17 + 0.83 * carte.op)
  carte.route.material.opacity = Math.min(1, carte.op * 1.6); carte.ombre.material.opacity = 0.14 * carte.op
  const vu = carte.op > 0.03 && carte.u > 0; carte.route.visible = carte.ombre.visible = vu && carte.route.geometry.instanceCount > 0
  carte.lieux.forEach(l => { l.g.visible = carte.op > 0.5 && l.s > 0.01 }); carte.mobile.visible = carte.op > 0.4 && carte.u > 0 && carte.u < 1
  // l'ombre de contact suit l'ouverture du livre
  let g = 0, d = 0; for (const o of livre.feuilles) { g = Math.max(g, o.t); d = Math.max(d, 1 - o.t) }
  const x0 = -PLI - (W - PLI) * g, x1 = W * d, L = x1 - x0
  contact.position.set((x0 + x1) / 2 + 4, 0.3, 6); contact.scale.set(L * 256 / 188, H * 128 / 72, 1)
  rendu.render(scene, cam)
  if (etat.mode === 'carte') reperer()
}

// ---------- chargement
function placerBande() {
  const b = bande.offsetHeight, r = bande.offsetTop + $('footer').offsetTop, base = innerHeight / 2 + innerWidth * 0.12, gros = borne(innerWidth * 0.075 / b, 1, 8)
  bande.style.setProperty('--gros', gros); bande.style.setProperty('--haut', base + b * gros - (r + b) + 'px')
}
async function demarrer() {
  placerBande()
  try { monter() } catch (err) { console.warn('3D indisponible', err); plat = true }
  const cible = +(location.hash.match(/^#p(\d+)$/)?.[1] || 1)
  let faits = 0
  const un = () => { faits++; const n = Math.round(faits / 48 * 63); lames.forEach((l, i) => l.classList.toggle('la', i < n)) }
  if (plat) return demarrerPlat(un)
  dresserCarte(); gestes()
  const file = Array.from({ length: 48 }, (_, i) => i + 1), t0 = performance.now()
  const trav = async () => { for (let p; (p = file.shift());) { await livre.petite(p).catch(() => {}); un() } }
  await Promise.all([document.fonts.ready, livre.autour(Math.floor(borne(cible, 1, 48) / 2), 0), ...Array.from({ length: 6 }, trav)])
  await new Promise(r => setTimeout(r, doux ? 0 : Math.max(300, 1300 - (performance.now() - t0))))
  taille(); teinter(); Object.assign(vue, vueBut, { d: vueBut.d * 1.5, inc: 0.05, az: 0 }); vitesse = 2
  requestAnimationFrame(boucle)
  requestAnimationFrame(() => requestAnimationFrame(() => {
    corps.classList.remove('charge'); lames.forEach(l => l.classList.remove('la')); etat.pret = true
    setTimeout(() => cible > 1 ? aller(cible) : livre.autour(0), doux ? 0 : 900)
  }))
}
function demarrerPlat(un) { // sans WebGL : les pages à plat
  etat.seul = true; $('#plat').hidden = false; $('#b-carte').hidden = true
  const im = $('#plat img'), vieux = aller
  const montre = () => { im.src = `img/p/${num(etat.page)}.webp`; im.alt = 'Page ' + etat.page }
  new MutationObserver(montre).observe(bande, { attributes: true, attributeFilter: ['aria-valuenow'] })
  $('#plat').onclick = e => suivant(e.clientX > innerWidth / 2 ? 1 : -1)
  for (let i = 0; i < 48; i++) un()
  corps.classList.remove('charge'); etat.pret = true; montre(); teinter(); legender()
}
if (new URLSearchParams(location.search).has('essai')) window.__livre = { etat, vue, vueBut, aller, suivant, ouvrirCarte, agrandir, photos, get livre() { return livre }, get carte() { return carte }, get rendu() { return rendu }, get ratio() { return [ratio, enMouvement] } }
demarrer()
