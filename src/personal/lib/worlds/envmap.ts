import * as THREE from 'three'
import type { Sky } from './sky'

/**
 * The sky, as light rather than as a backdrop.
 *
 * Every material in a world is physically based, which means it wants to know
 * what surrounds it: a wet stone under a blue sky is lit differently from the
 * same stone under a sunset, and not just by the sun. This renders the live sky
 * — gradient, sun, haze, the clouds that are actually up there — into a cube
 * and runs it through three's PMREM filter, which pre-blurs it into the
 * roughness levels a material samples. Smooth things (glass, car paint, the
 * water's fallback) then reflect the real sky, and rough ones take its colour
 * as their ambient light.
 *
 * It is rebuilt only when the light changes.
 */
export class SkyLight {
  private pmrem: THREE.PMREMGenerator
  private scene = new THREE.Scene()
  private current: THREE.WebGLRenderTarget | null = null

  constructor(renderer: THREE.WebGLRenderer, sky: Sky) {
    this.pmrem = new THREE.PMREMGenerator(renderer)
    this.scene.add(sky.envMesh)
  }

  build(): THREE.Texture {
    const next = this.pmrem.fromScene(this.scene, 0, 0.1, 200, { size: 256 })
    this.current?.dispose()
    this.current = next
    return next.texture
  }

  dispose() {
    this.current?.dispose()
    this.pmrem.dispose()
  }
}
