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

  private sunGeometry!: THREE.CylinderGeometry;
  private sunMaterial!: THREE.MeshPhysicalMaterial;
  private sun?: THREE.Mesh;

  private coneGeometry!: THREE.LatheGeometry;
  private coneMaterial!: THREE.MeshPhysicalMaterial;
  private cone?: THREE.Mesh;
  

  private environmentTarget?: THREE.WebGLRenderTarget;

  private animationFrameId = 0;



  ngAfterViewInit(): void {
    const canvas = this.canvasRef.nativeElement;

    this.scene = new THREE.Scene();

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });

const holder = canvas.parentElement!;  
const w = holder.clientWidth;
const h = holder.clientHeight;

this.renderer.setSize(w, h, false);   
this.camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000);

    // const textureLoader = new THREE.TextureLoader();
    
    //     const moonTexture = textureLoader.load(
    //       '/moon.jpg',
    //       () => {
    //         console.log('🌙 Moon texture loaded!');
    //       },
    //       undefined,
    //       (error) => {
    //         console.error('Moon texture failed to load:', error);
    //       }
    //     );


    this.camera = new THREE.PerspectiveCamera( 75,
      window.innerWidth / window.innerHeight,
      0.1,1000);

    this.camera.position.z = 1.5;
    this.controls = new OrbitControls(
      this.camera,
      this.renderer.domElement
    );

    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.enableZoom = false;
    this.controls.enablePan = false;

    const ambientLight = new THREE.AmbientLight(
      0xffffff,
      0.9
    );

    this.scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(
      0xffffff,
      3
    );

    directionalLight.position.set(3, 4, 5);

    this.scene.add(directionalLight);


   this.sunGeometry = new THREE.CylinderGeometry(1, 1, 0.04,0);
    this.sunMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffc94d,
      emissive: 0x553300,
      emissiveIntensity: 0.2,
      roughness: 0.4,
      metalness: 1,
      wireframe: true,
    });

    this.sun = new THREE.Mesh(
      this.sunGeometry,
      this.sunMaterial
    );
this.sun.rotateX(Math.PI / 2);

    const outline = [
  new THREE.Vector2(0, 0),
  new THREE.Vector2(0.5, 0.1),
  new THREE.Vector2(0.4, 0.5),
  new THREE.Vector2(0.1, 0.9),
  new THREE.Vector2(0, 1),
];

const smooth = new THREE.SplineCurve(outline).getPoints(40);


    this.coneGeometry = new THREE.LatheGeometry(smooth, 24);
    this.coneGeometry.scale(0.1, 0.8, 0.1);
    this.coneMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffc94d,
      emissive: 0x553300,
      emissiveIntensity: 0.2,
      roughness: 0.4,
      metalness: 1,
    });


 



    const vergina = new THREE.Group();
    vergina.add(this.sun!);
    vergina.add(this.cone!);
    this.scene.add(vergina);


const makeRing = (count: number, offset: number, length: number, distance: number) => {
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + offset;

    const spike = new THREE.Mesh(this.coneGeometry, this.coneMaterial);
    spike.rotation.z = angle - Math.PI / 2;
    spike.scale.y = length;
    spike.position.set(Math.cos(angle) * distance, Math.sin(angle) * distance, 0.03);
    vergina.add(spike);
  }
};

makeRing(8, 0, 1, 0.1);         
makeRing(8, Math.PI / 8, 0.7, 0.3);

vergina.position.set(0, 0, 0);
    const environment = new RoomEnvironment();

    const pmremGenerator = new THREE.PMREMGenerator(
      this.renderer
    );

    this.environmentTarget = pmremGenerator.fromScene(
      environment
    );

    this.scene.environment = this.environmentTarget.texture;

    environment.dispose();
    pmremGenerator.dispose();

    const animate = (): void => {
      // vergina.rotation.x += 0.01;
      // vergina.rotation.y += 0.01;
      vergina.rotation.z += 0.003;
      this.animationFrameId = requestAnimationFrame(animate);

      this.controls?.update();

      this.renderer.render(this.scene, this.camera);
    };

    animate();
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animationFrameId);

    this.controls?.dispose();

    this.environmentTarget?.dispose();

    this.renderer?.dispose();
  }
}

