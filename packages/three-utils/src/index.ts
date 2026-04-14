import {
  Clock,
  Color,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
  type ColorRepresentation,
} from "three";

export function createRenderer(container: HTMLElement) {
  const renderer = new WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  container.appendChild(renderer.domElement);
  return renderer;
}

export function setSceneBackground(scene: Scene, color: ColorRepresentation) {
  scene.background = new Color(color);
}

export function createPerspectiveCamera(width: number, height: number) {
  const camera = new PerspectiveCamera(60, width / height, 0.1, 100);
  camera.position.set(0, 0, 6);
  return camera;
}

export function attachResize(
  container: HTMLElement,
  camera: PerspectiveCamera,
  renderer: WebGLRenderer,
) {
  const resize = () => {
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  };

  resize();
  window.addEventListener("resize", resize);

  return () => {
    window.removeEventListener("resize", resize);
  };
}

export function createAnimationLoop(callback: (elapsed: number) => void) {
  const clock = new Clock();
  let frame = 0;

  const tick = () => {
    callback(clock.getElapsedTime());
    frame = window.requestAnimationFrame(tick);
  };

  tick();

  return () => {
    window.cancelAnimationFrame(frame);
  };
}
