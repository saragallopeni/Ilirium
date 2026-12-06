import { Component } from '@angular/core';
import { Members } from '../members/members';
import { WhatWeCreate } from '../what-we-create/what-we-create';

@Component({
  imports: [Members, WhatWeCreate],
  selector: 'app-glow-up',
  styleUrl: './glow-up.css',
  templateUrl: './glow-up.html',
})
export class GlowUp {}
