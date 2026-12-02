import { Component } from '@angular/core';
import { Sara } from '../sara/sara';
import { Mumin } from '../mumin/mumin';
import { Hadi } from '../hadi/hadi';
import { Moon } from '../moon/moon';
import { Coin } from '../coin/coin';
import { Members } from '../members/members';
import { WhatWeCreate } from '../what-we-create/what-we-create';

@Component({
  imports: [Sara, Hadi, Mumin, Coin, Moon, Members, WhatWeCreate],
  selector: 'app-glow-up',
  styleUrl: './glow-up.css',
  templateUrl: './glow-up.html',
})
export class GlowUp {}
