import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import * as dat from 'lil-gui'

/**
 * Base
 */
// Debug
const gui = new dat.GUI()

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

/**
 * Texture Loader
 */
const textureLoader = new THREE.TextureLoader()

/**
 * Lights
 */
// Ambient light
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
gui.add(ambientLight, 'intensity').min(0).max(1).step(0.001)
scene.add(ambientLight)

// Directional light
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5)
directionalLight.position.set(2, 2, - 1)
directionalLight.castShadow = true

// Shadow map optimization
directionalLight.shadow.mapSize.width = 1024
directionalLight.shadow.mapSize.height = 1024
directionalLight.shadow.camera.near = 1
directionalLight.shadow.camera.far = 6
directionalLight.shadow.camera.top = 2
directionalLight.shadow.camera.right = 2
directionalLight.shadow.camera.bottom = -2
directionalLight.shadow.camera.left = -2

gui.add(directionalLight, 'intensity').min(0).max(1).step(0.001)
gui.add(directionalLight.position, 'x').min(- 5).max(5).step(0.001)
gui.add(directionalLight.position, 'y').min(- 5).max(5).step(0.001)
gui.add(directionalLight.position, 'z').min(- 5).max(5).step(0.001)
scene.add(directionalLight)

// SpotLight
const spotLight = new THREE.SpotLight(0xffffff, 0.4, 10, Math.PI * 0.3)
spotLight.castShadow = true
spotLight.position.set(0, 2, 2)
spotLight.shadow.mapSize.width = 1024
spotLight.shadow.mapSize.height = 1024
spotLight.shadow.camera.fov = 30
spotLight.shadow.camera.near = 1
spotLight.shadow.camera.far = 6
scene.add(spotLight)
scene.add(spotLight.target)

// PointLight
const pointLight = new THREE.PointLight(0xffffff, 0.3)
pointLight.castShadow = true
pointLight.position.set(-1, 1, 0)
pointLight.shadow.mapSize.width = 1024
pointLight.shadow.mapSize.height = 1024
pointLight.shadow.camera.near = 0.1
pointLight.shadow.camera.far = 5
scene.add(pointLight)

/**
 * Materials
 */
const material = new THREE.MeshStandardMaterial()
material.color = new THREE.Color(0x808080) // Gray color
material.roughness = 0.7
gui.add(material, 'metalness').min(0).max(1).step(0.001)
gui.add(material, 'roughness').min(0).max(1).step(0.001)

/**
 * Objects
 */
// Create diamond geometry using OctahedronGeometry
const diamond = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.5, 0),
    material
)
diamond.castShadow = true

const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(5, 5),
    material
)
plane.rotation.x = - Math.PI * 0.5
plane.position.y = - 0.5
plane.receiveShadow = true

scene.add(diamond, plane)

/**
 * Shadow Techniques
 */
// Load textures
const bakedShadow = textureLoader.load('/textures/bakedShadow.jpg')
const simpleShadow = textureLoader.load('/textures/simpleShadow.jpg')

// Create fake shadow plane
const diamondShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 1.5),
    new THREE.MeshBasicMaterial({
        color: 0x000000,
        transparent: true,
        alphaMap: simpleShadow
    })
)
diamondShadow.rotation.x = -Math.PI * 0.5
diamondShadow.position.y = plane.position.y + 0.01
scene.add(diamondShadow)

// Shadow technique controls
const shadowTechniques = {
    dynamic: true,
    baked: false,
    fake: false
}

// GUI for shadow techniques
const shadowFolder = gui.addFolder('Shadow Techniques')
shadowFolder.add(shadowTechniques, 'dynamic').name('Dynamic Shadows').onChange(() => {
    if (shadowTechniques.dynamic) {
        // Enable dynamic shadows
        directionalLight.castShadow = true
        spotLight.castShadow = true
        pointLight.castShadow = true
        renderer.shadowMap.enabled = true
        
        // Disable other techniques
        shadowTechniques.baked = false
        shadowTechniques.fake = false
        
        // Reset plane material
        plane.material = material
        diamondShadow.visible = false
    }
})

shadowFolder.add(shadowTechniques, 'baked').name('Baked Shadows').onChange(() => {
    if (shadowTechniques.baked) {
        // Disable dynamic shadows
        directionalLight.castShadow = false
        spotLight.castShadow = false
        pointLight.castShadow = false
        renderer.shadowMap.enabled = false
        
        // Disable other techniques
        shadowTechniques.dynamic = false
        shadowTechniques.fake = false
        
        // Apply baked shadow
        plane.material = new THREE.MeshBasicMaterial({ map: bakedShadow })
        diamondShadow.visible = false
    }
})

shadowFolder.add(shadowTechniques, 'fake').name('Fake Dynamic').onChange(() => {
    if (shadowTechniques.fake) {
        // Disable dynamic shadows
        directionalLight.castShadow = false
        spotLight.castShadow = false
        pointLight.castShadow = false
        renderer.shadowMap.enabled = false
        
        // Disable other techniques
        shadowTechniques.dynamic = false
        shadowTechniques.baked = false
        
        // Reset plane material and show fake shadow
        plane.material = material
        diamondShadow.visible = true
    }
})

// Shadow optimization controls
const shadowOptimizationFolder = gui.addFolder('Shadow Optimization')
shadowOptimizationFolder.add(directionalLight.shadow, 'radius').min(0).max(20).step(0.1).name('Shadow Blur')

const shadowMapTypes = {
    Basic: THREE.BasicShadowMap,
    PCF: THREE.PCFShadowMap,
    PCFSoft: THREE.PCFSoftShadowMap,
    VSM: THREE.VSMShadowMap
}

shadowOptimizationFolder.add(shadowMapTypes, 'Basic').name('Basic Shadow Map').onChange(() => {
    renderer.shadowMap.type = THREE.BasicShadowMap
})
shadowOptimizationFolder.add(shadowMapTypes, 'PCF').name('PCF Shadow Map').onChange(() => {
    renderer.shadowMap.type = THREE.PCFShadowMap
})
shadowOptimizationFolder.add(shadowMapTypes, 'PCFSoft').name('PCF Soft Shadow Map').onChange(() => {
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
})
shadowOptimizationFolder.add(shadowMapTypes, 'VSM').name('VSM Shadow Map').onChange(() => {
    renderer.shadowMap.type = THREE.VSMShadowMap
})

/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.x = 1
camera.position.y = 1
camera.position.z = 2
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

// Enable shadow maps
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap

/**
 * Camera Helpers (for debugging shadow cameras)
 */
const directionalLightHelper = new THREE.CameraHelper(directionalLight.shadow.camera)
directionalLightHelper.visible = false
scene.add(directionalLightHelper)

const spotLightHelper = new THREE.CameraHelper(spotLight.shadow.camera)
spotLightHelper.visible = false
scene.add(spotLightHelper)

const pointLightHelper = new THREE.CameraHelper(pointLight.shadow.camera)
pointLightHelper.visible = false
scene.add(pointLightHelper)

// GUI controls for camera helpers
const helpersFolder = gui.addFolder('Camera Helpers')
helpersFolder.add(directionalLightHelper, 'visible').name('Directional Light Helper')
helpersFolder.add(spotLightHelper, 'visible').name('Spot Light Helper')
helpersFolder.add(pointLightHelper, 'visible').name('Point Light Helper')

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()

    // Animate diamond and fake shadow (only when fake dynamic shadows are enabled)
    if (shadowTechniques.fake) {
        diamond.position.x = Math.cos(elapsedTime) * 1.5
        diamond.position.z = Math.sin(elapsedTime) * 1.5
        diamond.position.y = Math.abs(Math.sin(elapsedTime * 3))

        diamondShadow.position.x = diamond.position.x
        diamondShadow.position.z = diamond.position.z
        diamondShadow.material.opacity = (1 - diamond.position.y) * 0.3
    }

    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()