import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// Change these to make the sun your own
const LONG_RAYS = 8;        // number of long rays
const SHORT_RAYS = 8;       // number of short rays between them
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
  private controls?: OrbitControls;
  private resizeObserver?: ResizeObserver;
  private environmentTarget?: THREE.WebGLRenderTarget;
  private disposables: { dispose(): void }[] = [];
  private animationFrameId = 0;

  ngAfterViewInit(): void {
    const canvas = this.canvasRef.nativeElement;
    const holder = canvas.parentElement!;

    this.scene = new THREE.Scene();
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    this.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    this.camera.position.z = 3.2;

    // Gentle tilt only, so the sun never turns edge-on
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.enableZoom = false;
    this.controls.enablePan = false;
    this.controls.minPolarAngle = Math.PI / 2 - 0.5;
    this.controls.maxPolarAngle = Math.PI / 2 + 0.5;
    this.controls.minAzimuthAngle = -0.6;
    this.controls.maxAzimuthAngle = 0.6;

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

    const sun = new THREE.Group();

    // centre disc
    const discGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.06, 64);
    const disc = new THREE.Mesh(discGeo, gold);
    disc.rotation.x = Math.PI / 2;
    sun.add(disc);

    // ring around the disc
    const ringGeo = new THREE.TorusGeometry(0.52, 0.03, 16, 96);
    sun.add(new THREE.Mesh(ringGeo, gold));
    this.disposables.push(discGeo, ringGeo);

    // flat kite-shaped ray, pointing along +Y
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

    this.scene.add(sun);

    // reflections so the gold looks metallic
    const environment = new RoomEnvironment();
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.environmentTarget = pmrem.fromScene(environment);
    this.scene.environment = this.environmentTarget.texture;
    environment.dispose();
    pmrem.dispose();

    // keep the size right whenever the holder changes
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

    const animate = (): void => {
      this.animationFrameId = requestAnimationFrame(animate);
      sun.rotation.z += 0.003;
      this.controls?.update();
      this.renderer.render(this.scene, this.camera);
    };
    animate();
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animationFrameId);
    this.resizeObserver?.disconnect();
    this.controls?.dispose();
    this.disposables.forEach((d) => d.dispose());
    this.environmentTarget?.dispose();
    this.renderer?.dispose();
  }
}
// import {
//   AfterViewInit,
//   Component,
//   ElementRef,
//   OnDestroy,
//   ViewChild,
// } from '@angular/core';


// import * as THREE from 'three';
// import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
// import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// @Component({
//   imports: [],
//   selector: 'app-coin',
//   styleUrl: './coin.css',
//   templateUrl: './coin.html',
// })
// export class Coin implements AfterViewInit, OnDestroy {
//   @ViewChild('scene') canvasRef!: ElementRef<HTMLCanvasElement>;

//   private renderer!: THREE.WebGLRenderer;
//   private scene!: THREE.Scene;
//   private camera!: THREE.PerspectiveCamera;
//   private controls?: OrbitControls;

//   private sunGeometry!: THREE.CylinderGeometry;
//   private sunMaterial!: THREE.MeshPhysicalMaterial;
//   private sun?: THREE.Mesh;

//   private coneGeometry!: THREE.LatheGeometry;
//   private coneMaterial!: THREE.MeshPhysicalMaterial;
//   private cone?: THREE.Mesh;
  

//   private environmentTarget?: THREE.WebGLRenderTarget;

//   private animationFrameId = 0;



//   ngAfterViewInit(): void {
//     const canvas = this.canvasRef.nativeElement;

//     this.scene = new THREE.Scene();

//     this.renderer = new THREE.WebGLRenderer({
//       canvas,
//       alpha: true,
//       antialias: true,
//     });

// const holder = canvas.parentElement!;  
// const w = holder.clientWidth;
// const h = holder.clientHeight;

// this.renderer.setSize(w, h, false);   
// this.camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000);

//     // const textureLoader = new THREE.TextureLoader();
    
//     //     const moonTexture = textureLoader.load(
//     //       '/moon.jpg',
//     //       () => {
//     //         console.log('🌙 Moon texture loaded!');
//     //       },
//     //       undefined,
//     //       (error) => {
//     //         console.error('Moon texture failed to load:', error);
//     //       }
//     //     );


//     this.camera = new THREE.PerspectiveCamera( 75,
//       window.innerWidth / window.innerHeight,
//       0.1,1000);

//     this.camera.position.z = 1.5;
//     this.controls = new OrbitControls(
//       this.camera,
//       this.renderer.domElement
//     );

//     this.controls.enableDamping = true;
//     this.controls.dampingFactor = 0.05;
//     this.controls.enableZoom = false;
//     this.controls.enablePan = false;

//     const ambientLight = new THREE.AmbientLight(
//       0xffffff,
//       0.9
//     );

//     this.scene.add(ambientLight);

//     const directionalLight = new THREE.DirectionalLight(
//       0xffffff,
//       3
//     );

//     directionalLight.position.set(3, 4, 5);

//     this.scene.add(directionalLight);


//    this.sunGeometry = new THREE.CylinderGeometry(1, 1, 0.04,50);
//     this.sunMaterial = new THREE.MeshPhysicalMaterial({
//       color: 0xffc94d,
//       emissive: 0x553300,
//       emissiveIntensity: 0.2,
//       roughness: 0.4,
//       metalness: 1,
//       wireframe: true,
//     });

//     this.sun = new THREE.Mesh(
//       this.sunGeometry,
//       this.sunMaterial
//     );
// this.sun.rotateX(Math.PI / 2);
//     this.scene.add(this.sun);


//     const outline = [
//   new THREE.Vector2(0, 0),
//   new THREE.Vector2(0.5, 0.1),
//   new THREE.Vector2(0.4, 0.5),
//   new THREE.Vector2(0.1, 0.9),
//   new THREE.Vector2(0, 1),
// ];

// const smooth = new THREE.SplineCurve(outline).getPoints(40);


//     this.coneGeometry = new THREE.LatheGeometry(smooth, 24);
//     this.coneGeometry.scale(0.1, 0.8, 0.1);
//     this.coneMaterial = new THREE.MeshPhysicalMaterial({
//       color: 0xffc94d,
//       emissive: 0x553300,
//       emissiveIntensity: 0.2,
//       roughness: 0.4,
//       metalness: 1,
//     });


 


//     const vergina = new THREE.Group();
//     vergina.add(this.sun!);
//     vergina.add(this.cone!);
//     this.scene.add(vergina);


// const makeRing = (count: number, offset: number, length: number, distance: number) => {
//   for (let i = 0; i < count; i++) {
//     const angle = (i / count) * Math.PI * 2 + offset;

//     const spike = new THREE.Mesh(this.coneGeometry, this.coneMaterial);
//     spike.rotation.z = angle - Math.PI / 2;
//     spike.scale.y = length;
//     spike.position.set(Math.cos(angle) * distance, Math.sin(angle) * distance, 0.03);
//     vergina.add(spike);
//   }
// };

// makeRing(8, 0, 1, 0.1);         
// makeRing(8, Math.PI / 8, 0.7, 0.3);

// vergina.position.set(0, 0, 0);
//     const environment = new RoomEnvironment();

//     const pmremGenerator = new THREE.PMREMGenerator(
//       this.renderer
//     );

//     this.environmentTarget = pmremGenerator.fromScene(
//       environment
//     );

//     this.scene.environment = this.environmentTarget.texture;

//     environment.dispose();
//     pmremGenerator.dispose();

//     const animate = (): void => {
//       // vergina.rotation.x += 0.01;
//       // vergina.rotation.y += 0.01;
//       vergina.rotation.z += 0.003;
//       this.animationFrameId = requestAnimationFrame(animate);

//       this.controls?.update();

//       this.renderer.render(this.scene, this.camera);
//     };

//     animate();
//   }

//   ngOnDestroy(): void {
//     cancelAnimationFrame(this.animationFrameId);

//     this.controls?.dispose();

//     this.environmentTarget?.dispose();

//     this.renderer?.dispose();
//   }
// }

