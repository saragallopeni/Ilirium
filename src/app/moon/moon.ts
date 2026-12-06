import {
  Component,
  AfterViewInit,
  ElementRef,
  OnDestroy,
  ViewChild,
  input,
} from '@angular/core';

import * as THREE from 'three';

@Component({
  selector: 'app-moon',
  standalone: true,
  imports: [],
  templateUrl: './moon.html',
  styleUrl: './moon.css',
  host: { '[class.compact]': 'compact()' },
})
export class Moon implements AfterViewInit, OnDestroy {
  compact = input(false);


  @ViewChild('scene')
  canvasRef!: ElementRef<HTMLCanvasElement>;

  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;

  private moonGeometry!: THREE.SphereGeometry;
  private moonMaterial!: THREE.MeshPhysicalMaterial;
  private moon?: THREE.Mesh;

  private animationFrameId = 0;
  private resizeHandler?: () => void;

  ngAfterViewInit(): void {
    const canvas = this.canvasRef.nativeElement;

    this.scene = new THREE.Scene();

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });

    this.renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 2)
    );

    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.camera = new THREE.PerspectiveCamera(
      45,
      canvas.clientWidth / canvas.clientHeight,
      0.1,
      100
    );

    this.camera.position.z = 4;

    const textureLoader = new THREE.TextureLoader();

    const moonTexture = textureLoader.load(
      '/moon.jpg',
      () => {
        console.log('🌙 Moon texture loaded!');
      },
      undefined,
      (error) => {
        console.error('Moon texture failed to load:', error);
      }
    );

    const ambientLight = new THREE.AmbientLight(
      0xffffff,
      1
    );

    this.scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(
      0x9bbcff,
      8
    );

    directionalLight.position.set(5, 2, 0);
    directionalLight.castShadow = true;

    directionalLight.shadow.mapSize.set(1024, 1024);
    directionalLight.shadow.bias = -0.1;

    this.scene.add(directionalLight);

    this.moonGeometry = new THREE.SphereGeometry(
      1,
      50,
      50
    );

    this.moonMaterial = new THREE.MeshPhysicalMaterial({
      map: moonTexture,
      metalness: 0,
      roughness: 1,
      // wireframe: true,
    });

    this.moon = new THREE.Mesh(
      this.moonGeometry,
      this.moonMaterial
    );

    this.moon.castShadow = true;
    this.moon.receiveShadow = true;

    this.scene.add(this.moon);
    this.moon.position.set(0, 0, 0);

    const resize = (): void => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      if (width === 0 || height === 0) {
        return;
      }

      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();

      this.renderer.setSize(width, height, false);
      this.renderer.render(this.scene, this.camera);
    };

    this.resizeHandler = resize;
    window.addEventListener('resize', resize);

    resize();

    const animate = (): void => {
      this.animationFrameId = requestAnimationFrame(animate);

      if (this.moon) {
        this.moon.rotation.y += 0.009;
        this.moon.rotation.x += 0.008;


      }

      this.renderer.render(this.scene, this.camera);
    };

    animate();
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animationFrameId);

    if (this.resizeHandler) {
      window.removeEventListener(
        'resize',
        this.resizeHandler
      );
    }

    this.moonGeometry?.dispose();
    this.moonMaterial?.dispose();

    this.moonMaterial?.map?.dispose();

    this.renderer?.dispose();
  }
}
