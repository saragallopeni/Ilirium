import { Routes } from '@angular/router';
import { WebDevelopment } from './web-development/web-development';
import { CreativeDesign } from './creative-design/creative-design';
import { DataAnalysis } from './data-analysis/data-analysis';
import { ThreeD } from './three-d/three-d';

export const routes: Routes = [
  { path: 'web-development', component: WebDevelopment },
  { path: 'creative-design', component: CreativeDesign },
  { path: 'data-analysis', component: DataAnalysis },
  { path: 'three-d', component: ThreeD },
];