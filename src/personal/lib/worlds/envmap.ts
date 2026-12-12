import * as THREE from 'three'
import type { Env } from './mood'

/**
 * The sky, as light rather than as a backdrop.
 *
 * Every material in a world is physically based, which means it wants to know
 * what is around it: a wet stone under a blue sky is lit differently from the
 * same stone under a sunset, and not just by the sun. This paints the current
 * mood into a small equirectangular image — sky gradient, sun, haze, ground
 * bounce — and runs it through three's PMREM filter, which pre-blurs it into
 * the roughness levels a material samples. The scene then gets it as
 * `environment`, so every surface picks up the sky's colour and every smooth
 * one reflects it.
 *
 * It is redrawn only when the light changes, and at 256×128 that costs a
 * fraction of a frame.
 */
export class SkyLight {
  private pmrem: THREE.PMREMGenerator
  private canvas = document.createElement('canvas')
  private texture: THREE.CanvasTexture
  private current: THREE.Texture | null = null

  constructor(renderer: THREE.WebGLRenderer) {
    this.pmrem = new THREE.PMREMGenerator(renderer)
    this.pmrem.compileEquirectangularShader()
    this.canvas.width = 256
    this.canvas.height = 128
    this.texture = new THREE.CanvasTexture(this.canvas)
    this.texture.mapping = THREE.EquirectangularReflectionMapping
    this.texture.colorSpace = THREE.SRGBColorSpace
  }

  /** Repaints the environment for this mood and returns the filtered texture. */
  build(env: Env): THREE.Texture {
    const g = this.canvas.getContext('2d')!
    const { width: w, height: h } = this.canvas
    const hex = (c: THREE.Color) => `#${c.clone().convertLinearToSRGB().getHexString()}`

    // Sky above the horizon, ground below it.
    const sky = g.createLinearGradient(0, 0, 0, h * 0.5)
    sky.addColorStop(0, hex(env.skyTop))
    sky.addColorStop(0.72, hex(env.skyLow))
    sky.addColorStop(1, hex(env.fog))
    g.fillStyle = sky
    g.fillRect(0, 0, w, h * 0.5)

    const ground = g.createLinearGradient(0, h * 0.5, 0, h)
    ground.addColorStop(0, hex(env.fog))
    ground.addColorStop(1, `#${env.fog.clone().multiplyScalar(0.45).convertLinearToSRGB().getHexString()}`)
    g.fillStyle = ground
    g.fillRect(0, h * 0.5, w, h * 0.5)

    // The sun, where the scene's own sun actually is.
    const d = env.sunDir
    const u = (Math.atan2(d.x, -d.z) / (Math.PI * 2) + 0.5) * w
    const v = (Math.acos(THREE.MathUtils.clamp(d.y, -1, 1)) / Math.PI) * h
    const glow = `#${env.sunGlow.clone().convertLinearToSRGB().getHexString()}`
    for (const [radius, alpha] of [[w * 0.38, 0.22], [w * 0.13, 0.5], [w * 0.035, 1]] as const) {
      const halo = g.createRadialGradient(u, v, 0, u, v, radius)
      halo.addColorStop(0, glow)
      halo.addColorStop(1, 'rgba(0,0,0,0)')
      g.globalAlpha = alpha
      g.fillStyle = halo
      g.fillRect(0, 0, w, h)
      // The sun wraps round the seam like everything else in an equirect map.
      g.translate(u > w / 2 ? -w : w, 0)
      g.fillRect(0, 0, w, h)
      g.setTransform(1, 0, 0, 1, 0, 0)
    }
    g.globalAlpha = 1

    this.texture.needsUpdate = true
    this.current?.dispose()
    this.current = this.pmrem.fromEquirectangular(this.texture).texture
    return this.current
  }

  dispose() {
    this.current?.dispose()
    this.texture.dispose()
    this.pmrem.dispose()
  }
}
