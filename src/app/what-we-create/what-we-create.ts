import { Component } from '@angular/core';
import { PortfolioCard } from '../portfolio-card/portfolio-card';
import { CreateScene } from '../create-scene/create-scene';
import { Moon } from '../moon/moon';

@Component({
  selector: 'app-what-we-create',
  imports: [PortfolioCard, CreateScene, Moon],
  templateUrl: './what-we-create.html',
  styleUrl: './what-we-create.css',
})
export class WhatWeCreate {}