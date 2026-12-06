import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const TILT_X = -0.25;
const TILT_Y = 0.95;  
const TILT_Z = 0.1;

const LONG_RAYS = 8;
const SHORT_RAYS = 8;
const LONG_LENGTH = 0.65;
const SHORT_LENGTH = 0.38;

@Component({
  imports: [],
  selector: 'app-coin',
  styleUrl: './coin.css',
  templateUrl: './coin.html',
})
export class Coin implements AfterViewInit, OnDestroy {
  @ViewChild('scene') canvasRef!: ElementRef<HTMLCanvasElement>;

  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private resizeObserver?: ResizeObserver;
  private environmentTarget?: THREE.WebGLRenderTarget;
  private disposables: { dispose(): void }[] = [];
  private animationFrameId = 0;
  private onPointerMove?: (e: PointerEvent) => void;

  ngAfterViewInit(): void {
    const canvas = this.canvasRef.nativeElement;
    const holder = canvas.parentElement!;

    this.scene = new THREE.Scene();
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    this.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    this.camera.position.z = 4.2;

    this.scene.add(new THREE.AmbientLight(0xffffff, 0.9));
    const sunlight = new THREE.DirectionalLight(0xffffff, 3);
    sunlight.position.set(3, 4, 5);
    this.scene.add(sunlight);

    const gold = new THREE.MeshPhysicalMaterial({
      color: 0xffc94d,
      emissive: 0x553300,
      emissiveIntensity: 0.25,
      roughness: 0.35,
      metalness: 1,
      wireframe: true,
    });
    this.disposables.push(gold);

    // "tilt" holds the fixed angle. "sun" spins inside it.
    const tilt = new THREE.Group();
    tilt.rotation.set(TILT_X, TILT_Y, TILT_Z);
    this.scene.add(tilt);

    const sun = new THREE.Group();
    tilt.add(sun);

    const discGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.06, 64);
    const disc = new THREE.Mesh(discGeo, gold);
    disc.rotation.x = Math.PI / 2;
    sun.add(disc);

    const ringGeo = new THREE.TorusGeometry(0.52, 0.03, 16, 96);
    sun.add(new THREE.Mesh(ringGeo, gold));
    this.disposables.push(discGeo, ringGeo);

    const makeRayGeometry = (length: number, width: number) => {
      const shape = new THREE.Shape();
      shape.moveTo(0, 0);
      shape.lineTo(width / 2, length * 0.25);
      shape.lineTo(0, length);
      shape.lineTo(-width / 2, length * 0.25);
      shape.closePath();
      const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.04, bevelEnabled: false });
      geo.translate(0, 0, -0.02);
      this.disposables.push(geo);
      return geo;
    };

    const addRays = (count: number, offset: number, length: number, width: number) => {
      const geo = makeRayGeometry(length, width);
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + offset;
        const ray = new THREE.Mesh(geo, gold);
        ray.position.set(Math.cos(angle) * 0.56, Math.sin(angle) * 0.56, 0);
        ray.rotation.z = angle - Math.PI / 2;
        sun.add(ray);
      }
    };

    addRays(LONG_RAYS, 0, LONG_LENGTH, 0.16);
    addRays(SHORT_RAYS, Math.PI / SHORT_RAYS, SHORT_LENGTH, 0.12);

    const environment = new RoomEnvironment();
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.environmentTarget = pmrem.fromScene(environment);
    this.scene.environment = this.environmentTarget.texture;
    environment.dispose();
    pmrem.dispose();

    const resize = (): void => {
      const w = holder.clientWidth;
      const h = holder.clientHeight;
      if (!w || !h) return;
      this.renderer.setSize(w, h, false);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
    };
    this.resizeObserver = new ResizeObserver(resize);
    this.resizeObserver.observe(holder);
    resize();

    // Optional: the sun leans slightly toward the mouse. It never blocks scrolling,
    // and it's off on touch screens.
    let mouseX = 0;
    let mouseY = 0;
    const hasMouse = window.matchMedia('(hover: hover)').matches;
    if (hasMouse) {
      this.onPointerMove = (e: PointerEvent) => {
        mouseX = e.clientX / window.innerWidth - 0.5;
        mouseY = e.clientY / window.innerHeight - 0.5;
      };
      window.addEventListener('pointermove', this.onPointerMove);
    }

    const animate = (): void => {
      this.animationFrameId = requestAnimationFrame(animate);
      sun.rotation.z += 0.003;

      // ease toward the mouse position (0.05 = how smooth)
      tilt.rotation.y += (TILT_Y + mouseX * 0.4 - tilt.rotation.y) * 0.05;
      tilt.rotation.x += (TILT_X + mouseY * 0.3 - tilt.rotation.x) * 0.05;

      this.renderer.render(this.scene, this.camera);
    };
    animate();
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animationFrameId);
    this.resizeObserver?.disconnect();
    if (this.onPointerMove) window.removeEventListener('pointermove', this.onPointerMove);
    this.disposables.forEach((d) => d.dispose());
    this.environmentTarget?.dispose();
    this.renderer?.dispose();
  }
}