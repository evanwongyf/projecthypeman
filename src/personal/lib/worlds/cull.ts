import * as THREE from 'three'

/**
 * Culling one instance at a time.
 *
 * Three culls an InstancedMesh as a whole: a forest that rings the camera is
 * always "in view", so every tree behind you is drawn — and drawn again for
 * the shadow map, the water's two views and the occlusion prepass. Here each
 * instance has its own bounding sphere; before the frame, the ones in front
 * of the camera and short of the fog are packed to the front of the buffer
 * and the draw count is cut to match. Nothing is uploaded unless the visible
 * set changed.
 *
 * Shadow casters near the point of focus are always kept, since a tree behind
 * you can still throw its shadow into the view.
 */

export type CullView = {
  frustum: THREE.Frustum
  eye: THREE.Vector3
  /** Nothing beyond this distance can be seen through the fog. */
  far: number
  /** Shadow casters within `keepR` of this point are kept regardless. */
  keep: THREE.Vector3
  keepR: number
}

export type Culler = (view: CullView) => void

/**
 * Makes a set of instanced meshes that share their instance matrices (a
 * tree's wood and its leaves) cull together. Call once the matrices (and
 * colours) are final. The culler goes into `CULLERS`, where the viewer finds it.
 */
export function cullInstances(meshes: THREE.InstancedMesh[], opts: { margin?: number } = {}) {
  const lead = meshes[0]
  const n = lead.count
  if (n < 8) return
  const margin = opts.margin ?? 1.5
  const all = meshes.map((m) => ({
    mesh: m,
    mats: (m.instanceMatrix.array as Float32Array).slice(0, n * 16),
    cols: m.instanceColor ? (m.instanceColor.array as Float32Array).slice(0, n * 3) : null,
  }))
  // One sphere per instance, big enough for every mesh in the set.
  const cx = new Float32Array(n)
  const cy = new Float32Array(n)
  const cz = new Float32Array(n)
  const cr = new Float32Array(n)
  const local = new THREE.Sphere()
  const c = new THREE.Vector3()
  const m4 = new THREE.Matrix4()
  for (const { mesh } of all) mesh.geometry.computeBoundingSphere()
  for (let i = 0; i < n; i++) {
    m4.fromArray(all[0].mats, i * 16)
    const s = m4.getMaxScaleOnAxis()
    let best = 0
    for (const { mesh } of all) {
      const bs = mesh.geometry.boundingSphere ?? local
      c.copy(bs.center).applyMatrix4(m4)
      if (mesh === lead) {
        cx[i] = c.x
        cy[i] = c.y
        cz[i] = c.z
      }
      best = Math.max(best, bs.radius * s + c.distanceTo(new THREE.Vector3(cx[i], cy[i], cz[i])))
    }
    cr[i] = best + margin
  }
  const casts = meshes.some((m) => m.castShadow)
  let lastKey = -1
  let lastCount = -1
  const cull: Culler = (view) => {
    const planes = view.frustum.planes
    const ex = view.eye.x
    const ey = view.eye.y
    const ez = view.eye.z
    const kx = view.keep.x
    const kz = view.keep.z
    const kr2 = view.keepR * view.keepR
    const far = view.far
    let k = 0
    let key = 0
    const order = scratch(n)
    for (let i = 0; i < n; i++) {
      const x = cx[i]
      const y = cy[i]
      const z = cz[i]
      const r = cr[i]
      let vis = true
      const dx = x - ex
      const dy = y - ey
      const dz = z - ez
      const lim = far + r
      if (dx * dx + dy * dy + dz * dz > lim * lim) vis = false
      else {
        for (let p = 0; p < 6; p++) {
          const pl = planes[p]
          if (pl.normal.x * x + pl.normal.y * y + pl.normal.z * z + pl.constant < -r) {
            vis = false
            break
          }
        }
      }
      if (!vis && casts) {
        const qx = x - kx
        const qz = z - kz
        if (qx * qx + qz * qz < kr2) vis = true
      }
      if (vis) {
        order[k++] = i
        key = (key * 31 + i) | 0
      }
    }
    if (k === lastCount && key === lastKey) return
    lastCount = k
    lastKey = key
    for (const { mesh, mats, cols } of all) {
      const dst = mesh.instanceMatrix.array as Float32Array
      const dc = mesh.instanceColor ? (mesh.instanceColor.array as Float32Array) : null
      for (let j = 0; j < k; j++) {
        const i = order[j]
        dst.set(mats.subarray(i * 16, i * 16 + 16), j * 16)
        if (dc && cols) dc.set(cols.subarray(i * 3, i * 3 + 3), j * 3)
      }
      mesh.count = k
      mesh.instanceMatrix.clearUpdateRanges()
      mesh.instanceMatrix.addUpdateRange(0, k * 16)
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor && dc) {
        mesh.instanceColor.clearUpdateRanges()
        mesh.instanceColor.addUpdateRange(0, k * 3)
        mesh.instanceColor.needsUpdate = true
      }
    }
  }
  CULLERS.add({ mesh: lead, cull })
}

/** Every culler made, with the mesh it belongs to. The viewer runs the ones still in its scene. */
export const CULLERS = new Set<{ mesh: THREE.Object3D; cull: Culler }>()

let order = new Uint32Array(1024)
function scratch(n: number) {
  if (order.length < n) order = new Uint32Array(n)
  return order
}
