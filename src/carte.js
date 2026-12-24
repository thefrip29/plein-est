// La carte posée sous le livre, et le trajet qui s'y dessine en relief.
import * as THREE from 'three'
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js'
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js'
import { Line2 } from 'three/addons/lines/Line2.js'
import { LineGeometry } from 'three/addons/lines/LineGeometry.js'
import { LineMaterial } from 'three/addons/lines/LineMaterial.js'

export const ECH = 7
export const versX = x => 700 + (x - 160) * ECH, versZ = y => (y - 98) * ECH
export const ORANGE = 0xd9481c

export class Carte {
  constructor(scene, data) {
    this.groupe = new THREE.Group(); scene.add(this.groupe)
    this.traits = []
    // les pays rognés par le cadre sont refermés par un trait droit : on ne le dessine pas
    const tous = Object.values(data.carte).flat(), lim = f => tous.reduce((m, l) => { for (let i = 0; i < l.length; i += 2) { m[0] = Math.min(m[0], l[i]); m[1] = Math.max(m[1], l[i]); m[2] = Math.min(m[2], l[i + 1]); m[3] = Math.max(m[3], l[i + 1]) } return m }, [1e9, -1e9, 1e9, -1e9])
    const [gx, dx, hy, by] = lim(), sur = (a, b, v) => Math.abs(a - v) < 0.06 && Math.abs(b - v) < 0.06
    const coupe = (x1, y1, x2, y2) => sur(x1, x2, gx) || sur(x1, x2, dx) || sur(y1, y2, hy) || sur(y1, y2, by)
    const trace = (listes, ep, y) => {
      const p = []
      for (const l of listes) for (let i = 0; i + 3 < l.length; i += 2) if (!coupe(l[i], l[i + 1], l[i + 2], l[i + 3])) p.push(versX(l[i]), y, versZ(l[i + 1]), versX(l[i + 2]), y, versZ(l[i + 3]))
      const g = new LineSegmentsGeometry().setPositions(p)
      const m = new LineMaterial({ color: 0, linewidth: ep, transparent: true, depthWrite: false })
      const o = new LineSegments2(g, m); o.frustumCulled = false; o.renderOrder = 1
      m.userData.ep = ep; this.traits.push(m); this.groupe.add(o)
    }
    trace(data.carte.border, 0.8, 0.2); trace(data.carte.coast, 1, 0.2); trace(data.carte.hi, 2.4, 0.3)

    const seul = new Set(data.seul), pt = e => new THREE.Vector3(versX(e.x), 0.6, versZ(e.y))
    this.etapes = data.etapes.filter(e => !seul.has(e.k)).map((e, i) => ({ ...e, no: i + 1, v: pt(e), photos: [] }))
    const jour = s => { const [j, m] = s.split('.').map(Number); return m * 40 + j }
    for (const p of data.photos) {
      let c = this.etapes[0]
      for (const e of this.etapes) if (jour(e.d) <= jour(p.d)) c = e
      c.photos.push(p)
    }
    this.etapes.forEach(e => e.photos.sort((a, b) => jour(a.d) - jour(b.d)))

    // le trajet, une seule ligne continue
    const pts = [], fin = []
    this.etapes.forEach((e, i) => {
      if (!i) { pts.push(e.v.x, e.v.y, e.v.z); fin.push(0); return }
      const a = this.etapes[i - 1], d = a.v.distanceTo(e.v)
      if (d > 1) {
        const c = data.courbe[a.k + '-' + e.k] ?? (d > 110 ? 0.16 : 0.1), n = Math.max(10, Math.round(d / 9))
        const cx = (a.v.x + e.v.x) / 2 + (e.v.z - a.v.z) * c, cz = (a.v.z + e.v.z) / 2 - (e.v.x - a.v.x) * c, h = d * 0.16
        for (let q = 1; q <= n; q++) {
          const t = q / n, r = 1 - t
          pts.push(r * r * a.v.x + 2 * r * t * cx + t * t * e.v.x, 0.6 + 4 * h * t * r, r * r * a.v.z + 2 * r * t * cz + t * t * e.v.z)
        }
      }
      fin.push(pts.length / 3 - 1)
    })
    this.fin = fin; this.pts = pts; this.total = pts.length / 3 - 1
    const mat = new LineMaterial({ color: ORANGE, linewidth: 3, transparent: true })
    this.route = new Line2(new LineGeometry().setPositions(pts), mat); this.route.frustumCulled = false; this.route.renderOrder = 4
    // son ombre à plat, qui dit la hauteur des arcs
    const plat = pts.map((v, i) => i % 3 === 1 ? 0.4 : v)
    this.ombre = new Line2(new LineGeometry().setPositions(plat), new LineMaterial({ color: 0, linewidth: 2, transparent: true, opacity: 0.12, depthWrite: false }))
    this.ombre.frustumCulled = false; this.ombre.renderOrder = 2
    this.groupe.add(this.ombre, this.route)
    this.lignes = [mat, this.ombre.material]

    this.lieux = new Map()
    const anneau = new THREE.CylinderGeometry(9, 9, 1.4, 40), coeur = new THREE.CylinderGeometry(5.4, 5.4, 1.6, 40)
    for (const e of this.etapes) {
      if (!this.lieux.has(e.k)) {
        const g = new THREE.Group(), a = new THREE.Mesh(anneau, new THREE.MeshBasicMaterial({ color: ORANGE })), b = new THREE.Mesh(coeur, new THREE.MeshBasicMaterial({ color: 0xffffff }))
        b.position.y = 0.3; g.add(a, b); g.position.copy(e.v); g.scale.setScalar(0.001)
        this.groupe.add(g); this.lieux.set(e.k, { k: e.k, g, etapes: [], decal: data.decal[e.k], s: 0, coeur: b.material })
      }
      this.lieux.get(e.k).etapes.push(e)
    }
    this.mobile = new THREE.Mesh(new THREE.SphereGeometry(9, 24, 16), new THREE.MeshBasicMaterial({ color: ORANGE }))
    this.groupe.add(this.mobile)
    this.montrer(0)
  }

  // avancée du trajet, de 0 à 1
  montrer(u) {
    this.u = u
    const n = u * this.total, q = Math.floor(n), f = n - q, p = this.pts, i = Math.min(q, this.total) * 3, j = Math.min(q + 1, this.total) * 3
    this.route.visible = this.ombre.visible = q > 0
    this.route.geometry.instanceCount = this.ombre.geometry.instanceCount = q
    this.mobile.position.set(p[i] + (p[j] - p[i]) * f, p[i + 1] + (p[j + 1] - p[i + 1]) * f, p[i + 2] + (p[j + 2] - p[i + 2]) * f)
    this.mobile.visible = u > 0 && u < 1
    let e = -1; if (u > 0) while (e + 1 < this.fin.length && this.fin[e + 1] <= n) e++
    this.atteinte = e
  }

  avancer(dt, choix) {
    let bouge = false
    this.lieux.forEach(l => {
      const but = l.etapes[0].no - 1 <= this.atteinte ? (choix && choix.k === l.k ? 1.55 : 1) : 0.001
      if (Math.abs(but - l.s) > 0.002) { l.s += (but - l.s) * Math.min(1, dt * 10); l.g.scale.set(l.s, 1, l.s); l.g.visible = l.s > 0.01; bouge = true }
      l.coeur.color.set(choix && choix.k === l.k ? ORANGE : 0xffffff)
    })
    return bouge
  }

  taille(w, h) { for (const m of [...this.traits, ...this.lignes]) m.resolution.set(w, h) }
  encre(couleur, op) { for (const m of this.traits) { m.color.copy(couleur); m.opacity = op } }
}
