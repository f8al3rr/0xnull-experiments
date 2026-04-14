import "./style.css";
import { createAnimationLoop, createPerspectiveCamera, createRenderer } from "@repo/three-utils";
import { AmbientLight, BoxGeometry, Color, DirectionalLight, Mesh, MeshStandardMaterial, Scene } from "three";

const root = document.querySelector<HTMLDivElement>("#app");

if (!root) {
  throw new Error("Missing #app container.");
}

root.innerHTML = `
  <div class="shell">
    <div class="hud">
      <p class="eyebrow">Vanilla Three.js</p>
      <h1>starter-vanilla</h1>
      <p>Use this as the default template for fast experiments.</p>
    </div>
    <div class="viewport" id="viewport"></div>
  </div>
`;

const viewport = document.querySelector<HTMLDivElement>("#viewport");

if (!viewport) {
  throw new Error("Missing #viewport container.");
}

const scene = new Scene();
scene.background = new Color("#08111f");

const camera = createPerspectiveCamera(viewport.clientWidth || window.innerWidth, viewport.clientHeight || window.innerHeight);
camera.position.set(0, 1.2, 5);

const renderer = createRenderer(viewport);
const box = new Mesh(
  new BoxGeometry(1.6, 1.6, 1.6),
  new MeshStandardMaterial({ color: "#7dd3fc", roughness: 0.15, metalness: 0.2 }),
);

scene.add(box);

const ambient = new AmbientLight("#dbeafe", 0.7);
const directional = new DirectionalLight("#ffffff", 2.5);
directional.position.set(3, 4, 5);
scene.add(ambient, directional);

const resize = () => {
  const width = viewport.clientWidth || window.innerWidth;
  const height = viewport.clientHeight || window.innerHeight;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
};

resize();
window.addEventListener("resize", resize);

const stop = createAnimationLoop((elapsed) => {
  box.rotation.x = elapsed * 0.4;
  box.rotation.y = elapsed * 0.7;
  renderer.render(scene, camera);
});

window.addEventListener("beforeunload", () => {
  stop();
  window.removeEventListener("resize", resize);
  renderer.dispose();
});
