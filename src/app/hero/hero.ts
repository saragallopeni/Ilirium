import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
} from '@angular/core';

import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Members } from '../members/members';

/** The three rings of the "atom": size, starting angle and how each one moves. */
const RINGS = [
  { radius: 3, rotation: [0.5, 0.3, 0], spin: [0.008, 0.006], wobbleSpeed: 0.7, phase: 0, wobbleTilt: 0.5, wobbleDepth: 0.5 },
  { radius: 1.2, rotation: [1.2, 0.5, 0.8], spin: [-0.006, 0.009], wobbleSpeed: 0.9, phase: 2, wobbleTilt: 0.6, wobbleDepth: 0.7 },
  { radius: 0.8, rotation: [0.8, 1.2, 1.5], spin: [0.004, -0.007], wobbleSpeed: 0.6, phase: 4, wobbleTilt: 0.45, wobbleDepth: 0.4 },
] as const;

type RingConfig = (typeof RINGS)[number];

@Component({
  selector: 'app-hero',
  imports: [Members],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero implements AfterViewInit, OnDestroy {
  @ViewChild('scene') canvasRef!: ElementRef<HTMLCanvasElement>;

  private renderer?: THREE.WebGLRenderer;
  private controls?: OrbitControls;
  private resizeObserver?: ResizeObserver;
  private environmentTarget?: THREE.WebGLRenderTarget;
  private material?: THREE.MeshPhysicalMaterial;
  private rings: { mesh: THREE.Mesh<THREE.TorusGeometry>; config: RingConfig }[] = [];

  ngAfterViewInit(): void {
    const canvas = this.canvasRef.nativeElement;

    // Some browsers or computers have no WebGL. Show the page without the 3D scene instead of crashing.
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch (error) {
      console.warn('WebGL is not available, so the 3D scene is skipped.', error);
      return;
    }
    this.renderer = renderer;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    camera.position.z = 8;

    // Match the drawing size to the canvas, and keep it matched when the window changes size.
    const resize = (): void => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width === 0 || height === 0) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    this.resizeObserver = new ResizeObserver(resize);
    this.resizeObserver.observe(canvas);

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = false; // Let the mouse wheel scroll the page.
    controls.enablePan = false;
    canvas.style.touchAction = 'pan-y'; // Let phones swipe up and down to scroll the page.
    this.controls = controls;

    scene.add(new THREE.AmbientLight(0xffffff, 0.4));

    const directionalLight = new THREE.DirectionalLight(0xffffff, 3);
    directionalLight.position.set(3, 4, 5);
    scene.add(directionalLight);

    this.material = new THREE.MeshPhysicalMaterial({
      color: 0x173bba,
      metalness: 0,
      roughness: 0.08,
      transmission: 1,
      thickness: 0.5,
      ior: 1.5,
      transparent: true,
      envMapIntensity: 2,
      attenuationColor: new THREE.Color(0xd4af37),
      attenuationDistance: 1.5,
      side: THREE.DoubleSide,
      wireframe: true,
    });

    for (const config of RINGS) {
      const mesh = new THREE.Mesh(
        new THREE.TorusGeometry(config.radius, 0.1, 50, 3),
        this.material
      );
      const [x, y, z] = config.rotation;
      mesh.rotation.set(x, y, z);
      scene.add(mesh);
      this.rings.push({ mesh, config });
    }

    const environment = new RoomEnvironment();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    this.environmentTarget = pmremGenerator.fromScene(environment);
    scene.environment = this.environmentTarget.texture;
    environment.dispose();
    pmremGenerator.dispose();

    let previous = performance.now();
    renderer.setAnimationLoop((now) => {
      // Spin by elapsed time, so the rings turn at the same speed on 60 Hz and 144 Hz screens.
      const frames = Math.min(Math.max((now - previous) / (1000 / 60), 0), 4);
      previous = now;
      const time = now * 0.001;

      for (const { mesh, config } of this.rings) {
        const wobble = Math.sin(time * config.wobbleSpeed + config.phase);
        mesh.rotation.x += config.spin[0] * frames;
        mesh.rotation.y += config.spin[1] * frames;
        mesh.rotation.z = wobble * config.wobbleTilt;
        mesh.position.z = wobble * config.wobbleDepth;
      }

      controls.update();
      renderer.render(scene, camera);
    });
  }

  ngOnDestroy(): void {
    this.renderer?.setAnimationLoop(null);
    this.resizeObserver?.disconnect();
    this.controls?.dispose();

    for (const { mesh } of this.rings) {
      mesh.geometry.dispose();
    }
    this.material?.dispose();
    this.environmentTarget?.dispose();
    this.renderer?.dispose();
  }
}
