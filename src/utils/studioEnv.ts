import * as THREE from 'three'

/**
 * Generates an airy, diffused, high-key cloud-white clinical studio environment map
 * via PMREMGenerator. Zero dark/black panels—pure soft whites, pale ice-blues,
 * silver-greys, and subtle lavender bounce matching the serene MYDNA porcelain aesthetic.
 */
export function createSoftClinicalEnvironment(
  renderer: THREE.WebGLRenderer,
  tintHex = 0xdbeafe,
): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer)
  pmrem.compileEquirectangularShader()

  const envScene = new THREE.Scene()
  envScene.background = new THREE.Color(0xdbe3ec)

  // Overhead bright diffused white skylight
  const sky = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 30),
    new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }),
  )
  sky.position.set(0, 12, 0)
  sky.rotation.x = Math.PI / 2
  envScene.add(sky)

  // Soft cool-grey floor bounce (no harsh black shadows!)
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 30),
    new THREE.MeshBasicMaterial({ color: 0xbac7d6, side: THREE.DoubleSide }),
  )
  floor.position.set(0, -12, 0)
  floor.rotation.x = Math.PI / 2
  envScene.add(floor)

  // Broad bright white softbox on right-front
  const key = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 18),
    new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }),
  )
  key.position.set(10, 3, 9)
  key.lookAt(0, 0, 0)
  envScene.add(key)

  // Gentle cool mist panel on left (subtle shading without harsh black!)
  const fill = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 18),
    new THREE.MeshBasicMaterial({ color: 0xc2d0df, side: THREE.DoubleSide }),
  )
  fill.position.set(-12, 0, 4)
  fill.lookAt(0, 0, 0)
  envScene.add(fill)

  // Soft ice-blue / periwinkle tinted rim bounce
  const rim = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 16),
    new THREE.MeshBasicMaterial({ color: tintHex, side: THREE.DoubleSide }),
  )
  rim.position.set(-8, 4, -9)
  rim.lookAt(0, 0, 0)
  envScene.add(rim)

  // Subtle crisp softbox glint dot for delicate pearlescent highlights
  const glint = new THREE.Mesh(
    new THREE.SphereGeometry(2.2, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xffffff }),
  )
  glint.position.set(6, 7, 9)
  envScene.add(glint)

  const envRT = pmrem.fromScene(envScene, 0.06)
  pmrem.dispose()

  envScene.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose()
      if (obj.material instanceof THREE.Material) obj.material.dispose()
    }
  })

  return envRT.texture
}

export const createStudioEnvironment = createSoftClinicalEnvironment
