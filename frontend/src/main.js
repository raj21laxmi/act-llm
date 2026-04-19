import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.160/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.160/examples/jsm/controls/OrbitControls.js';
import { applyBoneRotation } from './model_controller.js';
import { callAgent, moveJoint as apiMoveJoint } from './api_client.js';

const container = document.getElementById('canvas-container');
const log = document.getElementById('log');

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(container.clientWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
container.appendChild(renderer.domElement);

// Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111111);

// Camera
const camera = new THREE.PerspectiveCamera(45, container.clientWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 1.5, 3);

// Controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 1, 0);

// Lights
scene.add(new THREE.AmbientLight(0xffffff, 1.2));
const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
dirLight.position.set(2, 4, 3);
scene.add(dirLight);

// Load GLB model
let model = null;
const loader = new GLTFLoader();
// TODO: replace with your actual model path
// loader.load('assets/models/your_model.glb', gltf => {
//   model = gltf.scene;
//   scene.add(model);
// });

// Animate
(function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
})();

// Resize
window.addEventListener('resize', () => {
  camera.aspect = container.clientWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, window.innerHeight);
});

// Expose to HTML onclick handlers
window.sendPrompt = async () => {
  const prompt = document.getElementById('prompt').value;
  log.textContent = 'Running agent...';
  try {
    const res = await callAgent(prompt);
    log.textContent = JSON.stringify(res, null, 2);
    if (res.joint) applyBoneRotation(res, model);
  } catch (e) {
    log.textContent = 'Error: ' + e.message;
  }
};

window.moveJoint = async (route, degrees) => {
  log.textContent = `Calling ${route} (${degrees}°)...`;
  try {
    const res = await apiMoveJoint(route, degrees);
    log.textContent = JSON.stringify(res, null, 2);
    applyBoneRotation(res, model);
  } catch (e) {
    log.textContent = 'Error: ' + e.message;
  }
};
