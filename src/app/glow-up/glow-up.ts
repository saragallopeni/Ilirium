import { Component } from '@angular/core';
import { Members } from '../members/members';
import { WhatWeCreate } from '../what-we-create/what-we-create';
import { Hero } from '../hero/hero';
import { Coin } from '../coin/coin';

@Component({
  imports: [Members, WhatWeCreate, Hero, Coin],
  selector: 'app-glow-up',
  styleUrl: './glow-up.css',
  templateUrl: './glow-up.html',
})
export class GlowUp {}
