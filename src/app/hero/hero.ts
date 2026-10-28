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

@Component({
  selector: 'app-hero',
  imports: [Members],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero implements AfterViewInit, OnDestroy {
  @ViewChild('scene') canvasRef!: ElementRef<HTMLCanvasElement>;

  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private controls?: OrbitControls;

  private atomGeometry!: THREE.TorusGeometry;
  private atomMaterial!: THREE.MeshPhysicalMaterial;
  private atom?: THREE.Mesh;

  private atomGeometry1!: THREE.TorusGeometry;
  private atomMaterial1!: THREE.MeshPhysicalMaterial;
  private atom1?: THREE.Mesh;

  private atomGeometry2!: THREE.TorusGeometry;
  private atomMaterial2!: THREE.MeshPhysicalMaterial;
  private atom2?: THREE.Mesh;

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

    this.renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 2)
    );

    this.renderer.setSize( window.innerWidth, window.innerHeight);
    
    this.camera = new THREE.PerspectiveCamera( 75,
      window.innerWidth / window.innerHeight,
      0.1,1000);

    this.camera.position.z = 8;

    this.controls = new OrbitControls(
      this.camera,
      this.renderer.domElement
    );

    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.enableZoom = true;
    this.controls.enablePan = false;

    const ambientLight = new THREE.AmbientLight(
      0xffffff,
      0.4
    );

    this.scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(
      0xffffff,
      3
    );

    directionalLight.position.set(3, 4, 5);

    this.scene.add(directionalLight);

    this.atomGeometry = new THREE.TorusGeometry(
      3,
      0.1,
      50,
      3
    );

    this.atomMaterial = new THREE.MeshPhysicalMaterial({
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

    this.atom = new THREE.Mesh(
      this.atomGeometry,
      this.atomMaterial
    );

    this.atom.rotation.set(0.5, 0.3, 0);

    this.scene.add(this.atom);

    this.atomGeometry1 = new THREE.TorusGeometry(
      1.2,
      0.1,
      50,
      3
    );

    this.atomMaterial1 = new THREE.MeshPhysicalMaterial({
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

    this.atom1 = new THREE.Mesh(
      this.atomGeometry1,
      this.atomMaterial1
    );

    this.atom1.rotation.set(1.2, 0.5, 0.8);

    this.scene.add(this.atom1);

    this.atomGeometry2 = new THREE.TorusGeometry(
      0.8,
      0.1,
      50,
      3
    );

    this.atomMaterial2 = new THREE.MeshPhysicalMaterial({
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

    this.atom2 = new THREE.Mesh(
      this.atomGeometry2,
      this.atomMaterial2
    );

    this.atom2.rotation.set(0.8, 1.2, 1.5);

    this.scene.add(this.atom2);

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
      this.animationFrameId = requestAnimationFrame(animate);

      const time = performance.now() * 0.001;

      if (this.atom) {
        this.atom.rotation.x += 0.008;
        this.atom.rotation.y += 0.006;
        this.atom.rotation.z = Math.sin(time * 0.7) * 0.5;
        this.atom.position.z = Math.sin(time * 0.7) * 0.5;
      }

      if (this.atom1) {
        this.atom1.rotation.x -= 0.006;
        this.atom1.rotation.y += 0.009;
        this.atom1.rotation.z = Math.sin(time * 0.9 + 2) * 0.6;
        this.atom1.position.z = Math.sin(time * 0.9 + 2) * 0.7;
      }

      if (this.atom2) {
        this.atom2.rotation.x += 0.004;
        this.atom2.rotation.y -= 0.007;
        this.atom2.rotation.z = Math.sin(time * 0.6 + 4) * 0.45;
        this.atom2.position.z = Math.sin(time * 0.6 + 4) * 0.4;
      }

      this.controls?.update();

      this.renderer.render(this.scene, this.camera);
    };

    animate();
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animationFrameId);

    this.controls?.dispose();

    this.atomGeometry?.dispose();
    this.atomGeometry1?.dispose();
    this.atomGeometry2?.dispose();

    this.atomMaterial?.dispose();
    this.atomMaterial1?.dispose();
    this.atomMaterial2?.dispose();

    this.environmentTarget?.dispose();

    this.renderer?.dispose();
  }
}

