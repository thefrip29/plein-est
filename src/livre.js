// Le livre : 24 feuilles A3 pliées à 22 mm de la reliure, 1 unité = 1 mm.
import * as THREE from 'three'

export const N = 24, W = 398, PLI = 22, H = 297, EP = 0.42
const NU = 40, NV = 12, PILE = N * EP, TETE = 1.4
const lisse = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x) }

// lit la photo dans une version un peu plus fine que le filtrage par défaut, qui l'adoucit
const net = s => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', '#ifdef USE_MAP\n  diffuseColor *= texture2D(map, vMapUv, -0.7);\n#endif') }

export class Livre {
  jeu = 'm' // m : pages de 1600 px, p : pages de 2400 px
  constructor(scene, rendu) {
    this.rendu = rendu
    this.groupe = new THREE.Group()
    scene.add(this.groupe)
    this.feuilles = []
    this.petites = new Array(49)
    this.grandes = new Map()
    const tranche = new THREE.MeshLambertMaterial({ color: 0xdededa })
    for (let i = 0; i < N; i++) this.feuilles.push(this.feuille(i, tranche))
    this.reliure()
  }

  reliure() {
    const papier = new THREE.MeshLambertMaterial({ color: 0xffffff }), tranche = new THREE.MeshLambertMaterial({ color: 0xdededa })
    const talon = new THREE.Mesh(new THREE.BoxGeometry(PLI, PILE, H), [tranche, tranche, papier, tranche, tranche, tranche])
    talon.position.set(-PLI / 2, PILE / 2, 0)
    const acier = new THREE.MeshPhongMaterial({ color: 0xb9bab8, specular: 0xffffff, shininess: 60 }), fente = new THREE.MeshBasicMaterial({ color: 0x4a4b49 })
    const tete = new THREE.CylinderGeometry(4.4, 4.9, 1.3, 40), trait = new THREE.BoxGeometry(6.6, 0.2, 1)
    ;[48.5, 148.5, 248.5].forEach((y, k) => {
      const vis = new THREE.Mesh(tete, acier), f = new THREE.Mesh(trait, fente)
      vis.position.set(-10, PILE + 0.65, y - H / 2); f.position.set(-10, PILE + 1.32, y - H / 2)
      f.rotation.y = 0.5 + k * 0.9; vis.castShadow = true
      this.groupe.add(vis, f)
    })
    talon.castShadow = talon.receiveShadow = true
    this.groupe.add(talon)
  }

  feuille(i, tranche) {
    const n1 = NU + 1, m1 = NV + 1, face = n1 * m1
    const bord = 2 * (m1 + 2 * n1), total = 2 * face + bord
    const pos = new Float32Array(total * 3), nor = new Float32Array(total * 3), uv = new Float32Array(total * 2), idx = []
    for (let f = 0; f < 2; f++) for (let j = 0; j < m1; j++) for (let k = 0; k < n1; k++) {
      const a = f * face + j * n1 + k, s = k / NU
      uv[a * 2] = f ? (W - W * s) / 420 : (PLI + W * s) / 420
      uv[a * 2 + 1] = 1 - j / NV
      if (j < NV && k < NU) {
        const b = a + 1, c = a + n1, d = c + 1
        f ? idx.push(a, b, c, b, d, c) : idx.push(a, c, b, b, c, d)
      }
    }
    // la tranche : bord d'ouverture, puis les deux petits côtés
    const suite = []
    for (let j = 0; j < m1; j++) suite.push([NU, j])
    for (let k = 0; k < n1; k++) suite.push([k, 0])
    for (let k = 0; k < n1; k++) suite.push([k, NV])
    const debut = idx.length
    suite.forEach((_, q) => {
      if (q === m1 - 1 || q === m1 + n1 - 1 || q === suite.length - 1) return
      const a = 2 * face + q * 2
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
    })
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage))
    g.setAttribute('normal', new THREE.BufferAttribute(nor, 3).setUsage(THREE.DynamicDrawUsage))
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
    g.setIndex(idx)
    const demi = NU * NV * 6
    g.addGroup(0, demi, 0); g.addGroup(demi, demi, 1); g.addGroup(debut, idx.length - debut, 2)
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 600)
    const recto = new THREE.MeshLambertMaterial({ color: 0xffffff }), verso = new THREE.MeshLambertMaterial({ color: 0xffffff })
    recto.onBeforeCompile = verso.onBeforeCompile = net
    const bords = tranche.clone(); bords.side = THREE.DoubleSide
    const mesh = new THREE.Mesh(g, [recto, verso, bords])
    mesh.castShadow = mesh.receiveShadow = true
    mesh.customDepthMaterial = undefined
    this.groupe.add(mesh)
    const o = { i, mesh, g, pos, nor, suite, face, t: 0, but: 0, de: 0, t0: 0, duree: 0, leve: 0, leveBut: 0, coin: 0, vu: -1 }
    this.pose(o)
    return o
  }

  // Courbe d'une feuille : l'angle court de la tranche vers le pli, puis on intègre.
  pose(o) {
    const { i, pos, nor, suite, face } = o, n1 = NU + 1, t = Math.min(1, Math.max(0, o.t + o.leve)), A = 0.62
    const hD = (N - i) * EP, hG = PILE + TETE + (i + 1) * EP, ds = W / NU, souple = Math.sin(Math.PI * t)
    for (let j = 0; j <= NV; j++) {
      const v = j / NV, tv = Math.min(1, Math.max(0, t + o.coin * (v - 0.5) * souple))
      const w = lisse(0.05, 0.95, tv), w2 = lisse(0.55, 1, tv), base = hD + (hG - hD) * w
      let x = 0, y = 0
      for (let k = 0; k <= NU; k++) {
        const s = k / NU, q = Math.min(1, Math.max(0, tv * (1 + A) - A * (1 - s)))
        const th = Math.PI * (q * q * (3 - 2 * q)) , c = Math.cos(th), sn = Math.sin(th)
        if (k) { x += c * ds; y += sn * ds }
        const chute = x < 0 ? (PILE + TETE) * lisse(20, 190, -x) * w2 : 0
        const a = (j * n1 + k) * 3, b = a + face * 3, py = base + y - chute, pz = (v - 0.5) * H
        // légère pente du papier qui descend du talon vers la table
        const pente = x < 0 && w2 > 0 ? (lisse(20, 190, -x + 4) - lisse(20, 190, -x - 4)) / 8 * (PILE + TETE) * w2 : 0
        let nx = -sn - pente * c * 0.8, ny = c; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l
        pos[a] = x; pos[a + 1] = py; pos[a + 2] = pz
        pos[b] = x - nx * EP * 0.8; pos[b + 1] = py - ny * EP * 0.8; pos[b + 2] = pz
        nor[a] = nx; nor[a + 1] = ny; nor[a + 2] = 0; nor[b] = -nx; nor[b + 1] = -ny; nor[b + 2] = 0
      }
    }
    const m1 = NV + 1
    suite.forEach(([k, j], q) => {
      const a = (j * n1 + k) * 3, b = a + face * 3, d = (2 * face + q * 2) * 3
      for (let e = 0; e < 3; e++) { pos[d + e] = pos[a + e]; pos[d + 3 + e] = pos[b + e] }
      const z = q < m1 ? 0 : j ? 1 : -1, x = q < m1 ? (o.t > 0.5 ? -1 : 1) : 0
      nor[d] = nor[d + 3] = x; nor[d + 1] = nor[d + 4] = 0.4; nor[d + 2] = nor[d + 5] = z
    })
    o.g.attributes.position.needsUpdate = o.g.attributes.normal.needsUpdate = true
  }

  // k = nombre de feuilles tournées
  tourner(k, instant) {
    const now = performance.now(), liste = this.feuilles.filter(o => o.but !== (o.i < k ? 1 : 0))
    if (!liste.length) return 0
    if (liste[0].i < k === false) liste.reverse()
    const n = liste.length, pas = n > 1 ? Math.min(75, 900 / n) : 0, base = n > 1 ? 820 : 1050
    liste.forEach((o, q) => {
      o.but = o.i < k ? 1 : 0; o.de = o.t; o.t0 = now + q * pas
      o.duree = instant ? 0 : Math.max(320, base * Math.abs(o.but - o.t))
      o.vif = o.t > 0.02 && o.t < 0.98
      o.sens = n > 2 ? 0.1 : 0.22
    })
    return n * pas + base
  }

  saisir(i, t, coin) { const o = this.feuilles[i]; o.duree = 0; o.t = t; o.but = t; o.coin = coin; o.leve = o.leveBut = 0; o.main = true }
  lacher(i) { this.feuilles[i].main = false; this.feuilles[i].but = -1 }

  avancer(now, dt) {
    let bouge = false
    for (const o of this.feuilles) {
      if (!o.main && o.t !== o.but) {
        const u = o.duree ? (now - o.t0) / o.duree : 1
        if (u >= 1) { o.t = o.but; o.coin = 0 }
        else if (u > 0) {
          const e = o.vif ? 1 - (1 - u) ** 3 : u < 0.5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2
          o.t = o.de + (o.but - o.de) * e
          const vise = o.sens * (o.but ? 1 : -1); o.coin += (vise - o.coin) * Math.min(1, dt * 6)
        }
        bouge = true
      }
      if (Math.abs(o.leveBut - o.leve) > 0.0004) { o.leve += (o.leveBut - o.leve) * Math.min(1, dt * 9); bouge = true }
      const cle = o.t * 1e3 + o.leve * 1e4 + o.coin
      if (cle !== o.vu) { this.pose(o); o.vu = cle; bouge = true }
    }
    return bouge
  }

  soulever(i, v, coin) {
    for (const o of this.feuilles) {
      const b = o.i === i && o.t === o.but && !o.main ? v : 0
      o.leveBut = b; if (b) o.coin = coin
    }
  }

  // --- images des pages
  materiau(p) { return this.feuilles[(p - 1) >> 1].mesh.material[(p - 1) & 1] }

  async image(url) {
    let r // GitHub Pages répond parfois 503 : deux nouveaux essais avant d'abandonner
    for (let n = 0; n < 3 && !r?.ok; n++) { if (n) await new Promise(f => setTimeout(f, 400 * n)); r = await fetch(url).catch(() => null) }
    if (!r?.ok) throw new Error(url)
    const bmp = await createImageBitmap(await r.blob(), { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' })
    const t = new THREE.Texture(bmp)
    t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = Math.min(16, this.rendu.capabilities.getMaxAnisotropy())
    t.needsUpdate = true
    return t
  }

  async petite(p) {
    const t = await this.image(`img/s/${String(p).padStart(2, '0')}.webp`)
    this.petites[p] = t
    const m = this.materiau(p); if (!m.map) { m.map = t; m.needsUpdate = true }
  }

  // garde en mémoire les grandes images autour de la page ouverte
  async grande(p) {
    const jeu = this.jeu, v = this.grandes.get(p)
    if (p < 1 || p > 48 || v === null || v?.jeu === jeu) return
    if (v) v.jeu = jeu; else this.grandes.set(p, null)
    try {
      const t = await this.image(`img/${jeu}/${String(p).padStart(2, '0')}.webp`)
      if (!this.grandes.has(p)) { t.image.close?.(); t.dispose(); return }
      this.rendu.initTexture(t); t.jeu = jeu
      const w = this.grandes.get(p); if (w) { w.image.close?.(); w.dispose() }
      this.grandes.set(p, t); this.materiau(p).map = t; this.materiau(p).needsUpdate = true
      this.neuf = true
    } catch { if (!v) this.grandes.delete(p) }
  }

  async autour(k, marge = 2) {
    const [a, b] = [2 * (k - marge) , 2 * (k + marge) + 1]
    for (const [p, t] of this.grandes) if (p < a - 2 || p > b + 2) {
      if (t) { this.materiau(p).map = this.petites[p] || null; this.materiau(p).needsUpdate = true; t.image.close?.(); t.dispose() }
      this.grandes.delete(p)
    }
    await Promise.all([this.grande(2 * k), this.grande(2 * k + 1)])
    for (let e = 1; e <= marge; e++) await Promise.all([2 * k + 2 * e, 2 * k + 2 * e + 1, 2 * k - 2 * e, 2 * k - 2 * e + 1].map(p => this.grande(p)))
  }
}
